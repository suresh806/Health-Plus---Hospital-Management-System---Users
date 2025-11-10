import "./account.css";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { createBooking, createPatient } from "../Redux/booking/action";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const notify = (text) => toast(text);

function Account() {
  let initialData = {
    patientName: "",
    age: "",
    gender: "",
    mobile: "",
    address: "",
    email: "",
    disease: "",
    time: "",
    date: "",
  };
  const [formData, setFormData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      dispatch(createPatient({ ...formData, patientID: Date.now() })).then(
        (res) => {
          console.log(res);
          let data = { ...formData, patientID: res.id };
          dispatch(createBooking(data));
          setFormData(initialData);
          notify("Appointment Booked Successfully");
          setLoading(false);
        }
      );
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <ToastContainer />
      <section className="section-area account-wraper1">
        <div className="container">
          <div className="appointment-form form-wraper">
            <h1 className="header-title">Schedule Your Appointment</h1>
            <p className="header-subtitle">Book Your Medical Consultation Today</p>
            <form action="#">
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Full Name"
                  value={formData.patientName}
                  name="patientName"
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email Address"
                      value={formData.email}
                      name="email"
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Phone Number"
                      value={formData.mobile}
                      name="mobile"
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Age"
                      value={formData.age}
                      name="age"
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <select
                      className="form-select form-control"
                      name="gender"
                      onChange={handleFormChange}
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Health Concern / Disease"
                  value={formData.disease}
                  name="disease"
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  className="form-control"
                  placeholder="Full Address"
                  value={formData.address}
                  name="address"
                  onChange={handleFormChange}
                  required
                  rows="2"
                ></textarea>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label className="form-label">Preferred Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={formData.date}
                      name="date"
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label className="form-label">Preferred Time</label>
                    <input
                      type="time"
                      className="form-control"
                      value={formData.time}
                      name="time"
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="btn btn-primary btn-lg submit-btn"
                onClick={handleSubmit}
              >
                {loading ? (
                  <span>
                    <i className="fas fa-spinner fa-spin"></i> Processing...
                  </span>
                ) : (
                  "Schedule Appointment"
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Account;
