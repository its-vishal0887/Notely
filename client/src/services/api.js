import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

export const getCurrentUser = async (dispatch) => {
  try {
    const result = await axios.get(serverUrl + "/api/user/currentuser", {
      withCredentials: true,
    });
    dispatch(setUserData(result.data.user));
  } catch (e) {
    if (e.response?.status === 400 || e.response?.status === 401) {
      return null;
    }
    console.log(e);
  }
};

export const generateNotes = async (payload) => {
  const res = await axios.post(serverUrl + "/api/notes/generate-notes", payload, { withCredentials: true });
  return res.data;
};
