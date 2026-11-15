import axios from "axios";

const api = axios.create({
  baseURL: "https://vocal-fusion-api-68882690958.africa-south1.run.app",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT to every request
api.interceptors.request.use(
  (config) => {
    const jwt = localStorage.getItem("jwt");

    if (jwt) {
      config.headers.Authorization = `Bearer ${jwt}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;




// import axios from "axios";

// const api = axios.create({
//   // baseURL: "https://vocal-fusion.onrender.com",
//   baseURL: "https://vocal-fusion-api-68882690958.africa-south1.run.app",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export default api;
