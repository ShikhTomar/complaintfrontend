import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function ComplaintList() {

  const [complaints, setComplaints] = useState([]);

  const [search, setSearch] = useState("");


  // FETCH ALL COMPLAINTS
  const fetchComplaints = async () => {

    try {

      const res = await API.get("/complaints");

      setComplaints(res.data);

    } catch (error) {

      console.log(error);

    }
  };


  // SEARCH BY LOCATION
  const searchByLocation = async () => {

    try {

      const res = await API.get(
        `/complaints/search/location?location=${search}`
      );

      setComplaints(res.data);

    } catch (error) {

      console.log(error);

    }
  };


  // DELETE COMPLAINT
  const deleteComplaint = async (id) => {

    try {

      await API.delete(`/complaints/${id}`);

      toast.success("Complaint Deleted");

      fetchComplaints();

    } catch (error) {

      console.log(error);

      toast.error("Delete Failed");

    }
  };


  // UPDATE STATUS
  const updateStatus = async (id) => {

    try {

      await API.put(`/complaints/${id}`, {
        status: "Resolved",
      });

      toast.success("Status Updated");

      fetchComplaints();

    } catch (error) {

      console.log(error);

      toast.error("Update Failed");

    }
  };


  // LOAD COMPLAINTS
  useEffect(() => {

    fetchComplaints();

  }, []);


  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-indigo-950 p-10 text-white">

      <h1 className="text-5xl font-bold mb-10 text-center">
        Complaint List
      </h1>


      {/* SEARCH */}
      <div className="flex gap-4 mb-10 justify-center">

        <input
          type="text"
          placeholder="Search by location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-4 rounded-xl bg-white/20 border border-white/20 outline-none w-[350px]"
        />

        <button
          onClick={searchByLocation}
          className="bg-cyan-500 px-8 rounded-xl font-bold hover:bg-cyan-600 transition"
        >
          Search
        </button>


        <button
          onClick={fetchComplaints}
          className="bg-purple-500 px-8 rounded-xl font-bold hover:bg-purple-600 transition"
        >
          All Complaints
        </button>

      </div>


      {/* COMPLAINT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {
          complaints.map((item) => (

            <div
              key={item._id}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl shadow-2xl border border-white/20"
            >

              <h2 className="text-3xl font-bold mb-4 text-cyan-400">
                {item.title}
              </h2>


              <p className="mb-2">
                <span className="font-bold text-yellow-300">
                  Name:
                </span>

                {" "}
                {item.name}
              </p>


              <p className="mb-2">
                <span className="font-bold text-yellow-300">
                  Email:
                </span>

                {" "}
                {item.email}
              </p>


              <p className="mb-2">
                <span className="font-bold text-yellow-300">
                  Category:
                </span>

                {" "}
                {item.category}
              </p>


              <p className="mb-2">
                <span className="font-bold text-yellow-300">
                  Location:
                </span>

                {" "}
                {item.location}
              </p>


              <p className="mb-2">
                <span className="font-bold text-yellow-300">
                  Status:
                </span>

                <span className="ml-2 text-green-300 font-bold">
                  {item.status}
                </span>
              </p>


              <p className="mt-4 text-gray-300">
                {item.description}
              </p>


              {/* BUTTONS */}
              <div className="flex gap-4 mt-6">

                {/* DELETE */}
                <button
                  onClick={() => deleteComplaint(item._id)}
                  className="bg-red-500 px-5 py-2 rounded-xl font-bold hover:bg-red-600 transition"
                >
                  Delete
                </button>


                {/* UPDATE STATUS */}
                <button
                  onClick={() => updateStatus(item._id)}
                  className="bg-green-500 px-5 py-2 rounded-xl font-bold hover:bg-green-600 transition"
                >
                  Mark Resolved
                </button>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default ComplaintList;