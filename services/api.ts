import axios from "axios";

const API_BASE_URL =
  "http://localhost:8080";

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,

  headers: {
    "Content-Type":
      "application/json",
  },
});

// REQUEST

api.interceptors.request.use(
  async (config) => {
    // FUTURO TOKEN

    // const token = await AsyncStorage.getItem("token");

    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

// RESPONSE

api.interceptors.response.use(
  (response) => {
    return response.data;
  },

  (error) => {
    console.log(
      "Erro API:",
      error.response?.data ||
        error.message
    );

    return Promise.reject(error);
  }
);

export default api;