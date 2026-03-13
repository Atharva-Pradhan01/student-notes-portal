// protect dashboard

if(window.location.pathname.includes("dashboard.html")){

 const email = localStorage.getItem("email");

 if(!email){

  window.location.href = "/login.html";

 }

}

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const notesRoutes = require("./routes/notes");

const app = express();

app.use(express.json());
app.use(cors());

app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err=> console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

app.get("/", (req,res)=>{
    res.redirect("/login.html");
});
function logout(){

 localStorage.removeItem("email");
 localStorage.removeItem("role");

 window.location.href = "/login.html";

}

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
 console.log("Server running on port " + PORT);
});