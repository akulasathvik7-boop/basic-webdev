const express=require('express')
const users=require('./MOCK_DATA.json')
const fs=require("fs")
const mongoose=require('mongoose')
const app=express()


mongoose
.connect("mongodb://127.0.0.1:27017/sathvik")
.then(()=>{console.log("conected sucessfully")})
.catch((err)=>{console.log(err)})
app.use(express.urlencoded({extended:true}))
app.get('/api/user',(req,res)=>{
    res.setHeader('myname','sathvik')
    res.send(users)
})  
app.get('/api/user/:id',(req,res)=>{
    const id=Number(req.params.id);
    const user=users.find((user)=>user.id===id);
    res.send(user)
})  
app.get('/user',(req,res)=>{
   const html=`
   <ul>
   
   ${users.map((user)=>
    `<li>
    ${user.first_name}
    
    
    </li>
    `
   ).join("")}
   
   
   </ul>
   `
   res.send(html)
}) ;

const userSchema=new mongoose.Schema({
    firstname:{
        type:String,
        required:true
    },
      lastname:{
        type:String,
        required:true
    },
      email:{
        type:String,
        required:true,
        unquie:true
    },
      gender:{
        type:String,
        
    }
})
const User=mongoose.model("user",userSchema)
app.post('/api/user',async (req,res)=>{
    const body=req.body;
    const result=await User.create({
        firstname:body.first_name,
        lastname:body.last_name,
        email:body.email,
        gender:body.gender
    })
    console.log(result)
    return res.status(201).json(
        {status:"success"}
    )
    
}) 
app.listen(3000,()=>{
    console.log("created sucessfully")
})