// database/schema.md
// Reference document – the actual Mongoose schema lives in backend/models/Prediction.js

# MongoDB Schema — Prediction Collection

Collection name: `predictions`

| Field                    | Type    | Required | Description                                  |
|--------------------------|---------|----------|----------------------------------------------|
| _id                      | ObjectId| auto     | MongoDB document ID                          |
| pregnancies              | Number  | ✅        | Number of pregnancies                        |
| glucose                  | Number  | ✅        | Plasma glucose (mg/dL)                       |
| bloodPressure            | Number  | ✅        | Diastolic blood pressure (mm Hg)             |
| skinThickness            | Number  | ✅        | Triceps skin fold thickness (mm)             |
| insulin                  | Number  | ✅        | 2-hour serum insulin (mu U/ml)               |
| bmi                      | Number  | ✅        | Body mass index (kg/m²)                      |
| diabetesPedigreeFunction | Number  | ✅        | Family history likelihood score              |
| age                      | Number  | ✅        | Patient age in years                         |
| prediction               | Number  | ✅        | 0 = No Diabetes, 1 = Diabetes                |
| probability              | Number  | ✅        | Probability of diabetes (0–100 %)            |
| riskLevel                | String  | ✅        | "Low Risk" or "High Risk"                    |
| createdAt                | Date    | auto     | Timestamp (added by Mongoose timestamps)     |
| updatedAt                | Date    | auto     | Last-updated timestamp                       |

## Example document

```json
{
  "_id": "665c1a2b3e4f5a6b7c8d9e0f",
  "pregnancies": 6,
  "glucose": 148,
  "bloodPressure": 72,
  "skinThickness": 35,
  "insulin": 0,
  "bmi": 33.6,
  "diabetesPedigreeFunction": 0.627,
  "age": 50,
  "prediction": 1,
  "probability": 70.55,
  "riskLevel": "High Risk",
  "createdAt": "2024-06-02T12:00:00.000Z",
  "updatedAt": "2024-06-02T12:00:00.000Z"
}
```
