import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Razorpay from "razorpay";
import crypto from "node:crypto";
import User from "../models/User.js";
import Address from "../models/Address.js";

// ================= CALCULATE ORDER AMOUNT =================
const calculateOrderAmount = async (items, deliveryFee = 0) => {
    let subtotal = 0;

    for (const item of items) {
        const product = await Product.findById(item.product);

        if (product) {
            subtotal +=
                (product.offerPrice ?? 0) * (item.quantity ?? 0);
        }
    }

    // 2% tax
    const tax = Math.round(subtotal * 0.02 * 100) / 100;

    const df = Number(deliveryFee) || 0;

    const total =
        Math.round((subtotal + tax + df) * 100) / 100;

    return total;
};

const isObjectIdString = (value) => {
    return typeof value === "string" && /^[a-f\d]{24}$/i.test(value);
};

const hydrateOrderAddresses = async (orders) => {
    const addressIds = [
        ...new Set(
            orders
                .map((order) => order.address)
                .filter(isObjectIdString)
        ),
    ];

    const addressDocs = addressIds.length
        ? await Address.find({ _id: { $in: addressIds } }).lean()
        : [];

    const addressMap = new Map(
        addressDocs.map((address) => [address._id.toString(), address])
    );

    return orders.map((order) => {
        const plainOrder = order.toObject ? order.toObject() : order;
        const addressValue = plainOrder.address;

        if (isObjectIdString(addressValue)) {
            plainOrder.address =
                addressMap.get(addressValue) ?? addressValue;
        }

        return plainOrder;
    });
};

// ================= PLACE ORDER COD =================
export const placeOrderCOD = async (req, res) => {
    try {
        const userId = req.userId || req.body.userId;
        const { items, address, deliveryFee } = req.body;

        if (!userId) {
            return res.status(401).json({ success: false, message: 'Not Authorized' });
        }

        if (!address || !items || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid order data",
            });
        }

        const amount = await calculateOrderAmount(
            items,
            deliveryFee
        );

        const order = await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: "COD",
            isPaid: false,
        });

        // Clear cart after COD order
        await User.findByIdAndUpdate(userId, {
            cartItems: {},
        });

        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order,
        });
    } catch (error) {
        console.error("COD Order Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= PLACE ORDER RAZORPAY =================
export const placeOrderRazorpay = async (req, res) => {
    try {
        const userId = req.userId || req.body.userId;
        const { items, address, deliveryFee } = req.body;

        if (!userId) {
            return res.status(401).json({ success: false, message: 'Not Authorized' });
        }

        if (!address || !items || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid order data",
            });
        }

        if (
            !process.env.RAZORPAY_KEY_ID ||
            !process.env.RAZORPAY_KEY_SECRET
        ) {
            return res.status(500).json({
                success: false,
                message: "Razorpay not configured",
            });
        }

        const amount = await calculateOrderAmount(
            items,
            deliveryFee
        );

        const order = await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: "Online",
            isPaid: false,
        });

        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });

        const razorpayOrder =
            await razorpay.orders.create({
                amount: Math.round(amount * 100), // paise
                currency: "INR",
                receipt: `receipt_${order._id}`,
                notes: {
                    orderId: order._id.toString(),
                    userId,
                },
            });

        return res.status(200).json({
            success: true,
            keyId: process.env.RAZORPAY_KEY_ID,
            orderId: order._id,
            razorpayOrderId: razorpayOrder.id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
        });
    } catch (error) {
        console.error("Razorpay Order Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= VERIFY PAYMENT =================
export const verifyRazorpayPayment = async (
    req,
    res
) => {
    try {
        const {
            orderId,
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        } = req.body;

        if (
            !orderId ||
            !razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid payment verification data",
            });
        }

        const generatedSignature = crypto
            .createHmac(
                "sha256",
                process.env.RAZORPAY_KEY_SECRET
            )
            .update(
                `${razorpay_order_id}|${razorpay_payment_id}`
            )
            .digest("hex");

        if (
            generatedSignature !== razorpay_signature
        ) {
            return res.status(400).json({
                success: false,
                message: "Payment verification failed",
            });
        }

        const order =
            await Order.findByIdAndUpdate(
                orderId,
                {
                    isPaid: true,
                },
                { new: true }
            );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        // Clear cart after successful payment
        await User.findByIdAndUpdate(
            order.userId,
            {
                cartItems: {},
            }
        );

        return res.status(200).json({
            success: true,
            message:
                "Payment successful. Order placed.",
        });
    } catch (error) {
        console.error(
            "Payment Verification Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= PAYMENT FAILED =================
export const handleFailedRazorpayPayment =
    async (req, res) => {
        try {
            const { orderId } = req.body;

            if (!orderId) {
                return res.status(400).json({
                    success: false,
                    message: "Order ID required",
                });
            }

            await Order.findOneAndDelete({
                _id: orderId,
                paymentType: "Online",
                isPaid: false,
            });

            return res.status(200).json({
                success: true,
                message: "Payment cancelled",
            });
        } catch (error) {
            console.error(
                "Payment Failure Error:",
                error
            );

            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };

// ================= USER ORDERS =================
export const getUserOrders = async (
    req,
    res
) => {
    try {
        const userId = req.userId || req.body.userId;

        if (!userId) {
            return res.status(401).json({ success: false, message: 'Not Authorized' });
        }

        const orders = await Order.find({
            userId,
            $or: [
                { paymentType: "COD" },
                { isPaid: true },
            ],
        })
            .populate("items.product")
            .sort({ createdAt: -1 });

        const hydratedOrders = await hydrateOrderAddresses(orders);

        return res.status(200).json({
            success: true,
            orders: hydratedOrders,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ================= SELLER ORDERS =================
export const getAllOrders = async (
    req,
    res
) => {
    try {
        const orders = await Order.find({
            $or: [
                { paymentType: "COD" },
                { isPaid: true },
            ],
        })
            .populate("items.product")
            .sort({ createdAt: -1 });

        const hydratedOrders = await hydrateOrderAddresses(orders);

        return res.status(200).json({
            success: true,
            orders: hydratedOrders,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};