import { useState } from "react";
import { useRouter } from "next/router";

export default function UserLogin() {
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    // Simple password check (replace with real auth in production)
    if (password === "user") {
      localStorage.setItem("isUser", "true");
      router.push("/");
    } else {
      alert("Incorrect password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-xl font-bold text-center mb-4 text-gray-800">User Login</h2>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
        />
        <button
          onClick={handleLogin}
          className="bg-pink-600 text-white w-full py-2 rounded hover:bg-pink-700"
        >
          Login
        </button>
      </div>
    </div>
  );
}
