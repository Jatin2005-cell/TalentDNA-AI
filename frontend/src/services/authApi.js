import axios from "axios";

const authApi = axios.create({
  baseURL: "https://talentdna-ai-backend.onrender.com",
});

export default authApi;