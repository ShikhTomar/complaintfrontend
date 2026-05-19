import { Link } from "react-router-dom";

function Dashboard() {

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-950 text-white p-10">

      <h1 className="text-5xl font-bold text-center mb-14">
        Complaint Dashboard
      </h1>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">


        {/* REGISTER COMPLAINT */}
        <Link to="/complaint">

          <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border border-white/20 hover:scale-105 transition duration-300 cursor-pointer">

            <h2 className="text-3xl font-bold mb-4 text-cyan-400">
              Register Complaint
            </h2>

            <p className="text-gray-300">
              Submit new complaints with AI analysis.
            </p>

          </div>

        </Link>


        {/* VIEW COMPLAINTS */}
        <Link to="/complaints">

          <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border border-white/20 hover:scale-105 transition duration-300 cursor-pointer">

            <h2 className="text-3xl font-bold mb-4 text-green-400">
              View Complaints
            </h2>

            <p className="text-gray-300">
              Track and manage all complaints.
            </p>

          </div>

        </Link>

      </div>

    </div>

  );
}

export default Dashboard;