import React, { useState } from "react";

function LoginForm(){

const[email,setEmail]=useState("");
const[password,setPassword]=useState("");

const[emailError,setEmailError]=useState("");
const[passwordError,setPasswordError]=useState("");

function handleSubmit(e){

e.preventDefault();

setEmailError("");
setPasswordError("");

let isValid=true;

if(email===""){
setEmailError("Email is required");
isValid=false;
}
else if(!/\S+@\S+\.\S+/.test(email)){
setEmailError("Invalid email format");
isValid=false;
}

if(password===""){
setPasswordError("Password is required");
isValid=false;
}
else if(password.length<6){
setPasswordError("Password must be at least 6 characters");
isValid=false;
}

if(isValid){
alert("Login Successful!");
}
else{
alert("Login Failed! Please check your details.");
}

}

return(
<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh",
flexDirection:"column"
}}>

<h1>Login Form</h1>

<form onSubmit={handleSubmit}>

<div>
<input
type="text"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>
</div>

<div style={{color:"red"}}>
{emailError}
</div>

<br />

<div>
<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>
</div>

<div style={{color:"red"}}>
{passwordError}
</div>

<br />
<center>
<button type="submit">Login</button>
</center>

</form>

</div>
);

}

export default LoginForm;