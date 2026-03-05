import axios from "axios";

const URL = "http://localhost:3000/logins";

export const signIn = async () => {
  const result = await axios.get(URL);
  return result.data;
};

export const signUp = async (newUser) => {
  const result = await axios.post(URL, newUser);
  return result.data;
};