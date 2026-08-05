# EMT Patient Monitoring Dashboard

A clean, minimal, and responsive clinical React frontend dashboard designed for emergency medical technicians (EMTs) and clinical staff to log, track, and monitor patient demographics, medical history, and detailed neurological examinations.

---

## 🚀 Features

### 1. Hospital Unit & Location Information
* Logs clinical context including **Country, State, City, Hospital Name, and Specialty**.
* Dedicated selection for patient ward placement: **ICU (Intensive Care Unit), HDU (High Dependency Unit), and General Ward** alongside the designated **Bed Number**.

### 2. Patient Demographics
* Fields for **Full Name, Age, Gender, Contact Number, and Address**.
* Clinical identifier tracking with **UHID (Unique Health ID) and IPD (In-Patient Department) Numbers**.

### 3. Medical History & Comorbidities
* Toggles to log patient comorbidities.
* Quick selection cards for common clinical conditions: **HTN (Hypertension), DM (Diabetes Mellitus), CAD (Coronary Artery Disease), BA (Bronchial Asthma), and Thyroid Disorders**, with a custom text override option for other pre-existing conditions.

### 4. Glasgow Coma Scale (GCS) Calculator
* Select-menus for **Eye Opening (E1-4), Verbal Response (V1-5), and Motor Response (M1-6)**.
* **Auto-calculates total GCS score** (from 3 to 15) instantly on selection.
* Color-coded clinical warnings classify head injury severity in real-time:
  * 🔴 **Severe Brain Injury / Comatose (GCS 3–8)**
  * 🟠 **Moderate Brain Injury (GCS 9–12)**
  * 🟢 **Mild Brain Injury / Normal (GCS 13–15)**

### 5. Detailed Neurological Examinations
* **Level of Consciousness**: Toggle for Conscious vs. Unconscious.
* **Pupil Assessments**: Symmetrical or asymmetrical pupil sizing visualizers (**Constricted, Normal, Middilated, Dilated**) and reaction to light (Yes/No) checked separately for Left and Right eyes.
* **Motor Deficit Analysis**: Toggling "No" on limb movement reveals conditional selectors to document the affected side (Left, Right, Bilateral) and neurological conditions: **Hemiplagia, Hemiparesis, Paraplegia, Paraparesis, Monoplagia, or Monoparesis**.
* **Motor Power Grid**: Detailed muscle strength dropdowns mapped to the **Medical Research Council (MRC) Scale** (from `0/5` to `5/5`) across Left/Right Upper and Lower extremities.
* **Deep Tendon Reflexes (DTRs)**: Grading selectors (`-`, `+`, `++`, `+++`, `++++`) for **Biceps, Triceps, Supinator, Knee (Patellar), and Ankle (Achilles)** reflexes.
* **Plantar Response**: Left and Right plantar flexion checks with choices for **Flexor** (normal) and **Extensor** (abnormal Babinski sign).

### 6. Patients Database View
* Searchable and filterable listing of clinical records saved locally.
* Real-time query matching by Name, UHID, or IPD number.
* Filter tags to isolate ICU, HDU, or General Ward records.
* Interactive **Clinical Chart** view displaying the complete diagnostic history of the selected patient.

---

## 📂 Folder Structure

```text
emt_dashboard/
├── build/                 # Production compiled assets
├── public/                # Static assets and entry HTML
│   ├── favicon.ico
│   └── index.html
├── src/
│   ├── assets/            # Project media assets
│   │   └── logo.jpg       # EMT Logo Image
│   ├── components/        # Reusable global layout elements
│   │   ├── Navbar.jsx     # Header navigation panel (responsive offset)
│   │   ├── Navbar.css
│   │   ├── Sidebar.jsx    # Menu navigation with dynamic anchors
│   │   └── Sidebar.css
│   ├── pages/             # Core page view components
│   │   ├── Dashboard.jsx  # Main view (Patient form, list, and details)
│   │   ├── Dashboard.css
│   │   ├── Login.jsx      # Admin login template
│   │   ├── Login.css
│   │   ├── Profile.jsx    # User settings
│   │   ├── Profile.css
│   │   ├── Settings.jsx
│   │   └── Settings.css
│   ├── App.js             # Navigation routes and layout wrappers
│   ├── App.css
│   ├── index.js           # Virtual DOM entrypoint
│   └── index.css          # Core design tokens
├── package.json
└── README.md
```

---

## 💻 Tech Stack
* **Core**: React (v19)
* **Styling**: Modern Vanilla CSS (Light theme, minimal layouts, responsive flexgrids)
* **Icons**: React Icons (Fa library)
* **Routing**: React Router Dom (v7)

---

## 🛠️ How to Run Locally

### 1. Prerequisites
Ensure you have [Node.js (v20+)](https://nodejs.org/) and NPM installed on your machine.

### 2. Installation
Clone the repository and install all dependencies:
```bash
# Navigate to the project folder
cd emt_dashboard

# Install required packages
npm install
```

### 3. Run Development Server
Start the local server at `http://localhost:3000`:
```bash
npm start
```

### 4. Create Production Build
Build the optimized application bundle inside the `build/` directory:
```bash
npm run build
```
You can serve the built production directory using:
```bash
npm install -g serve
serve -s build
```
