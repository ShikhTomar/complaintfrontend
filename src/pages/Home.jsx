// src/pages/Home.jsx

function Home() {

  return (

    <div className="min-h-[90vh] bg-gradient-to-br from-black via-gray-900 to-purple-900 flex flex-col justify-center items-center text-white px-6">

      <h1 className="text-6xl font-extrabold mb-6 text-center leading-tight">
        AI Smart Complaint <br /> Management System
      </h1>

      <p className="text-xl text-gray-300 max-w-3xl text-center mb-8">
        Register complaints, track issues, analyze complaints using AI,
        and manage everything in one smart platform.
      </p>

      <button className="bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 rounded-full text-xl font-bold hover:scale-105 transition duration-300 shadow-xl">
        Explore System
      </button>

    </div>

  );
}

export default Home;