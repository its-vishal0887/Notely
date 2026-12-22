const mongoose = require('mongoose');

const notesSchema = new mongoose.Schema({
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },
  topic:{
    type:String,
    required:true
  },
  classLevel:String,
  examType:String,
  revisionMode:{
    type:Boolean,
    default:false
  },
  includeDiagram:Boolean,
  includeChart:Boolean,
  notes:{
    type:String,
    required:true
  },
  content:{
    type:mongoose.Schema.Types.Mixed,
    required:true
  }
}, {timestamps:true});

const Notes = mongoose.model("Notes", notesSchema);
module.exports = Notes;