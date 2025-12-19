const express =require("express");
const mongoose = require("mongoose")
const bcrypt = require("bcrypt");
const validator = require('validator')
const router = express.Router();
const studentModel = require("../models/studentmodel")
const jwt = require("jsonwebtoken")
const auth = require("../Middleware/auth")





//signup route
    router.post("/signup",async(req,res)=>{
        try{
            console.log(req.body)
            const {name,email,password,dept,age,role}=req.body;
            if(!validator.isEmail(email)){
                return res.json("invalid email")
            }
            if(!validator.isStrongPassword(password)){
                return res.json("password is not strong")
            }
            const hashedpassword = await bcrypt.hash(password,10);
            const signupstudent = new studentModel({
                name,
                email,
                password:hashedpassword,
                dept,
                role,
                age
            })
            await signupstudent.save();
        res.json({message:"student registerd successfully",data:signupstudent})
    }catch(error){
         res.json({message:error.message})
    }
})
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await studentModel.findOne({ email: email })
    if (user.role != 'student') {
      return res.json("access denied")
    }
    const verifypassword = await bcrypt.compare(password, user.password)

    if (verifypassword == false) {
      return res.json("invalid credrentails")
    }

   
    const token = await jwt.sign({ userId: user._id }, "BACKEND123")
    res.cookie("token", token)
    res.json(`message:${user.name}login successfully`)
  } catch (error) {
    res.json({ message: error.message })
  }
})
router.get("/studentcourse/:SID",async(req,res)=>{
    try{
    const{SID} =req.params;
    const data = await studentModel.findById(SID).populate("AssignedCourse")
    res.json({message:"student course",data:data})
    }catch{
        res.json({message:error.message})
    }
})

router.put("/replace/:id",async(req,res)=>{
    try{
        const{id}=req.params
        const {name,email,dept,age}=req.body;
        const updated=await studentModel.findByIdAndUpdate(id,{name,email,dept,age})
        res.json({message:"updated sucessfully",data:updated})
    }catch(error){

    }
})
router.put('/replace/:id',(req,res)=>{
    const{id}=req.params;
    const {name}=req.body
    const index = student.findIndex((item)=>{
        return item.id == id;
    })
    student[index]={name}
    res.send(student)
})
router.delete('/delete/:id',async(req,res)=>{
    try{
        const {id}=req.params;
        const deleted= await studentModel.findByIdAndDelete(id)
        res.json({message:"student deleted ",data:deleted.name});
    }catch (error){
        res.json({message:error.message});
    }



});
function checkname(req,res,next){
    if(true){
        next();
    }else{
        throw new Error("name not ")
    }
    
}

router.get('/get', async(req,res)=>{
    try{
        const student = await studentModel.find()
    }catch (error){

    }
    
})
router.get("/student/{:id}", async(req,res)=>{
    try{
       const loggeduser = req.user;
       console.log(loggeduser)
       const{ids} =req.params;
       if(loggeduser != ids){
        return res.json("access  denied")
       }



        const {id}=req.params;
        const student = await studentModel.findById(id);
        res.json({message:"student found",data:student});
    }catch(error){
        res.json({message:error.message})
    }
})
router.get("/student",(req,res)=>{
    try{
        
        
        if(!student){
            return res.json({message:"no student fount"});
        }
        
    }catch(error){
        res.json({message:error.message})
    }
})
router.get('/get',(req,res)=>{
    console.log("get methode")
    res.send('get');
    

})

router.get('/student',(req,res)=>{
    res.send(student);
}
)
module.exports=router;
