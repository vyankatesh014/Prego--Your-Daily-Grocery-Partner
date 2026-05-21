import User from "../models/User.js"

// Update User CartData : /api/cart/update

export const updateCart = async (req, res)=>{
    try {
        const userId = req.userId || req.body.userId
        const { cartItems } = req.body

        if (!userId) {
            return res.status(401).json({ success: false, message: 'Not Authorized' })
        }

        await User.findByIdAndUpdate(userId, {cartItems})
        res.json({ success: true, message: "Cart Updated" })

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
    }
}