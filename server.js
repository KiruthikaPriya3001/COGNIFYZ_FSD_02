const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({extended:true}));

let users=[];

app.get("/",function(req,res){

res.sendFile(__dirname + "/index.html");

});

app.post("/submit",function(req,res){

let name=req.body.name;
let email=req.body.email;
let age=req.body.age;

if(!name || !email || !age)
{
res.send("Server Validation Failed");
}

else{

users.push({name,email,age});

res.send(`
<!DOCTYPE html>
<html>

<head>

<title>Form Submitted</title>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:'Segoe UI',sans-serif;
}

html,body{
height:100%;
}

body{

display:flex;
justify-content:center;
align-items:center;

background:linear-gradient(135deg,#a8edea,#fed6e3);

}

/* Success card */

.card{

width:420px;
background:white;
padding:40px;
border-radius:15px;
box-shadow:0 8px 25px rgba(0,0,0,0.2);
text-align:center;

}

h1{

color:#27ae60;
margin-bottom:20px;

}

p{

font-size:18px;
margin:10px 0;
color:#333;

}

button{

margin-top:20px;
padding:12px 25px;
border:none;
border-radius:25px;
background:linear-gradient(to right,#ff9a9e,#fad0c4);
font-size:16px;
cursor:pointer;

}

button:hover{

transform:scale(1.05);

}

</style>

</head>

<body>

<div class="card">

<h1>✔ Form Submitted Successfully</h1>

<p><b>Name:</b> ${name}</p>
<p><b>Email:</b> ${email}</p>
<p><b>Age:</b> ${age}</p>

<p>👥 Total Users Stored: ${users.length}</p>

<button onclick="window.location.href='/'">
Submit Another Form
</button>

</div>

</body>
</html>
`);

}

});

app.listen(3000,function(){

console.log("Server running on http://localhost:3000");

});