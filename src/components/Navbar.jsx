import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");


  const logoutHandler = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };


  return (

    <nav className="bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white px-8 py-4 flex justify-between items-center shadow-lg">

      <h1 className="text-3xl font-extrabold tracking-wide">
        Smart Complaint AI
      </h1>


      <div className="flex gap-6 text-lg font-semibold">

        <Link
          to="/"
          className="hover:text-yellow-300 transition duration-300"
        >
          Home
        </Link>


        {
          !token && (

            <>
              <Link
                to="/login"
                className="hover:text-yellow-300 transition duration-300"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="hover:text-yellow-300 transition duration-300"
              >
                Signup
              </Link>
            </>
          )
        }


        {
          token && (

            <>
              <Link
                to="/dashboard"
                className="hover:text-yellow-300 transition duration-300"
              >
                Dashboard
              </Link>

              <button
                onClick={logoutHandler}
                className="hover:text-red-300 transition duration-300"
              >
                Logout
              </button>
            </>
          )
        }

      </div>

    </nav>

  );
}

export default Navbar;