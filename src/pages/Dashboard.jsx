import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import {
  FaSearch,
  FaFilter,
  FaTrash,
  FaEye,
  FaPlus,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
} from "react-icons/fa";



const initialFormState = {
  country: "",
  state: "",
  city: "",
  hospital: "",
  specialty: "",
  patientLocation: "ICU",
  bedNo: "",
  name: "",
  age: "",
  gender: "Male",
  uhidNo: "",
  ipdNo: "",
  address: "",
  contactNo: "",
  comorbidities: "No",
  comorbiditiesList: {
    HTN: false,
    DM: false,
    CAD: false,
    BA: false,
    ThyroidDisorder: false,
    Other: false,
  },
  comorbiditiesOtherSpecify: "",
  conscious: "Yes",
  gcsEye: "E4",
  gcsVerbal: "V5",
  gcsMotor: "M6",
  pupilLeftSize: "Normal",
  pupilLeftLightReaction: "Yes",
  pupilRightSize: "Normal",
  pupilRightLightReaction: "Yes",
  movingAllLimbs: "Yes",
  limbSide: "Left",
  limbCondition: "Hemiplagia",
  powerLeftUpper: "5/5",
  powerLeftLower: "5/5",
  powerRightUpper: "5/5",
  powerRightLower: "5/5",
  dtrBiceps: "++",
  dtrTriceps: "++",
  dtrSupinator: "++",
  dtrKnee: "++",
  dtrAnkle: "++",
  plantarLeft: "Flexor",
  plantarRight: "Flexor",
};

const Dashboard = ({ activeTab, setActiveTab }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterLocation, setFilterLocation] = useState("All");
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // Load patients from LocalStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("patient_records");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Filter out mock patients to keep only user-added data
        const userAdded = parsed.filter((p) => !p.id.toString().startsWith("mock-"));
        setPatients(userAdded);
        localStorage.setItem("patient_records", JSON.stringify(userAdded));
      } catch (e) {
        console.error("Error parsing stored patients", e);
        setPatients([]);
      }
    } else {
      localStorage.setItem("patient_records", JSON.stringify([]));
      setPatients([]);
    }
  }, []);

  const saveToStorage = (updatedList) => {
    setPatients(updatedList);
    localStorage.setItem("patient_records", JSON.stringify(updatedList));
  };

  // Glasgow Coma Scale Calculator
  const getGcsDetails = (eVal, vVal, mVal) => {
    const e = parseInt(eVal.replace("E", "")) || 4;
    const v = parseInt(vVal.replace("V", "")) || 5;
    const m = parseInt(mVal.replace("M", "")) || 6;
    const total = e + v + m;

    let severity = "Mild / Normal";
    let colorClass = "gcs-mild";
    if (total <= 8) {
      severity = "Severe Brain Injury / Comatose";
      colorClass = "gcs-severe";
    } else if (total <= 12) {
      severity = "Moderate Brain Injury";
      colorClass = "gcs-moderate";
    }
    return { score: total, severity, colorClass };
  };

  const gcs = getGcsDetails(formData.gcsEye, formData.gcsVerbal, formData.gcsMotor);

  // Form Fields Handlers
  const handleTextChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleComorbidityCheck = (condition) => {
    setFormData((prev) => ({
      ...prev,
      comorbiditiesList: {
        ...prev.comorbiditiesList,
        [condition]: !prev.comorbiditiesList[condition],
      },
    }));
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Standard clinical validation
    if (!formData.name.trim()) newErrors.name = "Patient name is required";
    if (!formData.age.trim() || isNaN(formData.age) || parseInt(formData.age) <= 0) {
      newErrors.age = "Please enter a valid age";
    }
    if (!formData.uhidNo.trim()) newErrors.uhidNo = "UHID number is required";
    if (!formData.ipdNo.trim()) newErrors.ipdNo = "IPD number is required";
    if (!formData.hospital.trim()) newErrors.hospital = "Hospital name is required";
    if (!formData.bedNo.trim()) newErrors.bedNo = "Bed number is required";
    if (!formData.contactNo.trim()) {
      newErrors.contactNo = "Contact number is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const gcsCalc = getGcsDetails(formData.gcsEye, formData.gcsVerbal, formData.gcsMotor);
      const newRecord = {
        ...formData,
        id: "patient-" + Date.now(),
        createdAt: new Date().toISOString(),
        gcsScore: gcsCalc.score,
      };

      const updated = [newRecord, ...patients];
      saveToStorage(updated);
      setSuccessMsg("Patient record saved successfully!");
      setFormData(initialFormState);
      
      // Auto switch to database after a brief delay
      setTimeout(() => {
        setSuccessMsg("");
        setActiveTab("database");
        setSelectedPatient(newRecord);
      }, 1500);
    } else {
      // Scroll to the first error
      const firstErrorKey = Object.keys(newErrors)[0];
      const element = document.getElementsByName(firstErrorKey)[0];
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.focus();
      }
    }
  };

  // Delete Patient Record
  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this patient log?")) {
      const updated = patients.filter((p) => p.id !== id);
      saveToStorage(updated);
      if (selectedPatient && selectedPatient.id === id) {
        setSelectedPatient(null);
      }
    }
  };

  // Filtering & Searching Patients
  const filteredPatients = patients.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.uhidNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.ipdNo.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation =
      filterLocation === "All" || p.patientLocation === filterLocation;

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="dashboard-content">
      {/* Dynamic Notifications */}
      {successMsg && (
        <div className="success-banner">
          <FaCheckCircle /> {successMsg}
        </div>
      )}

      {activeTab === "form" ? (
        <div className="form-container">
          <div className="form-header">
            <h1>Patient Neurological & Clinical Record Form</h1>
            <p>Complete all segments to log patient clinical examination findings.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {/* 🏥 Hospital Information Section */}
            <div className="section" id="hospital-info">
              <h2>Hospital & Clinical Unit</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Country</label>
                  <input
                    type="text"
                    name="country"
                    placeholder="e.g. India"
                    value={formData.country}
                    onChange={handleTextChange}
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="e.g. Maharashtra"
                    value={formData.state}
                    onChange={handleTextChange}
                  />
                </div>
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="e.g. Mumbai"
                    value={formData.city}
                    onChange={handleTextChange}
                  />
                </div>
                <div className="form-group">
                  <label>Hospital Name *</label>
                  <input
                    type="text"
                    name="hospital"
                    placeholder="e.g. KEM Hospital"
                    className={errors.hospital ? "input-error" : ""}
                    value={formData.hospital}
                    onChange={handleTextChange}
                  />
                  {errors.hospital && <span className="error-text">{errors.hospital}</span>}
                </div>
                <div className="form-group">
                  <label>Clinical Specialty</label>
                  <input
                    type="text"
                    name="specialty"
                    placeholder="e.g. Neurosurgery / Neurology"
                    value={formData.specialty}
                    onChange={handleTextChange}
                  />
                </div>
                <div className="form-group">
                  <label>Patient Ward/Location *</label>
                  <select
                    name="patientLocation"
                    value={formData.patientLocation}
                    onChange={handleTextChange}
                  >
                    <option value="ICU">ICU (Intensive Care Unit)</option>
                    <option value="HDU">HDU (High Dependency Unit)</option>
                    <option value="Ward">General Ward</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Bed Number *</label>
                  <input
                    type="text"
                    name="bedNo"
                    placeholder="e.g. Bed-10B"
                    className={errors.bedNo ? "input-error" : ""}
                    value={formData.bedNo}
                    onChange={handleTextChange}
                  />
                  {errors.bedNo && <span className="error-text">{errors.bedNo}</span>}
                </div>
              </div>
            </div>

            {/* 👤 Demography Section */}
            <div className="section" id="demography">
              <h2>Patient Demographics</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Patient Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. John Doe"
                    className={errors.name ? "input-error" : ""}
                    value={formData.name}
                    onChange={handleTextChange}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label>Age (Years) *</label>
                  <input
                    type="number"
                    name="age"
                    placeholder="e.g. 45"
                    className={errors.age ? "input-error" : ""}
                    value={formData.age}
                    onChange={handleTextChange}
                  />
                  {errors.age && <span className="error-text">{errors.age}</span>}
                </div>
                <div className="form-group">
                  <label>Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleTextChange}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>UHID Number *</label>
                  <input
                    type="text"
                    name="uhidNo"
                    placeholder="Unique Health ID"
                    className={errors.uhidNo ? "input-error" : ""}
                    value={formData.uhidNo}
                    onChange={handleTextChange}
                  />
                  {errors.uhidNo && <span className="error-text">{errors.uhidNo}</span>}
                </div>
                <div className="form-group">
                  <label>IPD Number *</label>
                  <input
                    type="text"
                    name="ipdNo"
                    placeholder="In-Patient Dept No"
                    className={errors.ipdNo ? "input-error" : ""}
                    value={formData.ipdNo}
                    onChange={handleTextChange}
                  />
                  {errors.ipdNo && <span className="error-text">{errors.ipdNo}</span>}
                </div>
                <div className="form-group">
                  <label>Contact Number *</label>
                  <input
                    type="text"
                    name="contactNo"
                    placeholder="Phone number"
                    className={errors.contactNo ? "input-error" : ""}
                    value={formData.contactNo}
                    onChange={handleTextChange}
                  />
                  {errors.contactNo && <span className="error-text">{errors.contactNo}</span>}
                </div>
              </div>
              <div className="form-group" style={{ marginTop: "20px" }}>
                <label>Residential Address</label>
                <input
                  type="text"
                  name="address"
                  placeholder="Street, City, Pin Code"
                  value={formData.address}
                  onChange={handleTextChange}
                />
              </div>
            </div>

            {/* 🩺 History & Comorbidities Section */}
            <div className="section" id="history">
              <h2>Medical History & Comorbidities</h2>
              <div className="form-group">
                <label>Does the patient have comorbidities?</label>
                <div className="radio-group-horizontal">
                  <label className={`radio-label ${formData.comorbidities === "Yes" ? "checked" : ""}`}>
                    <input
                      type="radio"
                      name="comorbidities"
                      value="Yes"
                      checked={formData.comorbidities === "Yes"}
                      onChange={handleTextChange}
                    />
                    Yes
                  </label>
                  <label className={`radio-label ${formData.comorbidities === "No" ? "checked" : ""}`}>
                    <input
                      type="radio"
                      name="comorbidities"
                      value="No"
                      checked={formData.comorbidities === "No"}
                      onChange={handleTextChange}
                    />
                    No
                  </label>
                </div>
              </div>

              {formData.comorbidities === "Yes" && (
                <div className="comorbidities-selection animate-slide">
                  <p className="sub-label">Select all applicable comorbidities:</p>
                  <div className="checkbox-grid">
                    <label className={`checkbox-card ${formData.comorbiditiesList.HTN ? "checked" : ""}`}>
                      <input
                        type="checkbox"
                        checked={formData.comorbiditiesList.HTN}
                        onChange={() => handleComorbidityCheck("HTN")}
                      />
                      <span>HTN (Hypertension)</span>
                    </label>
                    <label className={`checkbox-card ${formData.comorbiditiesList.DM ? "checked" : ""}`}>
                      <input
                        type="checkbox"
                        checked={formData.comorbiditiesList.DM}
                        onChange={() => handleComorbidityCheck("DM")}
                      />
                      <span>DM (Diabetes Mellitus)</span>
                    </label>
                    <label className={`checkbox-card ${formData.comorbiditiesList.CAD ? "checked" : ""}`}>
                      <input
                        type="checkbox"
                        checked={formData.comorbiditiesList.CAD}
                        onChange={() => handleComorbidityCheck("CAD")}
                      />
                      <span>CAD (Coronary Artery Disease)</span>
                    </label>
                    <label className={`checkbox-card ${formData.comorbiditiesList.BA ? "checked" : ""}`}>
                      <input
                        type="checkbox"
                        checked={formData.comorbiditiesList.BA}
                        onChange={() => handleComorbidityCheck("BA")}
                      />
                      <span>BA (Bronchial Asthma)</span>
                    </label>
                    <label className={`checkbox-card ${formData.comorbiditiesList.ThyroidDisorder ? "checked" : ""}`}>
                      <input
                        type="checkbox"
                        checked={formData.comorbiditiesList.ThyroidDisorder}
                        onChange={() => handleComorbidityCheck("ThyroidDisorder")}
                      />
                      <span>Thyroid Disorder</span>
                    </label>
                    <label className={`checkbox-card ${formData.comorbiditiesList.Other ? "checked" : ""}`}>
                      <input
                        type="checkbox"
                        checked={formData.comorbiditiesList.Other}
                        onChange={() => handleComorbidityCheck("Other")}
                      />
                      <span>Other Comorbidity</span>
                    </label>
                  </div>

                  {formData.comorbiditiesList.Other && (
                    <div className="form-group other-spec animate-fade" style={{ marginTop: "15px" }}>
                      <label>Specify Other Comorbidities</label>
                      <input
                        type="text"
                        name="comorbiditiesOtherSpecify"
                        placeholder="e.g. CKD, COPD, Hypothyroidism"
                        value={formData.comorbiditiesOtherSpecify}
                        onChange={handleTextChange}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 🧠 Examination Section */}
            <div className="section" id="examination">
              <h2>Neurological & Physical Examination</h2>

              {/* Consciousness */}
              <div className="form-group select-card-group">
                <label>Level of Consciousness</label>
                <div className="radio-group-horizontal">
                  <label className={`radio-label ${formData.conscious === "Yes" ? "checked" : ""}`}>
                    <input
                      type="radio"
                      name="conscious"
                      value="Yes"
                      checked={formData.conscious === "Yes"}
                      onChange={handleTextChange}
                    />
                    Conscious
                  </label>
                  <label className={`radio-label ${formData.conscious === "No" ? "checked" : ""}`}>
                    <input
                      type="radio"
                      name="conscious"
                      value="No"
                      checked={formData.conscious === "No"}
                      onChange={handleTextChange}
                    />
                    Unconscious
                  </label>
                </div>
              </div>

              {/* Glasgow Coma Scale (GCS) Calculator */}
              <div className="gcs-calculator-card">
                <div className="gcs-header">
                  <h3>Glasgow Coma Scale (GCS) Calculator</h3>
                  <div className={`gcs-badge ${gcs.colorClass}`}>
                    <span className="gcs-number">{gcs.score} / 15</span>
                    <span className="gcs-lbl">{gcs.severity}</span>
                  </div>
                </div>

                <div className="form-grid" style={{ marginTop: "15px" }}>
                  <div className="form-group">
                    <label>Eye Opening Response (E)</label>
                    <select
                      name="gcsEye"
                      value={formData.gcsEye}
                      onChange={handleTextChange}
                    >
                      <option value="E4">E4 - Spontaneous</option>
                      <option value="E3">E3 - To speech / command</option>
                      <option value="E2">E2 - To painful stimulus</option>
                      <option value="E1">E1 - No response</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Verbal Response (V)</label>
                    <select
                      name="gcsVerbal"
                      value={formData.gcsVerbal}
                      onChange={handleTextChange}
                    >
                      <option value="V5">V5 - Oriented & converses</option>
                      <option value="V4">V4 - Confused conversation</option>
                      <option value="V3">V3 - Inappropriate words</option>
                      <option value="V2">V2 - Incomprehensible sounds</option>
                      <option value="V1">V1 - No verbal response</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Motor Response (M)</label>
                    <select
                      name="gcsMotor"
                      value={formData.gcsMotor}
                      onChange={handleTextChange}
                    >
                      <option value="M6">M6 - Obeys verbal commands</option>
                      <option value="M5">M5 - Localizes painful stimulus</option>
                      <option value="M4">M4 - Flexion withdrawal from pain</option>
                      <option value="M3">M3 - Abnormal flexion (decorticate)</option>
                      <option value="M2">M2 - Abnormal extension (decerebrate)</option>
                      <option value="M1">M1 - Flaccid (no response)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Pupils Assessment */}
              <div className="sub-section-card">
                <h4>Pupils Assessment</h4>
                <div className="pupil-grid">
                  {/* Left Pupil */}
                  <div className="pupil-card-col">
                    <h5>Left Eye</h5>
                    <div className="form-group">
                      <label>Pupil Size</label>
                      <select
                        name="pupilLeftSize"
                        value={formData.pupilLeftSize}
                        onChange={handleTextChange}
                      >
                        <option value="Constricted">Constricted (Pinpoint)</option>
                        <option value="Normal">Normal (3-4mm)</option>
                        <option value="Middilated">Middilated (Mid-dilated)</option>
                        <option value="Dilated">Dilated (&gt;5mm)</option>
                      </select>
                      <div className={`pupil-visual size-${formData.pupilLeftSize.toLowerCase()}`}></div>
                    </div>
                    <div className="form-group">
                      <label>Reaction to Light</label>
                      <div className="radio-group-horizontal-small">
                        <label className={`radio-label-small ${formData.pupilLeftLightReaction === "Yes" ? "checked" : ""}`}>
                          <input
                            type="radio"
                            name="pupilLeftLightReaction"
                            value="Yes"
                            checked={formData.pupilLeftLightReaction === "Yes"}
                            onChange={handleTextChange}
                          />
                          Yes
                        </label>
                        <label className={`radio-label-small ${formData.pupilLeftLightReaction === "No" ? "checked" : ""}`}>
                          <input
                            type="radio"
                            name="pupilLeftLightReaction"
                            value="No"
                            checked={formData.pupilLeftLightReaction === "No"}
                            onChange={handleTextChange}
                          />
                          No
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Right Pupil */}
                  <div className="pupil-card-col">
                    <h5>Right Eye</h5>
                    <div className="form-group">
                      <label>Pupil Size</label>
                      <select
                        name="pupilRightSize"
                        value={formData.pupilRightSize}
                        onChange={handleTextChange}
                      >
                        <option value="Constricted">Constricted (Pinpoint)</option>
                        <option value="Normal">Normal (3-4mm)</option>
                        <option value="Middilated">Middilated (Mid-dilated)</option>
                        <option value="Dilated">Dilated (&gt;5mm)</option>
                      </select>
                      <div className={`pupil-visual size-${formData.pupilRightSize.toLowerCase()}`}></div>
                    </div>
                    <div className="form-group">
                      <label>Reaction to Light</label>
                      <div className="radio-group-horizontal-small">
                        <label className={`radio-label-small ${formData.pupilRightLightReaction === "Yes" ? "checked" : ""}`}>
                          <input
                            type="radio"
                            name="pupilRightLightReaction"
                            value="Yes"
                            checked={formData.pupilRightLightReaction === "Yes"}
                            onChange={handleTextChange}
                          />
                          Yes
                        </label>
                        <label className={`radio-label-small ${formData.pupilRightLightReaction === "No" ? "checked" : ""}`}>
                          <input
                            type="radio"
                            name="pupilRightLightReaction"
                            value="No"
                            checked={formData.pupilRightLightReaction === "No"}
                            onChange={handleTextChange}
                          />
                          No
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Limb Movements & Motor Deficit */}
              <div className="sub-section-card">
                <h4>Limbs & Motor Deficit Assessment</h4>
                <div className="form-group">
                  <label>Moving All 4 Limbs spontaneously/to command?</label>
                  <div className="radio-group-horizontal">
                    <label className={`radio-label ${formData.movingAllLimbs === "Yes" ? "checked" : ""}`}>
                      <input
                        type="radio"
                        name="movingAllLimbs"
                        value="Yes"
                        checked={formData.movingAllLimbs === "Yes"}
                        onChange={handleTextChange}
                      />
                      Yes (No gross motor deficit)
                    </label>
                    <label className={`radio-label ${formData.movingAllLimbs === "No" ? "checked" : ""}`}>
                      <input
                        type="radio"
                        name="movingAllLimbs"
                        value="No"
                        checked={formData.movingAllLimbs === "No"}
                        onChange={handleTextChange}
                      />
                      No (Motor deficit present)
                    </label>
                  </div>
                </div>

                {formData.movingAllLimbs === "No" && (
                  <div className="deficit-spec-card animate-slide">
                    <div className="alert-strip">
                      <FaExclamationTriangle /> Select deficit details carefully.
                    </div>
                    <div className="form-grid" style={{ marginTop: "10px" }}>
                      <div className="form-group">
                        <label>Side Affected</label>
                        <select
                          name="limbSide"
                          value={formData.limbSide}
                          onChange={handleTextChange}
                        >
                          <option value="Left">Left Side Only</option>
                          <option value="Right">Right Side Only</option>
                          <option value="Bilateral">Bilateral (Both Sides)</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Neurological Condition</label>
                        <select
                          name="limbCondition"
                          value={formData.limbCondition}
                          onChange={handleTextChange}
                        >
                          <option value="Hemiplagia">Hemiplagia (Complete unilateral paralysis)</option>
                          <option value="Hemiparesis">Hemiparesis (Partial unilateral weakness)</option>
                          <option value="Paraplegia">Paraplegia (Symmetrical lower limb paralysis)</option>
                          <option value="Paraparesis">Paraparesis (Symmetrical lower limb weakness)</option>
                          <option value="Monoplagia">Monoplagia (Single limb paralysis)</option>
                          <option value="Monoparesis">Monoparesis (Single limb weakness)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Limbs Power Grid */}
              <div className="sub-section-card">
                <h4>Motor Power Grid (MRC Scale)</h4>
                <div className="mrc-scale-info">
                  <FaInfoCircle /> <strong>Scale Reference:</strong> 0 = No contraction; 1 = Flicker; 2 = Gravity eliminated; 3 = Against gravity; 4 = Against resistance (weak); 4+ = Against resistance (strong); 5 = Normal.
                </div>
                <div className="power-table-grid">
                  <div className="power-cell header">Limb</div>
                  <div className="power-cell header">Left Side</div>
                  <div className="power-cell header">Right Side</div>

                  <div className="power-cell cell-lbl">Upper Limb</div>
                  <div className="power-cell">
                    <select
                      name="powerLeftUpper"
                      value={formData.powerLeftUpper}
                      onChange={handleTextChange}
                    >
                      <option value="0/5">0/5 - No muscle activation</option>
                      <option value="1/5">1/5 - Trace muscle flicker</option>
                      <option value="2/5">2/5 - Movement with gravity cut</option>
                      <option value="3/5">3/5 - Active motion vs gravity</option>
                      <option value="4/5">4/5 - Active motion vs gravity & resistance (mod)</option>
                      <option value="4+/5">4+/5 - Active motion vs gravity & resistance (strong)</option>
                      <option value="5/5">5/5 - Full power / Normal</option>
                    </select>
                  </div>
                  <div className="power-cell">
                    <select
                      name="powerRightUpper"
                      value={formData.powerRightUpper}
                      onChange={handleTextChange}
                    >
                      <option value="0/5">0/5 - No muscle activation</option>
                      <option value="1/5">1/5 - Trace muscle flicker</option>
                      <option value="2/5">2/5 - Movement with gravity cut</option>
                      <option value="3/5">3/5 - Active motion vs gravity</option>
                      <option value="4/5">4/5 - Active motion vs gravity & resistance (mod)</option>
                      <option value="4+/5">4+/5 - Active motion vs gravity & resistance (strong)</option>
                      <option value="5/5">5/5 - Full power / Normal</option>
                    </select>
                  </div>

                  <div className="power-cell cell-lbl">Lower Limb</div>
                  <div className="power-cell">
                    <select
                      name="powerLeftLower"
                      value={formData.powerLeftLower}
                      onChange={handleTextChange}
                    >
                      <option value="0/5">0/5 - No muscle activation</option>
                      <option value="1/5">1/5 - Trace muscle flicker</option>
                      <option value="2/5">2/5 - Movement with gravity cut</option>
                      <option value="3/5">3/5 - Active motion vs gravity</option>
                      <option value="4/5">4/5 - Active motion vs gravity & resistance (mod)</option>
                      <option value="4+/5">4+/5 - Active motion vs gravity & resistance (strong)</option>
                      <option value="5/5">5/5 - Full power / Normal</option>
                    </select>
                  </div>
                  <div className="power-cell">
                    <select
                      name="powerRightLower"
                      value={formData.powerRightLower}
                      onChange={handleTextChange}
                    >
                      <option value="0/5">0/5 - No muscle activation</option>
                      <option value="1/5">1/5 - Trace muscle flicker</option>
                      <option value="2/5">2/5 - Movement with gravity cut</option>
                      <option value="3/5">3/5 - Active motion vs gravity</option>
                      <option value="4/5">4/5 - Active motion vs gravity & resistance (mod)</option>
                      <option value="4+/5">4+/5 - Active motion vs gravity & resistance (strong)</option>
                      <option value="5/5">5/5 - Full power / Normal</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Deep Tendon Reflexes (DTRs) */}
              <div className="sub-section-card">
                <h4>Deep Tendon Reflexes (DTRs)</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Biceps Reflex</label>
                    <select
                      name="dtrBiceps"
                      value={formData.dtrBiceps}
                      onChange={handleTextChange}
                    >
                      <option value="-">- (Absent)</option>
                      <option value="+">+ (Hypoactive)</option>
                      <option value="++">++ (Normal)</option>
                      <option value="+++">+++ (Hyperactive / Brisk)</option>
                      <option value="++++">++++ (Clonus / Severely hyperactive)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Triceps Reflex</label>
                    <select
                      name="dtrTriceps"
                      value={formData.dtrTriceps}
                      onChange={handleTextChange}
                    >
                      <option value="-">- (Absent)</option>
                      <option value="+">+ (Hypoactive)</option>
                      <option value="++">++ (Normal)</option>
                      <option value="+++">+++ (Hyperactive / Brisk)</option>
                      <option value="++++">++++ (Clonus / Severely hyperactive)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Supinator Reflex</label>
                    <select
                      name="dtrSupinator"
                      value={formData.dtrSupinator}
                      onChange={handleTextChange}
                    >
                      <option value="-">- (Absent)</option>
                      <option value="+">+ (Hypoactive)</option>
                      <option value="++">++ (Normal)</option>
                      <option value="+++">+++ (Hyperactive / Brisk)</option>
                      <option value="++++">++++ (Clonus / Severely hyperactive)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Knee Reflex (Patellar)</label>
                    <select
                      name="dtrKnee"
                      value={formData.dtrKnee}
                      onChange={handleTextChange}
                    >
                      <option value="-">- (Absent)</option>
                      <option value="+">+ (Hypoactive)</option>
                      <option value="++">++ (Normal)</option>
                      <option value="+++">+++ (Hyperactive / Brisk)</option>
                      <option value="++++">++++ (Clonus / Severely hyperactive)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Ankle Reflex (Achilles)</label>
                    <select
                      name="dtrAnkle"
                      value={formData.dtrAnkle}
                      onChange={handleTextChange}
                    >
                      <option value="-">- (Absent)</option>
                      <option value="+">+ (Hypoactive)</option>
                      <option value="++">++ (Normal)</option>
                      <option value="+++">+++ (Hyperactive / Brisk)</option>
                      <option value="++++">++++ (Clonus / Severely hyperactive)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Plantar Reflex */}
              <div className="sub-section-card">
                <h4>Plantar Reflexes</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Left Plantar</label>
                    <select
                      name="plantarLeft"
                      value={formData.plantarLeft}
                      onChange={handleTextChange}
                    >
                      <option value="Flexor">Flexor (Downward flexion / Normal)</option>
                      <option value="Extensor">Extensor (Babinski sign / Abnormal)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Right Plantar</label>
                    <select
                      name="plantarRight"
                      value={formData.plantarRight}
                      onChange={handleTextChange}
                    >
                      <option value="Flexor">Flexor (Downward flexion / Normal)</option>
                      <option value="Extensor">Extensor (Babinski sign / Abnormal)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Bar */}
            <div className="submit-section-bar">
              <button type="submit" className="submit-btn">
                <FaPlus /> Save Patient Record
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* ==================== DATABASE TAB ==================== */
        <div className="database-container">
          <div className="database-header">
            <h1>Patients Clinical Database</h1>
            <p>List and check active patients, filters, GCS tracking, and logs.</p>
          </div>

          {/* Filters Bar */}
          <div className="filters-bar">
            <div className="search-box">
              <FaSearch />
              <input
                type="text"
                placeholder="Search by patient name, UHID, or IPD..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="filter-dropdown">
              <FaFilter />
              <select
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
              >
                <option value="All">All Wards / Locations</option>
                <option value="ICU">ICU Only</option>
                <option value="HDU">HDU Only</option>
                <option value="Ward">General Ward Only</option>
              </select>
            </div>
          </div>

          <div className="database-layout">
            {/* Left Column: Patients List */}
            <div className="patients-list-pane">
              <h3>Patient Records ({filteredPatients.length})</h3>
              {filteredPatients.length === 0 ? (
                <div className="empty-state">
                  <p>No matching patient records found.</p>
                </div>
              ) : (
                <div className="records-scroller">
                  {filteredPatients.map((patient) => {
                    const patientGcs = getGcsDetails(patient.gcsEye, patient.gcsVerbal, patient.gcsMotor);
                    return (
                      <div
                        key={patient.id}
                        className={`patient-record-item ${selectedPatient && selectedPatient.id === patient.id ? "active" : ""}`}
                        onClick={() => setSelectedPatient(patient)}
                      >
                        <div className="record-top">
                          <span className="location-tag">{patient.patientLocation} - {patient.bedNo}</span>
                          <span className={`gcs-pill-small ${patientGcs.colorClass}`}>GCS {patientGcs.score}</span>
                        </div>
                        <h4 className="patient-record-name">{patient.name}</h4>
                        <div className="record-details-mini">
                          <span>{patient.gender}, {patient.age} yrs</span>
                          <span>UHID: {patient.uhidNo}</span>
                        </div>
                        <div className="record-bottom-actions">
                          <span className="log-time">{new Date(patient.createdAt).toLocaleString()}</span>
                          <button
                            className="delete-item-btn"
                            onClick={(e) => handleDelete(patient.id, e)}
                            title="Delete patient record"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Column: Selected Patient Details Chart */}
            <div className="patient-chart-pane">
              {selectedPatient ? (
                <div className="clinical-chart animate-fade">
                  <div className="chart-header">
                    <h2>{selectedPatient.name}</h2>
                    <span className="header-bed">{selectedPatient.patientLocation} (Bed {selectedPatient.bedNo})</span>
                  </div>

                  <div className="chart-body">
                    {/* Location & Demography Grid */}
                    <div className="chart-card-section">
                      <h4>Clinical & Demographic Registration</h4>
                      <div className="detail-row-grid">
                        <div className="detail-item"><span className="lbl">Age/Gender</span><span className="val">{selectedPatient.age} yrs / {selectedPatient.gender}</span></div>
                        <div className="detail-item"><span className="lbl">UHID</span><span className="val">{selectedPatient.uhidNo}</span></div>
                        <div className="detail-item"><span className="lbl">IPD</span><span className="val">{selectedPatient.ipdNo}</span></div>
                        <div className="detail-item"><span className="lbl">Contact</span><span className="val">{selectedPatient.contactNo}</span></div>
                        <div className="detail-item"><span className="lbl">Hospital</span><span className="val">{selectedPatient.hospital}</span></div>
                        <div className="detail-item"><span className="lbl">Specialty</span><span className="val">{selectedPatient.specialty || "-"}</span></div>
                        <div className="detail-item full-width"><span className="lbl">Address</span><span className="val">{selectedPatient.address || "-"}</span></div>
                        <div className="detail-item"><span className="lbl">Location</span><span className="val">{selectedPatient.country}, {selectedPatient.state}, {selectedPatient.city}</span></div>
                      </div>
                    </div>

                    {/* Medical History Section */}
                    <div className="chart-card-section">
                      <h4>Comorbidities & History</h4>
                      <div className="detail-comorbidities">
                        <span className="lbl">Comorbidities:</span> <span className="val highlight">{selectedPatient.comorbidities}</span>
                        {selectedPatient.comorbidities === "Yes" && (
                          <div className="comorbidities-tags-list">
                            {Object.entries(selectedPatient.comorbiditiesList)
                              .filter(([_, active]) => active)
                              .map(([cond]) => (
                                <span key={cond} className="comorbidity-tag">
                                  {cond === "ThyroidDisorder" ? "Thyroid Disorder" : cond}
                                </span>
                              ))}
                            {selectedPatient.comorbiditiesList.Other && selectedPatient.comorbiditiesOtherSpecify && (
                              <span className="comorbidity-tag other">Other: {selectedPatient.comorbiditiesOtherSpecify}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Neurological Examination Section */}
                    <div className="chart-card-section">
                      <h4>Neurological Status Chart</h4>
                      <div className="neuro-status-grid">
                        {/* Status Summary Card */}
                        <div className="neuro-card main-gcs">
                          <h5>Glasgow Coma Scale</h5>
                          {(() => {
                            const detail = getGcsDetails(selectedPatient.gcsEye, selectedPatient.gcsVerbal, selectedPatient.gcsMotor);
                            return (
                              <>
                                <div className={`gcs-badge-large ${detail.colorClass}`}>
                                  {detail.score}
                                </div>
                                <span className="gcs-class-lbl">{detail.severity}</span>
                                <div className="gcs-breakdown">
                                  <div><span>Eye (E)</span> <strong>{selectedPatient.gcsEye}</strong></div>
                                  <div><span>Verbal (V)</span> <strong>{selectedPatient.gcsVerbal}</strong></div>
                                  <div><span>Motor (M)</span> <strong>{selectedPatient.gcsMotor}</strong></div>
                                </div>
                              </>
                            );
                          })()}
                        </div>

                        {/* Pupils Card */}
                        <div className="neuro-card">
                          <h5>Pupils Reaction</h5>
                          <div className="pupil-detail-table">
                            <div className="pupil-row">
                              <span className="label">Pupil Left:</span>
                              <strong>{selectedPatient.pupilLeftSize}</strong>
                              <span className={`light-react-pill ${selectedPatient.pupilLeftLightReaction === "Yes" ? "reactive" : "non-reactive"}`}>
                                Light React: {selectedPatient.pupilLeftLightReaction}
                              </span>
                            </div>
                            <div className="pupil-row">
                              <span className="label">Pupil Right:</span>
                              <strong>{selectedPatient.pupilRightSize}</strong>
                              <span className={`light-react-pill ${selectedPatient.pupilRightLightReaction === "Yes" ? "reactive" : "non-reactive"}`}>
                                Light React: {selectedPatient.pupilRightLightReaction}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Motor Deficit */}
                        <div className="neuro-card">
                          <h5>Motor Deficits</h5>
                          <div className="defect-detail-box">
                            <div>
                              <span>Moving all 4 limbs:</span> <strong>{selectedPatient.movingAllLimbs}</strong>
                            </div>
                            {selectedPatient.movingAllLimbs === "No" && (
                              <div className="defect-highlight-block">
                                <p><strong>{selectedPatient.limbCondition}</strong> detected on <strong>{selectedPatient.limbSide}</strong> side.</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Power Grid */}
                      <h5 style={{ margin: "20px 0 10px 0", fontSize: "14px", fontWeight: "600", color: "#4a5568" }}>Limb Power (MRC Scale)</h5>
                      <div className="mrc-grid-readonly">
                        <div className="mrc-cell header">Limb</div>
                        <div className="mrc-cell header">Left Side</div>
                        <div className="mrc-cell header">Right Side</div>

                        <div className="mrc-cell lbl">Upper Limb</div>
                        <div className="mrc-cell val"><strong>{selectedPatient.powerLeftUpper}</strong></div>
                        <div className="mrc-cell val"><strong>{selectedPatient.powerRightUpper}</strong></div>

                        <div className="mrc-cell lbl">Lower Limb</div>
                        <div className="mrc-cell val"><strong>{selectedPatient.powerLeftLower}</strong></div>
                        <div className="mrc-cell val"><strong>{selectedPatient.powerRightLower}</strong></div>
                      </div>

                      {/* DTRs and Plantars */}
                      <div className="dtr-plantar-row-grid">
                        <div className="ref-block">
                          <h5>Deep Tendon Reflexes (DTRs)</h5>
                          <div className="dtr-readonly-grid">
                            <div><span>Biceps:</span> <strong>{selectedPatient.dtrBiceps}</strong></div>
                            <div><span>Triceps:</span> <strong>{selectedPatient.dtrTriceps}</strong></div>
                            <div><span>Supinator:</span> <strong>{selectedPatient.dtrSupinator}</strong></div>
                            <div><span>Knee:</span> <strong>{selectedPatient.dtrKnee}</strong></div>
                            <div><span>Ankle:</span> <strong>{selectedPatient.dtrAnkle}</strong></div>
                          </div>
                        </div>

                        <div className="ref-block">
                          <h5>Plantars</h5>
                          <div className="plantar-readonly-box">
                            <div>Left Side: <strong>{selectedPatient.plantarLeft}</strong></div>
                            <div>Right Side: <strong>{selectedPatient.plantarRight}</strong></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="select-prompt-pane">
                  <FaEye />
                  <p>Select a patient from the records list to view their detailed clinical chart and neurological examination history.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;