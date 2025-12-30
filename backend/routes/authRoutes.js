
const router=require("express").Router();
const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

router.post("/register", async(req,res)=>{
 const hash=await bcrypt.hash(req.body.password,10);
 await new User({email:req.body.email,password:hash}).save();
 res.json({message:"Registered"});
});

router.post("/login", async(req,res)=>{
 const user=await User.findOne({email:req.body.email});
 if(!user) return res.status(400).json({message:"User not found"});
 const ok=await bcrypt.compare(req.body.password,user.password);
 if(!ok) return res.status(400).json({message:"Invalid"});
 res.json({token:jwt.sign({id:user._id},process.env.JWT_SECRET)});
});

module.exports=router;
