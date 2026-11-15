const jwt = require("jsonwebtoken");

const createToken=(user)=>{
    return jwt.sign({id:user._id, roles: user.roles,github:user.github?.connected ?? false},process.env.JWT_SECRET,{
        expiresIn:"7d"
})}

module.exports={createToken}