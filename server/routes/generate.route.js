const express = require('express');
const isAuth = require('../middleware/isAuth');
const generateNotes = require('../controllers/generate.controller');
const { getMyNotes, getSingleNotes } = require('../controllers/notes.controller');

const notesRouter = express.Router();

notesRouter.post('/generate-notes', isAuth, generateNotes);
notesRouter.get("/getnotes", isAuth, getMyNotes)
notesRouter.get("/:id",isAuth, getSingleNotes)

module.exports = notesRouter;