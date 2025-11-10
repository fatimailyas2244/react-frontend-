import React from "react";
import './login.css'

function Login(){
    return(
<div className="login-container">
    {/*Login*/}
    <img src="img logo.jpg" alt="logo" className="login-logo" />
     
    {/*Login from*/} 
    <h2>login</h2>
    <from>
        <input type="text" placeholder="username" required />
        <input type="password" placeholder="password" required />
        <button type="submit">Login</button>

  </from>
</div>
  );
}
    
export default Login;
    