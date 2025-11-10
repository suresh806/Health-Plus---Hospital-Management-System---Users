import React, { useRef } from "react";
import "./Report.css";
import "./about.css";
import "../index.css";
import NavBars from "../Sections/navbar";
import { FiHome } from "react-icons/fi";
import Footer from "../Sections/footer";
import ToTop from "../Sections/totop";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const notify = (text) => toast(text);

function Service() {
  let { data } = useSelector((store) => store.auth);
  const reportRefs = useRef([]);

  if (data.isAuthenticated !== true) {
    notify("Please Login to get your reports");
  }

  // Download PDF for a specific report
  const handleDownloadPDF = async (idx) => {
    const input = reportRefs.current[idx];
    if (!input) return;
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('HealthReport.pdf');
  };

  return (
    <div>
      <ToastContainer />
      <NavBars />
      <div className="page-banner-new">
        <div className="banner-shapes">
          <div className="banner-shape-1"></div>
          <div className="banner-shape-2"></div>
        </div>
        <div className="container">
          <div className="banner-content-new">
            <h1 className="banner-title-new">Your Health Reports</h1>
            <p className="banner-subtitle-new">Access and Download Your Medical Records</p>
            <div className="banner-navigation-new">
              <Link to="/" className="nav-button-new">
                <FiHome className="nav-icon" />
                <span>Home</span>
              </Link>
              <div className="nav-separator-new"></div>
              <div className="nav-button-new active">
                <span>Reports</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {data.isAuthenticated !== true ? null : (
        <div className="reportTables">
          <div className="reports-summary">
            <h2>Reports Overview</h2>
            <p>Your recent medical reports and consultations</p>
          </div>
          <table>
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Health Concern</th>
                <th>Consulting Doctor</th>
                <th>Department</th>
                <th>Visit Date</th>
              </tr>
            </thead>
            <tbody>
              {data?.report.map((elem, index) => {
                return (
                  <tr key={index}>
                    <td>{elem.patientName}</td>
                    <td>{elem.patientDisease}</td>
                    <td>{elem.docName}</td>
                    <td>{elem.docDepartment}</td>
                    <td>{elem.date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {data.isAuthenticated !== true ? (
        <div className="reportLogin">
          <h1>No reports available</h1>
          <h1>Please login !</h1>
        </div>
      ) : (
        <>
          {data?.report.map((elem, idx) => [
            <div className="reportContainer" key={idx} ref={el => reportRefs.current[idx] = el}>
              <div className="reportHeading">
                <h1>HEALTH REPORT</h1>
              </div>
              <div className="reportDetail">
                <div className="doctor-info">
                  <h3>Doctor Information</h3>
                  <p><span>Doctor Name:</span> {elem.docName}</p>
                  <p><span>Contact:</span> {elem.docMobile}</p>
                  <p><span>Department:</span> {elem.docDepartment}</p>
                </div>
                <div className="patient-info">
                  <h3>Patient Information</h3>
                  <p><span>Name:</span> {elem.patientName}</p>
                  <p><span>Age:</span> {elem.patientAge}</p>
                  <p><span>Gender:</span> {elem.patientGender}</p>
                </div>
              </div>
              <div className="reportMedical">
                <div className="medical-labels">
                  <h3>Medical Information</h3>
                  <p>Blood Group</p>
                  <p>Health Concern</p>
                  <p>Temperature</p>
                  <p>Weight</p>
                  <p>Blood Pressure</p>
                  <p>Blood Sugar</p>
                  <p>Additional Notes</p>
                </div>
                <div className="medical-values">
                  <h3>&nbsp;</h3>
                  <p>{elem.patientBloodGroup}</p>
                  <p>{elem.patientDisease}</p>
                  <p>{elem.patientTemperature}°C</p>
                  <p>{elem.patientWeight} kg</p>
                  <p>{elem.patientBP} mm/Hg</p>
                  <p>{elem.patientGlucose} mg/dL</p>
                  <p>{elem.extrainfo}</p>
                </div>
              </div>
              <div className="reportMedicines">
                <h3>Prescribed Medications</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Medication</th>
                      <th>Dosage</th>
                      <th>Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {elem.medicines.map((ele, medIdx) => {
                      return (
                        <tr key={medIdx}>
                          <td>{ele.medName}</td>
                          <td>{ele.dosage}</td>
                          <td>{ele.duration}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="reportDate">
                <p>Report Date: {elem.date}</p>
                <p>Report Time: {elem.time}</p>
              </div>
            </div>,
            <div key={"btn-"+idx} className="download-btn-wrapper">
              <button 
                onClick={() => handleDownloadPDF(idx)} 
                className="download-btn"
              >
                <i className="fas fa-download"></i>
                Download Report PDF
              </button>
            </div>
          ])}
        </>
      )}
      <Footer />
      <ToTop />
    </div>
  );
}

export default Service;
