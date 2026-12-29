
const jwt = require("jsonwebtoken");

async function authArtist(req, res, next){

    const token = req.cookies.LoginToken;

    if(!token){
        return res.status(401).json({ message: "Unauthorized. Please login first."});
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if(decoded.role !== "artist"){
            return res.status(403).json({ message: "You don't have permission. Only Artists can create track."});
        }

        req.user = decoded

        next();
    }
    catch (err){
        console.error(err);
        return res.status(401).json({ message: "Unauthorized." });
    }

}

async function authUser(req, res, next){
    const token = req.cookies.LoginToken;

    if(!token){
        res.status(401).json({ message: "Unauthorized. Please login first."})
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        
        if(decoded.role !== "user" && decoded.role !== "artist"){
            return res.status(403).json({ message: "You don't have permission."});
        }
        
        req.user = decoded;

        next();
    }
    catch (err) {
        console.error(err);
        res.status(401).json({ message: "Unauthorized."});
    }

}


module.exports = { authArtist, authUser };

