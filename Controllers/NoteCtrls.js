const {NoteModel, NoteValidation} = require('../Models/NoteModel')


const getNotes = async(req,res)=>{
    try {
        const notes = await NoteModel.find()
        res.send({status:true, message:notes})
    } catch (error) {
        res.send({status:false, message:error.message})
    }
}

const getNotesById = async(req,res)=>{
    try {
        const id = req.params.id
        const notes = await NoteModel.findById(id)
        res.send({status:true, message:notes})
    } catch (error) {
        res.send({status:false, message:error.message})
    }
}

const createNote = async(req,res)=>{
    try {
        //console.log(req.body)
        const {error} = NoteValidation(req.body)
        if(error) return res.status(400).json({status:false,message:error.message})
            console.log(error)

        await new NoteModel(req.body).save()
        res.status(201).json({status:true,message:"Successfully Created Note"})
    } catch (error) {
        res.status(201).json({status:false,message:error.message})
    }
}

const UpdateNote = async(req,res)=>{
    try {
        const {error} = NoteValidation(req.body)
        if(error) return res.send({status:false,message:error.message})
            
        const id = req.params.id
        const note = await NoteModel.findByIdAndUpdate(
            id,
            { ...req.body, updatedAt: Date.now() }, // Add updated timestamp
            { new: true, runValidators: true } // Important: return updated doc and run validation
        )
        if(!note) return res.send({status:false,message:"note not found"})

        res.send({status:true,message:"Successfully Updated Note"})
    } catch (error) {
        res.send({status:false,message:error.message})
    }
}

const DeleteNote = async(req,res)=>{
    try {
        const id = req.params.id
        await NoteModel.findByIdAndDelete(id)
        res.send({status:true,message:"Successfully Deleted Note"})
    } catch (error) {
        res.send({status:false,message:error.message})
    }
}

module.exports = {getNotes, getNotesById, createNote, UpdateNote, DeleteNote}