import { useState } from "react"

const Login = () => {

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const LoginDataPacket = {
      userName : userName,
      password : password
    };
    console.log("Login successfully", LoginDataPacket);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="userName"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Enter your username"
        className="border"
      />

      <input
        type="password"
        name="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        className="border"
      />

      <button type="submit" className="border hover:text-blue-600">
        Login
      </button>
    </form>
  );
};

export default Login;