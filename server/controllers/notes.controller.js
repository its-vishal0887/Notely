const Notes = require("../models/notes.model");

module.exports.getMyNotes = async(req, res)=>{
  try{
    const notes = await Notes.find({
      user:req.userId
    }).select("topic notes classLevel examType revisionMode includeDiagram includeChart createdAt").sort({createdAt:-1})
    return res.status(200).json(notes)
  }catch(e){
    return res.status(500).json({
      message:`get current user notes error  ${e}`
    })
  }
}

module.exports.getSingleNotes = async(req, res)=>{
  try{
    const notes = await Notes.findOne({
      _id:req.params.id,
      user:req.userId
    })
    if(!notes){
      return res.status(404).json({
        error:"Notes not found"
      });
    }
    return res.json({
      content:notes.content,
      topic:notes.topic,
      createdAt:notes.createdAt
    });
  }catch(e){
    return res.status(500).json({
        message:`get single notes ${e}`
      });
  }
}

