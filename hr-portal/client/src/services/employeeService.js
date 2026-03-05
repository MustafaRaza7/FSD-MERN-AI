import axios from "axios";

const URL = "http://localhost:3000/employees";

export const viewEmployees = async () => {
  const result = await axios.get(URL);
  return result.data;
};

export const createEmployees = async (newEmployee) => {
  const result = await axios.post(URL, newEmployee);
  return result.data;
};