// src/pages/Login.jsx

import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post(
        "/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      navigate("/dashboard");
      toast.success("Login Successful");

    } catch (error) {

      toast.error(
        error.response?.data?.message
      );

    }
  };

  return (

    <div className="min-h-[90vh] flex justify-center items-center bg-gradient-to-br from-gray-900 via-black to-indigo-950">

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl p-10 rounded-3xl w-[400px]">

        <h2 className="text-4xl font-bold mb-8 text-center text-white">
          Login
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none"
          />

          <button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-4 rounded-xl font-bold hover:scale-105 transition duration-300">
            Login
          </button>

        </form>

      </div>

    </div>

  );
}

export default Login;