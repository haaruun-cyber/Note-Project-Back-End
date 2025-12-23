const mongoose = require('mongoose');
const joi = require('joi');
const noteschema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    color:{
        type:String,
        default:"green"
    },
    completed:{
        type:Boolean,
        default:false
    }
},{timestamps:true})

const NoteModel = mongoose.model('notes',noteschema)

const NoteValidation = (body)=>{
    const Note = joi.object({
        title:joi.string().optional(),
        description:joi.string().optional(),
        color:joi.string().optional(),
        completed: joi.boolean().optional()
    })
    return Note.validate(body)
}

module.exports = {NoteModel, NoteValidation}