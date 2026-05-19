import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function ComplaintForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    description: "",
    category: "",
    location: "",
    status: "Pending",
  });

  const [aiResult, setAiResult] = useState(null);


  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  // HANDLE SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      // SAVE COMPLAINT
      await API.post("/complaints", formData);


      // AI ANALYSIS
      const aiRes = await API.post(
        "/ai/analyze",
        formData
      );

      setAiResult(aiRes.data);

      toast.success("Complaint Submitted Successfully");

    } catch (error) {

      console.log(error);

      toast.error("Something went wrong");

    }
  };


  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-indigo-950 p-10 text-white">

      <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border border-white/20">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Register Complaint
        </h1>


        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-6"
        >

          {/* NAME */}
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 outline-none border border-white/20"
            required
          />


          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 outline-none border border-white/20"
            required
          />


          {/* TITLE */}
          <input
            type="text"
            name="title"
            placeholder="Complaint Title"
            value={formData.title}
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 outline-none border border-white/20"
            required
          />


          {/* CATEGORY */}
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 outline-none border border-white/20"
            required
          />


          {/* LOCATION */}
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 outline-none border border-white/20"
            required
          />


          {/* STATUS */}
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 outline-none border border-white/20"
          >

            <option className="text-black">
              Pending
            </option>

            <option className="text-black">
              Resolved
            </option>

          </select>


          {/* DESCRIPTION */}
          <textarea
            rows="5"
            name="description"
            placeholder="Complaint Description"
            value={formData.description}
            onChange={handleChange}
            className="p-4 rounded-xl bg-white/20 outline-none border border-white/20 col-span-2"
            required
          />


          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="col-span-2 bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-xl text-xl font-bold hover:scale-105 transition duration-300"
          >
            Submit Complaint
          </button>

        </form>


        {/* AI RESULT */}
        {
          aiResult && (

            <div className="mt-10 bg-white/10 p-6 rounded-2xl border border-cyan-400 shadow-xl">

              <h2 className="text-3xl font-bold mb-6 text-cyan-400">
                AI Analysis Result
              </h2>

              <pre className="whitespace-pre-wrap text-lg text-gray-200">
                {aiResult.result}
              </pre>

            </div>

          )
        }

      </div>

    </div>

  );
}

export default ComplaintForm;