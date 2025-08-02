import React, { useState } from "react";
import "./PatientForm.css";

const PatientForm = () => {
  const [showComorbidities, setShowComorbidities] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.age) newErrors.age = "Age is required";
    if (!formData.gender) newErrors.gender = "Gender is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form submitted successfully!");
      console.log("Submitted Data:", formData);
    }
  };

  return (
    <div className="form-container">

      {/* 🏥 Hospital Information Section */}
      <div className="section" id="hospital-info">
        <h2>Hospital Information</h2>
        <form className="form-grid">
          <div className="form-group"><label>Country</label><input type="text" /></div>
          <div className="form-group"><label>State</label><input type="text" /></div>
          <div className="form-group"><label>City</label><input type="text" /></div>
          <div className="form-group"><label>Hospital</label><input type="text" /></div>
          <div className="form-group"><label>Specialty</label><input type="text" /></div>
          <div className="form-group"><label>Patient Location (ICU / HDU / Ward)</label><input type="text" /></div>
          <div className="form-group"><label>Bed Number</label><input type="text" /></div>
        </form>
      </div>

      {/* 👤 Demography Section */}
      <div className="section" id="demography">
        <h2>Demography</h2>
        <form className="form-grid">
          <div className="form-group">
            <label>Patient Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{ borderColor: errors.name ? "red" : "#ccc" }}
            />
            {errors.name && <small style={{ color: "red" }}>{errors.name}</small>}
          </div>

          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              style={{ borderColor: errors.age ? "red" : "#ccc" }}
            />
            {errors.age && <small style={{ color: "red" }}>{errors.age}</small>}
          </div>

          <div className="form-group">
            <label>Gender</label>
            <input
              type="text"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              style={{ borderColor: errors.gender ? "red" : "#ccc" }}
            />
            {errors.gender && <small style={{ color: "red" }}>{errors.gender}</small>}
          </div>

          <div className="form-group"><label>UHID Number</label><input type="text" /></div>
          <div className="form-group"><label>IPD Number</label><input type="text" /></div>
          <div className="form-group"><label>Address</label><input type="text" /></div>
          <div className="form-group"><label>Contact Number</label><input type="text" /></div>
        </form>
      </div>

      {/* 🩺 History Section */}
      <div className="section" id="history">
        <h2>History</h2>
        <div className="form-group">
          <label>Comorbidities</label>
          <div className="radio-group">
            <label>
              <input type="radio" name="comorbidities" onChange={() => setShowComorbidities(true)} /> Yes
            </label>
            <label>
              <input type="radio" name="comorbidities" onChange={() => setShowComorbidities(false)} /> No
            </label>
          </div>
        </div>

        {showComorbidities && (
          <div className="form-group checkbox-group">
            <label>Select Conditions:</label>
            <label><input type="checkbox" /> HTN</label>
            <label><input type="checkbox" /> DM</label>
            <label><input type="checkbox" /> CAD</label>
            <label><input type="checkbox" /> BA</label>
            <label><input type="checkbox" /> Thyroid Disorder</label>
            <label>
              <input type="checkbox" /> Other:
              <input type="text" placeholder="Specify" style={{ marginLeft: "10px" }} />
            </label>
          </div>
        )}
      </div>

      {/* 🧠 Examination Section */}
      <div className="section" id="examination">
        <h2>Examination</h2>

        <div className="form-group">
          <label>Conscious</label>
          <div className="radio-group">
            <label><input type="radio" name="conscious" /> Yes</label>
            <label><input type="radio" name="conscious" /> No</label>
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group"><label>GCS - Eye (E)</label><input type="text" /></div>
          <div className="form-group"><label>GCS - Verbal (V)</label><input type="text" /></div>
          <div className="form-group"><label>GCS - Motor (M)</label><input type="text" /></div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Pupil (Left) Size</label>
            <select><option>Constricted</option><option>Normal</option><option>Mid-dilated</option><option>Dilated</option></select>
          </div>
          <div className="form-group">
            <label>Pupil (Right) Size</label>
            <select><option>Constricted</option><option>Normal</option><option>Mid-dilated</option><option>Dilated</option></select>
          </div>
          <div className="form-group">
            <label>Reaction to Light</label>
            <div className="radio-group">
              <label><input type="radio" name="lightReaction" /> Yes</label>
              <label><input type="radio" name="lightReaction" /> No</label>
            </div>
          </div>
        </div>

        <div className="form-group">
          <label>Moving All 4 Limbs</label>
          <div className="radio-group">
            <label><input type="radio" name="limbMovement" /> Yes</label>
            <label><input type="radio" name="limbMovement" /> No</label>
          </div>
        </div>

        <div className="form-group">
          <label>If No, Specify Condition</label>
          <select>
            <option>Hemiplegia</option>
            <option>Hemiparesis</option>
            <option>Paraplegia</option>
            <option>Paraparesis</option>
            <option>Monoplegia</option>
            <option>Monoparesis</option>
          </select>
        </div>

        <div className="form-grid">
          <div className="form-group"><label>Power – Left Upper Limb</label><input type="text" /></div>
          <div className="form-group"><label>Power – Left Lower Limb</label><input type="text" /></div>
          <div className="form-group"><label>Power – Right Upper Limb</label><input type="text" /></div>
          <div className="form-group"><label>Power – Right Lower Limb</label><input type="text" /></div>
        </div>

        <div className="form-grid">
          <div className="form-group"><label>DTR - Biceps</label><input type="text" /></div>
          <div className="form-group"><label>DTR - Triceps</label><input type="text" /></div>
          <div className="form-group"><label>DTR - Supinator</label><input type="text" /></div>
          <div className="form-group"><label>DTR - Knee</label><input type="text" /></div>
          <div className="form-group"><label>DTR - Ankle</label><input type="text" /></div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Plantar (Left)</label>
            <select><option>Flexor</option><option>Extensor</option></select>
          </div>
          <div className="form-group">
            <label>Plantar (Right)</label>
            <select><option>Flexor</option><option>Extensor</option></select>
          </div>
        </div>
      </div>

      {/* ✅ Submit Button */}
      <div className="form-group" style={{ marginTop: "30px" }}>
        <button onClick={handleSubmit} className="submit-btn">Submit</button>
      </div>

    </div>
  );
};

export default PatientForm;