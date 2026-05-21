import jwt from 'jsonwebtoken';

const isProduction = process.env.NODE_ENV === 'production';

const sellerTokenCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
};

const clearSellerTokenCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
};

export const verifySellerSession = (req, res) => {
    return res.json({ success: true, sellerEmail: req.sellerEmail });
};

// Login Seller : /api/seller/login

export const sellerLogin = async (req, res) =>{
    try {
        const { email, password } = req.body;

        if(password === process.env.SELLER_PASSWORD && email === process.env.SELLER_EMAIL){
            const token = jwt.sign({email}, process.env.JWT_SECRET, {expiresIn: '7d'});

            res.cookie('sellerToken', token, sellerTokenCookieOptions);

            return res.json({ success: true, message: "Logged In" });
        }else{
            return res.json({ success: false, message: "Invalid Credentials" });
        }
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}

// Seller isAuth : /api/seller/is-auth
export const isSellerAuth = async (req, res)=>{
    try {
        const token = req.cookies?.sellerToken;

        if (!token) {
            return res.json({ success: false, message: 'Not Authorized' })
        }

        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET)

        if (tokenDecode.email !== process.env.SELLER_EMAIL) {
            return res.json({ success: false, message: 'Not Authorized' })
        }

        return verifySellerSession(req, res);
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: 'Not Authorized' });
    }
}

// Logout Seller : /api/seller/logout

export const sellerLogout = async (req, res)=>{
    try {
        res.clearCookie('sellerToken', clearSellerTokenCookieOptions);
        return res.json({ success: true, message: "Logged Out" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}