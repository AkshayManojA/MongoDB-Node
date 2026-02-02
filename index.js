require("dotenv").config();

const express = require("express")
const mongoose = require("mongoose")
const User = require("./models/user")

const app = express();
app.use(express.json())


//MongoDB Connection
mongoose
.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch((err)=>console.error(err))

//Create

app.post("/users",async(req,res)=>{
  try {
     const user = new User(req.body);
    const savedUser = await user.save();
    res.status(201).json(savedUser);

  } catch (err) {
    res.status(400).json({
        message:"Failed to create user",
        error:err.message,
    })
    
  } 
})

//Read all
app.get("/users", async (req,res)=>{
    try {
        const users = await User.find()
        res.status(200).json(users)
    } catch (err) {
        res.status(500).json({
            message:"Failed to fetch users",
            error:err.message,
        })
        
    }
})

//Read one
app.get("/users/:id",async (req,res)=>{
    try {
        const user = await User.findById(req.params.id)

        if(!user){
            return res.status(404).json({message:"User id not found"})
        }
        res.status(200).json(user);
    } catch (err) {
        res.status(505).json({
            message:"Invaild user ID",
            error:err.message,
        })
        
    }
})

//Update
app.put("/users/:id",async (req,res)=>{
   try {
     const updateUser =await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )

    if(!updateUser){
        return res.status(404).json({message:"User not found"})
    }
    res.status(200).json(updateUser);
   } catch (err) {
    res.status(400).json ({
        message:"Failed to upadate user ",
        error:err.message,
    })
    
   }
})

//Delete 
app.delete("/users/:id",async (req,res)=>{
    try {
        const deleteUser = await User.findByIdAndDelete(req.params.id)
        
        if(!deleteUser){
            return res.status(404).json({message:"User not found"})
        }
        res.status(200).json({message:"User delete Sucessfully"});

    } catch (err) {
        res.status(400).json({
            message:"Failed to delete user",
            error:err.message,
        })
    }
})


// server
app.listen(process.env.PORT,()=>{
    console.log("Server running ")
})