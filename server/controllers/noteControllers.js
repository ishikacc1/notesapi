const Note = require("../models/note");


// GET /api/notes
async function getNotes(req, res) {
    const notes = await Note.find({
        user: req.user.userId
    });

    res.status(200).json(notes);
}


// GET /api/notes/:id
async function getNote(req, res) {
    const note = await Note.findOne({
        _id: req.params.id,
        user: req.user.userId
    });

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.status(200).json(note);
}


// POST /api/notes
async function createNote(req, res) {
    const { title, content } = req.body;

    const note = await Note.create({
        title,
        content,
        user: req.user.userId
    });

    res.status(201).json(note);
}


// PUT /api/notes/:id
async function updateNote(req, res) {
    const { title, content } = req.body;

    const note = await Note.findOneAndUpdate(
        {
            _id: req.params.id,
            user: req.user.userId
        },
        {
            title,
            content
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.status(200).json(note);
}


// DELETE /api/notes/:id
async function deleteNote(req, res) {
    const note = await Note.findOneAndDelete({
        _id: req.params.id,
        user: req.user.userId
    });

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.status(200).json({
        message: "Note deleted successfully"
    });
}


module.exports = {
    getNotes,
    getNote,
    createNote,
    updateNote,
    deleteNote
};