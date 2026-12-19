import axios from "axios";
import { serverUrl } from "../App";

const getCurrentUser = async () => {
  try {
    const result = await axios.get(serverUrl + "/api/user/currentuser", {
      withCredentials: true,
    });
    console.log(result.data);
  } catch (e) {
    if (e.response?.status === 400 || e.response?.status === 401) {
      return null;
    }
    console.log(e);
  }
};

export default getCurrentUser;
