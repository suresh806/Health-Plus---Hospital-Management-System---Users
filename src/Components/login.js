import "./login.css";
import "../index.css";
import { FaHospitalAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import NavBars from "../Sections/navbar";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { authLogin, forgotPassword } from "../Redux/auth/action";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const notify = (text) => toast(text);

function Login() {
  const [form, setForm] = useState({ patientID: "", password: "" });
  const [email, setemail] = useState("");
  const [forgotLoading, setforgetLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClick = async (e) => {
    try {
      if (!form.patientID || !form.password) {
        return notify("Please fill in all fields");
      }
      
      const res = await dispatch(authLogin(form));
      
      // Always ensure we have a response object
      if (!res || typeof res !== 'object') {
        return notify("Error connecting to server. Please try again.");
      }
      
      // Check for success message using optional chaining
      if (res?.message === "Login Successful.") {
        notify("Login Successful.");
        return navigate("/");
      }
      
      // Display the error message from the server or a default message
      notify(res?.message || "Error occurred, unable to Login.");
      
    } catch (error) {
      console.error('Login error:', error);
      notify("Error occurred, unable to Login.");
    }
  };

  const HandlePassword = async () => {
    try {
      // Validate email
      if (!email) {
        return notify("Please enter your email address");
      }
      if (!email.includes('@')) {
        return notify("Please enter a valid email address");
      }

      const data = { email, type: "patient" };
      setforgetLoading(true);

      const response = await dispatch(forgotPassword(data));
      setforgetLoading(false);

      // Handle different response cases
      if (!response) {
        return notify("Error connecting to server");
      }

      // Use optional chaining to safely access message
      const message = response?.message;

      if (message === "Patient not found") {
        return notify("User Not Found");
      }

      if (message?.toLowerCase().includes('error')) {
        return notify(message);
      }

      // Success case
      setemail("");
      return notify("Account details have been sent to your email");
    } catch (error) {
      console.error('Password reset error:', error);
      setforgetLoading(false);
      notify("Error occurred while resetting password");
    }
  };

  return (
    <>
      <ToastContainer />
      <NavBars />
      <div className="section-area account-wraper2">
        <div className="login-container">
          <div className="login-card">
            <div className="login-header">
              <div className="logo-link">
                <FaHospitalAlt className="logo-icon" />
                <span className="logo-text">
                  <span className="logo-health">Health</span>
                  <span className="logo-plus">Plus</span>
                </span>
              </div>
              <h2>Patient Login</h2>
              <p>Welcome back! Please enter your details</p>
            </div>

            <form className="login-form" action="#">
              <div className="form-group">
                <label>Patient ID</label>
                <div className="input-group">
                  <i className="fas fa-user"></i>
                  <input
                    name="patientID"
                    value={form.patientID}
                    type="text"
                    className="form-control"
                    placeholder="Enter your Patient ID"
                    onChange={onChange}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Password</label>
                <div className="input-group">
                  <i className="fas fa-lock"></i>
                  <input
                    name="password"
                    value={form.password}
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    onChange={onChange}
                  />
                </div>
              </div>

              <button type="button" className="login-button" onClick={handleClick}>
                {!forgotLoading ? (
                  <span>
                    Login <i className="fas fa-arrow-right"></i>
                  </span>
                ) : (
                  <span>
                    <i className="fas fa-spinner fa-spin"></i> Logging in...
                  </span>
                )}
              </button>
            </form>

            <div className="divider">
              <span>Or</span>
            </div>

            <div className="forgot-password-section">
              <h3>Forgot Your Account Details?</h3>
              <p>Enter your email to recover your account</p>
              
              <div className="recovery-form">
                <div className="input-group">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={({ target }) => setemail(target.value)}
                    placeholder="Enter your email address"
                    className="form-control"
                  />
                </div>
                
                <button 
                  className="recovery-button" 
                  onClick={HandlePassword}
                  disabled={forgotLoading}
                >
                  {forgotLoading ? (
                    <span>
                      <i className="fas fa-spinner fa-spin"></i> Sending...
                    </span>
                  ) : (
                    <span>
                      Reset Account <i className="fas fa-paper-plane"></i>
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="login-features">
            <div className="feature">
              <i className="fas fa-user-shield"></i>
              <h3>Secure Access</h3>
              <p>Your medical information is protected with industry-standard encryption</p>
            </div>
            <div className="feature">
              <i className="fas fa-history"></i>
              <h3>24/7 Access</h3>
              <p>View your medical records and appointments anytime, anywhere</p>
            </div>
            <div className="feature">
              <i className="fas fa-calendar-check"></i>
              <h3>Easy Booking</h3>
              <p>Schedule appointments and get instant confirmations</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
