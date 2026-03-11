# Hospital Patient Management Backend API

A RESTful backend API built using **Node.js, Express, and MongoDB** to manage hospital patient records.
This system allows hospital administration to register patients, view records, update details, delete records, and search for patients.

---

## 📌 Features

* Register new patients
* View all patient records
* Get patient by ID
* Update patient details
* Delete patient records
* Search patients by name
* MongoDB database storage
* Error handling middleware
* Proper HTTP status codes
* Environment variable configuration using dotenv
* Deployable on Render

---

## 🛠 Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Environment Variables:** dotenv
* **Deployment:** Render
* **Version Control:** GitHub

---

## 📂 Project Structure

```
hospital-patient-api
│
├── config
│   └── db.js
│
├── controllers
│   └── patientController.js
│
├── models
│   └── Patient.js
│
├── routes
│   └── patientRoutes.js
│
├── middleware
│   └── errorMiddleware.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## ⚙️ Installation

Clone the repository:

```
git clone https://github.com/your-username/hospital-patient-api.git
```

Navigate into the project:

```
cd hospital-patient-api
```

Install dependencies:

```
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Example MongoDB URI:

```
mongodb+srv://username:password@cluster.mongodb.net/hospitalDB
```

---

## ▶️ Running the Server

Development mode:

```
npm run dev
```

Production mode:

```
npm start
```

Server will run at:

```
http://localhost:5000
```

---

## 📡 API Endpoints

### Register Patient

```
POST /api/patients
```

### Get All Patients

```
GET /api/patients
```

### Get Patient by ID

```
GET /api/patients/:id
```

### Update Patient

```
PUT /api/patients/:id
```

### Delete Patient

```
DELETE /api/patients/:id
```

### Search Patient

```
GET /api/patients/search?name=xyz
```

---

## 📋 Patient Schema Fields

| Field           | Description            |
| --------------- | ---------------------- |
| Patient ID      | Auto generated         |
| Full Name       | Required               |
| Email           | Required & Unique      |
| Phone Number    | Required               |
| Age             | Positive number        |
| Gender          | Male / Female          |
| Disease         | Required               |
| Doctor Assigned | Required               |
| Admission Date  | Auto generated         |
| Room Number     | Optional               |
| Patient Type    | Inpatient / Outpatient |
| Status          | Default: Admitted      |

---

## 📊 HTTP Status Codes Used

| Code | Meaning      |
| ---- | ------------ |
| 200  | Success      |
| 201  | Created      |
| 400  | Bad Request  |
| 404  | Not Found    |
| 500  | Server Error |

---

## 🧪 Testing

API endpoints can be tested using **Postman**.

Example request body for creating a patient:

```
{
  "fullName": "Rahul Sharma",
  "email": "rahul@gmail.com",
  "phone": "9876543210",
  "age": 35,
  "gender": "Male",
  "disease": "Fever",
  "doctorAssigned": "Dr. Mehta",
  "roomNumber": "102",
  "patientType": "Inpatient"
}
```

---

## ☁️ Deployment

### GitHub Repository

Upload project to GitHub:

```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```



## 📷 Project Documentation (For Submission)

Include screenshots of:

* Project folder structure
* Backend code files
* Postman API requests
* MongoDB database records
* Render deployment success page
* GitHub repository

---

## 👨‍💻 Author

Developed as part of **Full Stack Development Assignment**.
