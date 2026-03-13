const jwt = require("jsonwebtoken");
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");

const User = require("../models/User");

router.post("/register", async(req,res)=>{

    try{

        const {email,password} = req.body;

        const hashedPassword = await bcrypt.hash(password,10);

        const user = new User({
            email,
            password:hashedPassword
        });

        await user.save();

        const token = jwt.sign(
 {id:user._id, role:user.role},
 "secretkey",
 {expiresIn:"1h"}
);

res.json({
 message:"Login successful",
 token
});

    }catch(err){
        res.status(500).json(err);
    }

});

router.post("/login", async(req,res)=>{

    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user){
        return res.status(400).json({message:"User not found"});
    }

    const valid = await bcrypt.compare(password,user.password);

    if(!valid){
        return res.status(400).json({message:"Wrong password"});
    }

    res.json({
 message:"Login successful",
 role:user.role,
 email:user.email
});

});

module.exports = router;