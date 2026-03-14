# 🩺 Health Risk Prediction System

A full-stack web application that predicts **diabetes risk** using Machine Learning. Users enter their health metrics through a React UI, the Node.js backend calls a Python ML model, and the result (with probability) is displayed instantly and stored in MongoDB.

---

## 📸 Screenshots

![patientform](<Screenshot 2026-03-14 145328.png>)
![history table](<Screenshot 2026-03-14 145350.png>)
![prediction form](<Screenshot 2026-03-14 145442.png>)

```

```

---

## 🚀 Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Frontend     | React 18, CSS Modules, Axios        |
| Backend      | Node.js, Express 4, Mongoose        |
| Database     | MongoDB (local or Atlas)            |
| ML Model     | Python 3, Scikit-learn, Pandas, NumPy |
| ML Algorithm | Logistic Regression                 |
| Dataset      | Pima Indians Diabetes Dataset       |

---

## 🏗 System Architecture

```
┌─────────────────┐        POST /api/predict        ┌──────────────────────┐
│                 │ ─────────────────────────────►  │                      │
│  React Frontend │                                 │  Express.js Backend  │
│  (port 3000)    │ ◄─────────────────────────────  │  (port 5000)         │
│                 │      JSON prediction result      │                      │
└─────────────────┘                                 └──────────┬───────────┘
                                                               │
                                          child_process.spawn  │
                                                               ▼
                                                  ┌───────────────────────┐
                                                  │   predict.py          │
                                                  │   (Python / sklearn)  │
                                                  │   loads model.pkl     │
                                                  └───────────────────────┘
                                                               │
                                                    save record│
                                                               ▼
                                                  ┌───────────────────────┐
                                                  │      MongoDB          │
                                                  │  predictions collection│
                                                  └───────────────────────┘
```

---

## 📁 Project Structure

```
health-risk-prediction-system/
│
├── frontend/                        # React application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── PredictionForm.jsx   # 8-field health input form
│   │   │   ├── PredictionForm.module.css
│   │   │   ├── ResultCard.jsx       # Risk verdict + probability bar
│   │   │   ├── ResultCard.module.css
│   │   │   ├── HistoryTable.jsx     # Recent predictions dashboard
│   │   │   └── HistoryTable.module.css
│   │   ├── utils/
│   │   │   └── api.js               # Axios instance
│   │   ├── App.jsx                  # Root component / layout
│   │   ├── App.module.css
│   │   ├── index.js
│   │   └── index.css                # Global design tokens
│   └── package.json
│
├── backend/                         # Node.js Express API
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── controllers/
│   │   └── predictionController.js  # Business logic + Python spawn
│   ├── models/
│   │   └── Prediction.js            # Mongoose schema
│   ├── routes/
│   │   └── predictionRoutes.js      # Route → controller mapping
│   ├── server.js                    # Express entry point
│   ├── .env                         # Environment variables (not committed)
│   └── package.json
│
├── ml-model/                        # Python ML scripts
│   ├── train_model.py               # Train + save model.pkl / scaler.pkl
│   ├── predict.py                   # Load model, run inference, print JSON
│   ├── model.pkl                    # Trained Logistic Regression (generated)
│   ├── scaler.pkl                   # StandardScaler (generated)
│   └── requirements.txt
│
├── dataset/
│   └── diabetes.csv                 # Pima Indians Diabetes Dataset
│
├── database/
│   └── schema.md                    # MongoDB schema reference
│
├── .gitignore
└── README.md
```

---

## 🧠 Dataset

**Pima Indians Diabetes Dataset**

Originally from the National Institute of Diabetes and Digestive and Kidney Diseases. It contains 768 samples of female patients of Pima Indian heritage aged ≥ 21.

| Feature                   | Description                                  |
|---------------------------|----------------------------------------------|
| `Pregnancies`             | Number of times pregnant                     |
| `Glucose`                 | Plasma glucose concentration (mg/dL)         |
| `BloodPressure`           | Diastolic blood pressure (mm Hg)             |
| `SkinThickness`           | Triceps skin fold thickness (mm)             |
| `Insulin`                 | 2-Hour serum insulin (mu U/ml)               |
| `BMI`                     | Body mass index (kg/m²)                      |
| `DiabetesPedigreeFunction`| Family history likelihood score              |
| `Age`                     | Age in years                                 |
| `Outcome`                 | **Target** – 0 = No Diabetes, 1 = Diabetes   |

---

## ⚙️ Setup Instructions

### Prerequisites

| Tool    | Minimum version | Check with              |
|---------|-----------------|-------------------------|
| Node.js | 18+             | `node --version`        |
| Python  | 3.9+            | `python3 --version`     |
| MongoDB | 6+              | local install or Atlas  |
| npm     | 9+              | `npm --version`         |

---

### Step 1 — Clone the repository

```bash
git clone https://github.com/<your-username>/health-risk-prediction-system.git
cd health-risk-prediction-system
```

---

### Step 2 — Train the ML model

```bash
cd ml-model
pip install -r requirements.txt    # install pandas, scikit-learn, numpy
python train_model.py              # trains model and saves model.pkl + scaler.pkl
cd ..
```

Expected output:
```
[INFO] Loaded 768 rows from ...dataset/diabetes.csv
  [CLEAN] Glucose: replaced N zeros with median=...
  ...
  Model Accuracy : ~77.00%
[SAVED] model  → ml-model/model.pkl
[SAVED] scaler → ml-model/scaler.pkl
```

Test the prediction script manually:
```bash
python ml-model/predict.py 6 148 72 35 0 33.6 0.627 50
# {"prediction": 1, "probability": 70.55, "risk_level": "High Risk"}
```

---

### Step 3 — Configure the backend

```bash
cd backend
```

Edit `.env` (already created with defaults):
```env
MONGO_URI=mongodb://localhost:27017/healthrisk
PORT=5000
# PYTHON_PATH=/usr/bin/python3     # uncomment if "python3" is not on PATH
```

> **MongoDB Atlas?** Replace `MONGO_URI` with your Atlas connection string.

Install dependencies and start:
```bash
npm install
npm run dev      # uses nodemon for auto-reload
# or: npm start
```

You should see:
```
[DB] MongoDB connected: localhost
[Server] Listening on http://localhost:5000
```

---

### Step 4 — Start the React frontend

Open a **new terminal**:
```bash
cd frontend
npm install
npm start
```

The app opens at **http://localhost:3000** automatically.

---

### Step 5 — Make a prediction

1. Open **http://localhost:3000**
2. Fill in the health form fields
3. Click **Predict Risk →**
4. View the result (Low / High Risk + probability bar)
5. Scroll to **Recent Predictions** to see the record saved in MongoDB

---

## 🔌 API Reference

### `POST /api/predict`

Run the ML model and store the result.

**Request body (JSON):**
```json
{
  "pregnancies": 6,
  "glucose": 148,
  "bloodPressure": 72,
  "skinThickness": 35,
  "insulin": 0,
  "bmi": 33.6,
  "diabetesPedigreeFunction": 0.627,
  "age": 50
}
```

**Success response `200`:**
```json
{
  "prediction": 1,
  "probability": 70.55,
  "riskLevel": "High Risk",
  "id": "665c1a2b3e4f5a6b7c8d9e0f"
}
```

**Error response `400` / `500`:**
```json
{ "error": "Missing required field: glucose" }
```

---

### `GET /api/history`

Returns the 20 most recent predictions (newest first).

**Response `200`:**
```json
[
  {
    "_id": "665c1a2b3e4f5a6b7c8d9e0f",
    "age": 50,
    "glucose": 148,
    "bmi": 33.6,
    "prediction": 1,
    "probability": 70.55,
    "riskLevel": "High Risk",
    "createdAt": "2024-06-02T12:00:00.000Z"
  }
]
```

---

### Example cURL call

```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "pregnancies": 2,
    "glucose": 99,
    "bloodPressure": 70,
    "skinThickness": 16,
    "insulin": 44,
    "bmi": 20.4,
    "diabetesPedigreeFunction": 0.288,
    "age": 22
  }'
```

---

## 🔬 ML Pipeline Explained

```
diabetes.csv
    │
    ▼
1. Load with Pandas
    │
    ▼
2. Replace zero values in medical columns with column median
   (Glucose, BloodPressure, SkinThickness, Insulin, BMI)
    │
    ▼
3. train_test_split (80% train / 20% test, stratified)
    │
    ▼
4. StandardScaler — zero mean, unit variance
    │
    ▼
5. LogisticRegression (lbfgs solver, max_iter=1000)
    │
    ▼
6. Evaluate: accuracy, classification report, confusion matrix
    │
    ▼
7. Persist: model.pkl + scaler.pkl (pickle)
```

At prediction time (`predict.py`):
- Load `model.pkl` + `scaler.pkl`
- Apply the **same scaler** to the input
- Call `model.predict()` and `model.predict_proba()`
- Print JSON to stdout → Node.js parses it

---

## 🗂 Key Component Guide

| File | Role |
|------|------|
| `ml-model/train_model.py` | One-time training script; generates `model.pkl` and `scaler.pkl` |
| `ml-model/predict.py` | Invoked per-request by Node; reads CLI args, outputs JSON |
| `backend/server.js` | Express app entry point; attaches middleware + routes |
| `backend/controllers/predictionController.js` | Spawns Python, parses output, saves to Mongo |
| `backend/models/Prediction.js` | Mongoose schema for the `predictions` collection |
| `frontend/src/components/PredictionForm.jsx` | 8-field form; POSTs to `/api/predict` |
| `frontend/src/components/ResultCard.jsx` | Animated risk result card with probability bar |
| `frontend/src/components/HistoryTable.jsx` | Dashboard of past predictions from MongoDB |

---

## 🌱 Future Improvements

- [ ] **More algorithms** — compare Random Forest, SVM, XGBoost
- [ ] **Feature importance chart** — show which inputs drive the prediction
- [ ] **BMI calculator** — compute BMI from height + weight inputs
- [ ] **User authentication** — per-user prediction history
- [ ] **Export to PDF** — downloadable health report
- [ ] **Model retraining endpoint** — upload new data and retrain via API
- [ ] **Docker Compose** — containerise all three services
- [ ] **CI/CD pipeline** — GitHub Actions for lint + test

---

## 📄 License

MIT — free to use for learning and portfolio purposes.

---

## 🙏 Acknowledgements

- [Pima Indians Diabetes Dataset](https://www.kaggle.com/datasets/uciml/pima-indians-diabetes-database) — UCI Machine Learning Repository
- [Scikit-learn](https://scikit-learn.org/) — ML library
- [Mongoose](https://mongoosejs.com/) — MongoDB ODM
