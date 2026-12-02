const mongoose = require('mongoose');
const blogModel = require('../Model/blogModel');

const addForm = (req,resp) =>{
    resp.render("add")
}

const addBlog = async (req,resp) => {
    try {
        const {title,img,desc} = req.body
        await blogModel.create({title,img,desc})
        resp.redirect("/dashboard")
    } catch (error) {
        console.log(error);
    }
}

const deleteBlog = async (req,resp) => {
    try {
        await blogModel.findByIdAndDelete(req.params.id)
        resp.render("/dashboard")
    } catch (error) {
        console.log(error);
        
    }
}

const editForm = async (req,resp) => {
    try {
        const data = await blogModel.findById(req.params.id)
        resp.render("edit",{data})
    } catch (error) {
        console.log(error);
        
    }
}

const editBlog = async (req,resp) => {
    try {
        await blogModel.findByIdAndUpdate(req.params.id, req.body)
        resp.redirect("/dashboard")
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = { addForm, addBlog, deleteBlog, editForm, editBlog}