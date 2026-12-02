const express = require('express');
const { connectDB } = require('./db');
const session = require('express-session');
const override = require('method-override');
const router = require('./Router/userRouter');
const brouter = require('./Router/blogRouter');

const app = express()

connectDB()

app.set("view engine","ejs")

app.use(express.urlencoded({extended:true}))

app.use(express.json())

app.use(session({
    secret:"text",
    resave:false,
    saveUninitialized:false
}))

app.use(override("_method"))
app.use("/",router)
app.use("/",brouter)
app.listen(4000,()=>{
    console.log("Running...");
    
})