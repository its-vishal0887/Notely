const Notes = require("../models/notes.model");
const User = require("../models/user.model");
const buildPrompt = require("../utils/promptBuilder");
const generateGeminiRes = require("../services/gemini.services");

const NOTE_COST = 10;

// Values can arrive as true or "true"
const toBoolean = (value) => String(value) === "true";

const generateNotes = async (req, res) => {
  try {
    const { topic, classLevel, examType } = req.body;
    const revisionMode = toBoolean(req.body.revisionMode);
    const includeDiagram = toBoolean(req.body.includeDiagram);
    const includeChart = toBoolean(req.body.includeChart);

    if (!topic) {
      return res.status(400).json({ message: "Topic is required" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.credits < NOTE_COST) {
      user.isCreditAvailabe = false;
      await user.save();
      return res.status(403).json({ message: "Insufficient credits" });
    }

    const options = {
      topic,
      classLevel,
      examType,
      revisionMode,
      includeDiagram,
      includeChart,
    };

    const content = await generateGeminiRes(buildPrompt(options));
    const note = await Notes.create({
      ...options,
      user: user._id,
      notes: content.notes,
      content,
    });
    console.log(content)

    // Charge only after the notes are saved
    user.credits -= NOTE_COST;
    user.isCreditAvailabe = user.credits > 0;
    user.notes.push(note._id);
    await user.save();

    res.status(200).json({
      topic,
      data: content,
      noteId: note._id,
      creditsLeft: user.credits,
    });
  } catch (error) {
    console.error("Generate notes failed:", error);
    res.status(500).json({ message: "AI generation failed" });
  }
};

module.exports = generateNotes;