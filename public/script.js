// -------- LOGIN --------

async function login(){

 const email = document.getElementById("email").value;
 const password = document.getElementById("password").value;

 const response = await fetch("/api/auth/login",{
  method:"POST",
  headers:{
   "Content-Type":"application/json"
  },
  body:JSON.stringify({
   email:email,
   password:password
  })
 });

 const data = await response.json();

 if(response.ok){

  localStorage.setItem("email", data.email);
  localStorage.setItem("role", data.role);

  window.location.href="/dashboard.html";

 }else{

  alert(data.message);

 }

}



// -------- REGISTER --------

async function register(){

 const email = document.getElementById("email").value;
 const password = document.getElementById("password").value;

 const response = await fetch("/api/auth/register",{
  method:"POST",
  headers:{
   "Content-Type":"application/json"
  },
  body:JSON.stringify({
   email:email,
   password:password
  })
 });

 const data = await response.json();

 alert(data.message);

}



// -------- ADMIN PANEL VISIBILITY --------

const role = localStorage.getItem("role");

if(role === "admin"){

 const panel = document.getElementById("adminPanel");
 const upload = document.getElementById("uploadSection");

 if(panel) panel.style.display="block";
 if(upload) upload.style.display="block";

}



// -------- LOAD NOTES --------

let allNotes = [];

async function loadNotes(){

 const response = await fetch("/api/notes");

 const notes = await response.json();

 allNotes = notes;

 displayNotes(notes);

}



// -------- DISPLAY NOTES --------

function displayNotes(notes){

 const container = document.getElementById("notesContainer");

 if(!container) return;

 container.innerHTML = "";

 notes.forEach(note=>{

  container.innerHTML += `

  <div class="card mb-3">
  <div class="card-body">

  <h5 class="card-title">${note.title}</h5>

  <p class="card-text">
  Subject: ${note.subject}
  </p>

  <p class="card-text">
  Downloads: ${note.downloads}
  </p>

  <a href="/api/notes/download/${note._id}" class="btn btn-success btn-sm">
  Download
  </a>

  ${localStorage.getItem("role") === "admin"
  ? `<button onclick="deleteNote('${note._id}')" class="btn btn-danger btn-sm ms-2">Delete</button>`
  : ""}

  </div>
  </div>

  `;

 });

}



// -------- SEARCH NOTES --------

function searchNotes() {
  const query = document.getElementById("search").value.toLowerCase().trim();

  const filtered = allNotes.filter(note =>
    (note.title && note.title.toLowerCase().includes(query)) ||
    (note.subject && note.subject.toLowerCase().includes(query))
  );

  displayNotes(filtered);
}



// -------- ADMIN UPLOAD --------

async function uploadNote(){

 const title = document.getElementById("title").value;
 const subject = document.getElementById("subject").value;
 const file = document.getElementById("file").files[0];

 const formData = new FormData();

 formData.append("email", localStorage.getItem("email"));
 formData.append("title", title);
 formData.append("subject", subject);
 formData.append("file", file);

 const response = await fetch("/api/notes/upload",{
  method:"POST",
  body:formData
 });

 const data = await response.json();

 alert(data.message);

 loadNotes();

}

async function deleteNote(id){

 if(!confirm("Are you sure you want to delete this note?")) return;

 const response = await fetch("/api/notes/delete/" + id,{
  method:"DELETE"
 });

 const data = await response.json();

 alert(data.message);

 loadNotes();

}

// -------- LOAD NOTES WHEN PAGE OPENS --------

window.onload = function(){

 loadNotes();

};