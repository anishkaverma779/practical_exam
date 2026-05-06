import mongoose from "mongoose";

const userschema=new mongoose.Schema({

name: {

type: String,

required: true,

},

email: {

type: String,

required: true,

unique: true, I

},

password: {

type: String,

required: true,

},




