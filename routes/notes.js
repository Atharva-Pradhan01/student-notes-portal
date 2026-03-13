const express = require("express");
const router = express.Router();
const multer = require("multer");

const Note = require("../models/Note");
const User = require("../models/User");

const fs = require("fs");
const path = require("path");

const storage = multer.diskStorage({
 destination: function(req,file,cb){
  cb(null,"uploads/");
 },
 filename: function(req,file,cb){
  cb(null,Date.now()+"-"+file.originalname);
 }
});

const upload = multer({storage:storage});

router.post("/upload", upload.single("file"), async(req,res)=>{

 const {email,title,subject} = req.body;

 const user = await User.findOne({email});

 if(!user){
  return res.status(404).json({message:"User not found"});
 }

 if(user.role !== "admin"){
  return res.status(403).json({message:"Only admin can upload"});
 }

 const note = new Note({
  title:title,
  subject:subject,
  file:req.file.filename
 });

 await note.save();

 res.json({message:"Note uploaded successfully"});
});

router.get("/", async(req,res)=>{

 const notes = await Note.find();

 res.json(notes);

});

router.get("/download/:id", async (req, res) => {

 try {

  const note = await Note.findById(req.params.id);

  if (!note) {
   return res.send("Note not found");
  }

  const fileName = note.file;

  if (!fileName) {
   return res.send("File name missing in database");
  }

  const filePath = path.join(__dirname, "..", "uploads", fileName);

  note.downloads += 1;
  await note.save();

  res.download(filePath);

 } catch (err) {
  console.log(err);
  res.status(500).send("Download error");
 }

});



router.delete("/delete/:id", async (req, res) => {

 try {

  const note = await Note.findById(req.params.id);

  if (!note) {
   return res.json({ message: "Note not found" });
  }

  const filePath = path.join(__dirname, "..", "uploads", note.file);

  if (fs.existsSync(filePath)) {
   fs.unlinkSync(filePath);
  }

  await Note.findByIdAndDelete(req.params.id);

  res.json({ message: "Note deleted successfully" });

 } catch (err) {

  console.log(err);
  res.status(500).json({ message: "Delete failed" });

 }

});

module.exports = router;