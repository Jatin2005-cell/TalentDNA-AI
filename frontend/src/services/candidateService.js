import api from "./api";

// OPTIONAL: if you still call it from UI, keep wrapper
export const uploadDataset = async (formData) => {
  const response = await api.post("/analyze", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};