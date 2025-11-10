import * as types from "./types";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

//login user
export const authLogin = (data) => async (dispatch) => {
  try {
    dispatch({ type: types.LOGIN_USER_REQUEST });
    
    // Check if server is running
    try {
      await axios.get(`${API_URL}/health`);
    } catch (error) {
      dispatch({
        type: types.LOGIN_USER_ERROR,
        payload: {
          message: "Server is not running. Please start the backend server."
        }
      });
      return { message: "Server is not running. Please start the backend server." };
    }
    
    const res = await axios.post(
      `${API_URL}/patients/login`,
      data,
      {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 5000 // 5 second timeout
      }
    );
    
    console.log(res);
    dispatch({
      type: types.LOGIN_USER_SUCCESS,
      payload: {
        message: res.data.message,
        user: res.data.user,
        token: res.data.token,
        report: res.data.report,
      },
    });
    return res.data;
  } catch (error) {
    console.log('Login Error:', error);
    let errorMessage = "Error occurred, unable to Login.";
    
    if (error.code === 'ERR_NETWORK') {
      errorMessage = "Unable to connect to server. Please check if the server is running.";
    } else if (error.response) {
      errorMessage = error.response.data.message || "Server error occurred.";
    }
    
    dispatch({
      type: types.LOGIN_USER_ERROR,
      payload: {
        message: errorMessage
      }
    });
    return { message: errorMessage };
  }
};

// logout user

export const authLogout = () => async (dispatch) => {
  try {
    dispatch({
      type: types.AUTH_LOGOUT,
    });
  } catch (error) {
    console.log(error);
  }
};

//forgot password
export const forgotPassword = (data) => async (dispatch) => {
  try {
    if (!API_URL) {
      return { message: "API URL is not configured" };
    }

    let url = "";
    if (data.type === "doctor") url = "/doctors/forgot-password";
    else if (data.type === "nurse") url = "/nurses/forgot-password";
    else if (data.type === "admin") url = "/admin/forgot";
    else if (data.type === "patient") url = "/patients/forgot-password";

    try {
      const res = await axios.post(
        `${API_URL}${url}`,
        { email: data.email },
        {
          headers: {
            'Content-Type': 'application/json'
          },
          timeout: 5000
        }
      );
      return res.data || { message: "Password reset request processed" };
    } catch (error) {
      if (error.code === 'ECONNABORTED') {
        return { message: "Request timed out. Please try again." };
      }
      if (error.response) {
        return { 
          message: error.response.data?.message || "Server error occurred"
        };
      }
      if (error.code === 'ERR_NETWORK') {
        return { message: "Unable to connect to server. Please check if the server is running." };
      }
      return { message: "Error processing request" };
    }
  } catch (error) {
    console.error('Forgot password error:', error);
    return { message: "An unexpected error occurred" };
  }
};
