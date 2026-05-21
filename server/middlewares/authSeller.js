import jwt from 'jsonwebtoken';

const isProduction = process.env.NODE_ENV === 'production';

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
};

const authSeller = async (req, res, next) =>{
    const sellerToken = req.cookies?.sellerToken;

    if(!sellerToken) {
        return res.status(401).json({ success: false, message: 'Not Authorized' });
    }

    try {
        const tokenDecode = jwt.verify(sellerToken, process.env.JWT_SECRET)

        if(tokenDecode.email === process.env.SELLER_EMAIL){
            req.sellerEmail = tokenDecode.email;
            next();
        }else{
            res.clearCookie('sellerToken', cookieOptions);
            return res.status(401).json({ success: false, message: 'Not Authorized' });
        }

    } catch (error) {
        res.clearCookie('sellerToken', cookieOptions);

        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ success: false, message: 'Session expired. Please login again.' });
        }

        return res.status(401).json({ success: false, message: 'Invalid token. Please login again.' });
    }
}

export default authSeller;