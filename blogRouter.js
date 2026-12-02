const express = require('express');
const { addForm, addBlog, deleteBlog, editForm, editBlog } = require('../Controller/blogController');

const brouter = express.Router()

brouter.get("/addForm",addForm)
brouter.post("/addForm",addBlog)

brouter.get("/delete/:id",deleteBlog)

brouter.get("/edit/:id",editForm)
brouter.patch("/edit/:id",editBlog)

module.exports = brouter