import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export const sendInquiry = async (formData) => {
  try {
    const res =  await axios.post(`${API_BASE_URL}/api/landing-contact`,  formData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log("Contact inquiry response:", res.data);
    return res.data;
  } catch (error) {
    console.error("Contact inquiry error:", error?.response?.data || error.message);
    throw error?.response?.data || { message: "Server error. Please try again later" };
  }
}

export const applyForJob = async (formData, resume) => {
 try {
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    data.append("resume", resume);

    const res = await axios.post(`${API_BASE_URL}/api/career/apply`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("Career apply response:", res.data);
    return res.data;
  } catch (error) {
    console.error("Career apply error:", error?.response?.data || error.message);
    throw error?.response?.data || { message: "Server error. Please try again later" };
  }
}