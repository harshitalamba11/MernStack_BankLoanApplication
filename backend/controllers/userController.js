import User from '../models/userModel.js';
import jwt from 'jsonwebtoken';
export const register = async (req,res)=>{
try{

console.log(req.body)

const user = await User.create(req.body)

res.status(201).json("The user is registered...")

}catch(err){
console.log(err)
res.status(500).json({error:err.message})
}
}

export const login = async (req,res) => {
    // const data = {
    //     email: req.body.email,
    //     password: req.body.password
    // }
    const {email,password}= req.body;

    const user= await User.findOne({email}); 
    if(!user){
        return res.status(404).json({
            message: "User not found!!!"
        })
    }
    if(password !== user.password){
        return res.status(400).json({
            message: "Password doesn't match"
        })
    }
    const token = jwt.sign(
            {id: user._id, name: user.fullName, email: email},"secret",
            {expiresIn: "7d"}
        )
        return res.status(200).json({message: `Welcome ${user.fullName}` ,token,
        user: {
            id: user._id,
            name: user.fullName,
            email: user.email
        }
    })
}