const express = require("express");
const router = express.Router();

const {
  createPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
  searchPatient
} = require("../controllers/patientController");


router.post("/patients", createPatient);

router.get("/patients", getAllPatients);

router.get("/patients/:id", getPatientById);

router.put("/patients/:id", updatePatient);

router.delete("/patients/:id", deletePatient);

router.get("/patients/search", searchPatient);

module.exports = router;