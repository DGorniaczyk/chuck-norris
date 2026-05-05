import { useState } from "react";
import { api } from "../api/api";
import { useNavigate, Link } from "react-router-dom";
import { TextField } from "@mui/material";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.access_token);
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
    }
  };

  const isDisabled = !email || !password;

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#5b64b4] relative overflow-hidden">
      {/* Decorative dots - left side */}
      <div className="absolute top-1/4 left-20 space-y-2">
        <div className="flex gap-2">
          <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
          <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
        </div>
        <div className="flex gap-2 ml-4">
          <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
          <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
        </div>
        <div className="flex gap-2">
          <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
        </div>
      </div>

      {/* Decorative dots - right side */}
      <div className="absolute bottom-1/3 right-20 space-y-2">
        <div className="flex gap-2 justify-end">
          <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
          <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
        </div>
        <div className="flex gap-2 justify-end mr-4">
          <div className="w-2 h-2 bg-pink-300 rounded-full"></div>
          <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
        </div>
        <div className="flex gap-2 justify-end">
          <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
        </div>
      </div>

      <div className="bg-white w-[min(1200px,calc(100%-48px))] max-w-[1200px]-10 sm:p-14 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-10">
        <div className="flex justify-center mb-4">
          <img
            src="https://www.svgrepo.com/show/188692/joke.svg"
            className="w-12 h-12"
          />
        </div>

        <h1 className="text-center text-3xl mb-10 text-gray-700">
          Explore “Chuck Jokes” with us!
        </h1>

        <div className="flex flex-col gap-6 w-full max-w-[400px] mx-auto">
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Type your email"
            fullWidth
            variant="outlined"
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f8fafc',
                borderRadius: '8px',
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#e5e7eb',
                borderWidth: '2px',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#cbd5e1',
                borderWidth: '2px',
              },
              '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#818cf8',
                borderWidth: '2px',
              },
            }}
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type your password"
            fullWidth
            variant="outlined"
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f8fafc',
                borderRadius: '8px',
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#e5e7eb',
                borderWidth: '2px',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#cbd5e1',
                borderWidth: '2px',
              },
              '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#818cf8',
                borderWidth: '2px',
              },
            }}
          />
        </div>
        <button
          disabled={isDisabled}
          onClick={handleLogin}
          className={`mt-8 px-12 py-3 rounded-[16px] text-sm font-semibold max-w-[400px] mx-auto block transition ${
            isDisabled
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-gray-700 text-white hover:bg-gray-800"
          }`}
        >
          LOG IN
        </button>

        <p className="text-center text-sm mt-5 text-gray-600">
          Don’t have an account?{' '}
          <Link to="/register" className="text-black font-semibold">
            Sign up here.
          </Link>
        </p>

        <p className="text-center text-xs mt-8 text-pink-500 ">
          “Chuck Norris can login without signing up, on any website”
        </p>
      </div>
    </div>
  );
}