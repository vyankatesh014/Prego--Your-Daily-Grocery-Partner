import jwt from 'jsonwebtoken';

const isProduction = process.env.NODE_ENV === 'production';

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
};

const authUser = async (req, res, next)=>{
    const token = req.cookies?.token;

    if(!token){
        return res.status(401).json({ success: false, message: 'Not Authorized' });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET)
        if(tokenDecode.id){
            req.userId = tokenDecode.id;
            req.user = tokenDecode;
        }else{
            res.clearCookie('token', cookieOptions);
            return res.status(401).json({ success: false, message: 'Not Authorized' });
        }
        next();

    } catch (error) {
        res.clearCookie('token', cookieOptions);

        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ success: false, message: 'Session expired. Please login again.' });
        }

        return res.status(401).json({ success: false, message: 'Invalid token. Please login again.' });
    }
}

export default authUser;