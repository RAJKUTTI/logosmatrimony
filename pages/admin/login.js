import { useState } from "react";
import { useRouter } from "next/router";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    if (password === "1234" && username === "raja") {
      localStorage.setItem("isAdmin", "true");
      router.push("/admin/gallery");
    } else {
      alert("Wrong password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md">
        <h2 className="text-xl mb-4 font-semibold text-center text-black">Admin Login</h2>
        <input 
          type="username"
          placeholder="Enter Username "
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 w-full mb-4 rounded placeholder-gray text-black"
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full mb-4 rounded placeholder-gray text-black"
        />
        <button onClick={handleLogin} className="bg-pink-600 text-white px-4 py-2 rounded w-full">
          Login
        </button>
      </div>
    </div>
  );
}
