import axios from "axios";

const API = axios.create({
 baseURL: "https://complaintbackend-oug6.onrender.com/api",
});

export default API;