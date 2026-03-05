import axios from "axios";

const URL = "http://localhost:3000/leaveInformation";

export const viewLeaveDetails = async () => {
  const result = await axios.get(URL);
  return result.data;
};

export const createLeave = async (newLeave) => {
  const result = await axios.post(URL, newLeave);
  return result.data;
};

export const updateLeaveStatus = async (leaveId, leaveInformation) => {
  const result = await axios.put(`${URL}/${leaveId}`, leaveInformation);
  return result.data;
};