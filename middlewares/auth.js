// authenticity check ke liye auth, isStudent, isAdmin


const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.auth = (req, res, next) => {
    try {
        // extract jwt token
        // pending: other ways to fetch token


        console.log("cookie" , req.cookies.token);
        console.log("body", req.body.token);
        const token = req.cookies.token || req.body.token || req.header("Authorization").replace("bearer ", "");
        if(!token || token === undefined) {
            return res.status(401).json({
                success: false,
                message: 'Token missing',
            })
        }

        // verify the token
        try{
            // decode = payload 
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log(decode);

            req.user = decode;
        } catch(error) {
            return res.status(401).json({
                success: false,
                message: 'token is invalid',
            });
        }
        next();

    } catch(error) {
        return res.status(401).json({
            success: false,
            message: 'something went wrong while verifying the token',
        })

    }
}

exports.isStudent = (req, res, next) => {
    // successs true wala phle se routes m handle kiya hua hai
    try {
        if(req.user.role != "Student"){
            return res.status(401).json({
                success: false,
                message: 'this is protected route for students',
            })
        }

        next();

    } catch(error) {
        return res.status(500).json({
            success: false,
            message: 'user role is not matching',
        })


    }
}

exports.isAdmin = (req, res, next) => {
    try {
        if(req.user.role != "Admin"){
            return res.status(401).json({
                success: false,
                message: 'this is protected route for admin',
            })
        }

        next();

    } catch(error) {
        return res.status(500).json({
            success: false,
            message: 'user role is not matching',
        })


    }

}