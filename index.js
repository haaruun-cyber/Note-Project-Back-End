const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());
const NoteRouter = require('./Routes/NoteRoute');

mongoose
    .connect(process.env.MONGODB)
    .then(()=>console.log("Connected Successfuly To Mongodb "))
    .catch(()=>console.log("Not Connected To Mongodb "))

app.use('/note',NoteRouter)

app.get('/',(req,res)=>{
    try {
            res.send('Finally You Note Backend Is On Vercel 🤗 WOW')
    } catch (error) {
        res.send({status:false, message:error.message})
    }
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port http://localhost:${process.env.PORT}`)
})