const {getNotes, getNotesById, createNote, UpdateNote, DeleteNote} = require('../Controllers/NoteCtrls');
const express = require('express');
const router = express.Router();

router.get('/',getNotes)
router.get('/:id',getNotesById)
router.post('/',createNote)
router.put('/:id',UpdateNote)
router.delete('/:id',DeleteNote)

module.exports = router