const bcrypt = require('bcrypt');
const userModel = require('../Model/userModel');
const session = require('express-session');
const blogModel = require('../Model/blogModel');

const registerForm = (req,resp) =>{
    resp.render("register")
}

const register = async (req,resp) => {
    try {
        const {uname,email,password} = req.body
        const hashPassword = await bcrypt.hash(password,10)
        await userModel.create({uname,email,password:hashPassword})
        resp.redirect("/login")
    } catch (error) {
        console.log(error);
    }
}

const loginForm = (req,resp) =>{
    resp.render("login")
}

const login = async (req,resp) => {
    try {
        const {uname,password} = req.body
        const user = await userModel.findOne({uname})
        
        if (user && await bcrypt.compare(password,user.password)) {
            req.session.uname = req.body.uname
            resp.redirect("/dashboard")
            // console.log("ok");
            
        } else {
            resp.redirect("/login")
            // console.log("err");
            
        }
    } catch (error) {
        console.log(error);
        
    }
}

const dashboard = async (req,resp) => {
    try {
        if (!req.session.uname) {
            resp.redirect("/login")
        } else {
            const data = await blogModel.find()
            resp.render("dashboard",{uname:req.session.uname,data})
        }
    } catch (error) {
        console.log(error);
        
    }
}

const logout = (req,resp) =>{
    resp.session.destroy(()=>{
        resp.redirect("/login")
    })
}

module.exports = { registerForm, register, login, loginForm, dashboard, logout}