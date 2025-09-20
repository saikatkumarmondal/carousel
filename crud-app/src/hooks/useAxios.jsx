import axios from "axios";
import React from "react";

const useAxios = () => {
  const axiosInstance = axios.create({
    baseURL: "http://localhost:7777", // Replace with your API base URL
  });
  return axiosInstance;
};

export default useAxios;
