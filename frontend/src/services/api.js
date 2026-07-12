import axios from "axios";

const api = axios.create({
  baseURL: "https://talentdna-ai-backend.onrender.com"
});

export default api;