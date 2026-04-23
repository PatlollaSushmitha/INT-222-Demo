const express=require("express");
const mongoose=require("mongoose");
require("dotenv").config();

const app =express();
const PORT=process.env.PORT;
const MONGO_URL=process.env.MONGO_URL;

const Student=require("./models/Student");
app.use(express.json());

mongoose.connect(MONGO_URL)
.then(()=>{
    console.log("MongoDB Connected"); 
})
.catch(err=>console.log(err));


// Route for creating one student record
app.post("/students",async (req,res)=>{
    try{
       const student= await Student.create(req.body);
       res.status(201).json(student);
    }
    catch(err){
        res.status(400).json({message:err.message});
    }
})
// now for studentSchma check output in postman by url localhost:3000/students in post method and in body.. after runner index.js


// Route for individual user
app.get("/students/:id", async(req,res)=>{
    try{
        const student=await Student.findById(req.params.id);
        res.json(student);
    }
    catch(err){
        res.status(404).json({message:err.message});
    }
});


app.listen(PORT,()=>{
    console.log("Server is running on port "+PORT);
})
