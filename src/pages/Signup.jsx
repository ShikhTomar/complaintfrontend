// src/pages/Signup.jsx

import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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
        "/auth/signup",
        formData
      );

      navigate("/login");
      toast.success(res.data.message);

    } catch (error) {

      toast.error(
        error.response?.data?.message
      );

    }
  };

  return (

    <div className="min-h-[90vh] flex justify-center items-center bg-gradient-to-br from-black via-purple-950 to-indigo-950">

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl p-10 rounded-3xl w-[420px]">

        <h2 className="text-4xl font-bold mb-8 text-center text-white">
          Signup
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none"
          />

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

          <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-4 rounded-xl font-bold hover:scale-105 transition duration-300">
            Signup
          </button>

        </form>

      </div>

    </div>

  );
}

export default Signup;