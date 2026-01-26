import axios from "axios";

const axiosConfig = axios.create({
  baseURL: "http://localhost:4000",
  timeout: 10000,
});

export { axiosConfig };