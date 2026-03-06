import { GoogleLogin } from "@react-oauth/google";
import { use, useState } from "react";
import { jwtDecode } from "jwt-decode";

const Login =( {onLogin, setUser})  =>{
    const handleLoginSuccess = (credentialResponse)=>{
        console.log("Google token:", credentialResponse.credential);
        const decoded= jwtDecode(credentialResponse.credential)
        console.log("decoded user" , decoded)
        setUser(decoded)
        onLogin(true);
    };

    return(
        <GoogleLogin 
        onSuccess={handleLoginSuccess}
        onError={()=>console.log("Login Failed")}
        />
    );
}

/* const Login = ({onLogin}) => {
const [user, setUser]=useState("")
  const [password, setPassword]=useState("")

  const handleSubmit=()=>{
    if (user==="admin@gmail.com" && password==="password"){
        onLogin(true);
    }else{
        alert("Invalid credentials")
    }
  }
  return (
    <div>
        <h2>Login:</h2>
<form onSubmit={handleSubmit}>
    <input
    type="text"
    value={user}
    placeholder="Enter your username"
    onChange={(e)=>setUser(e.target.value)}
    />

        <input
    type="text"
    value={password}
    placeholder="Enter your username"
    onChange={(e)=>setPassword(e.target.value)}
    />
    <button type="submit">Submit</button>
    </form>
    </div>
  )
}
*/
export default Login