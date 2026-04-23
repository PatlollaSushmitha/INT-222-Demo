// Build a REST API to manage books in a store.
// Schema(Book Model)
// title -> String(required)
// author ->String
// price -> number
// category -> Enum(["friction","not friction"])
// inStock -> Boolean(default: true)
// timestamps enabled

// API's to implement 
// Post/books -> Create book(201)
// GET/books -> Get all books
// Get/books/:id-> Get single book(404 idf not found)
// PUT/books/:id --> update
// Delete/books/:id =--> delete books

const mongoose=require("mongoose");
const studentSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true  //mandatory for typing clients name //
    },
    author:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        min:0
    },
    category:{
        type:String,
        enum:["friction", "Non-friction"],
        required:true
    }
},{
timestamps:true
})

module.exports=mongoose.model("Student",taskSchema);