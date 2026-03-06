import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
e.preventDefault();

try{

const res = await axios.post("http://localhost:5000/api/users/register",{
name,
email,
password
});

if(res.data){
alert("Registration successful");
navigate("/login");
}

}catch(error){

alert(error.response?.data?.message || "Registration failed");

}
};

return (
  <div>
    <input
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button onClick={handleRegister}>Register</button>
  </div>
);
}

export default Register;