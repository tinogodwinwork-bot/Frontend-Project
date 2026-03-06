import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const loginAdmin = async () => {

 try{

const res = await axios.post("http://localhost:5000/api/admin/login",{
email,
password
});

if(res.data){
navigate("/admin");
}

}catch(error){

alert("Invalid admin credentials");

}

  };

  return (

    <div className="center-page">

      <h1>Admin Login</h1>

      <div className="form-box">

        <input
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />

        <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={loginAdmin}>Login</button>

      </div>

    </div>

  );

}

export default AdminLogin;