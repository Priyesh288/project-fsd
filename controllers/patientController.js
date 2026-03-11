const Patient = require("../models/Patient");


exports.createPatient = async (req, res, next) => {
  try {

    const patient = await Patient.create(req.body);

    res.status(201).json(patient);

  } catch (error) {
    next(error);
  }
};


exports.getAllPatients = async (req, res, next) => {
  try {

    const patients = await Patient.find();

    res.status(200).json(patients);

  } catch (error) {
    next(error);
  }
};


exports.getPatientById = async (req, res, next) => {
  try {

    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json(patient);

  } catch (error) {
    next(error);
  }
};


exports.updatePatient = async (req, res, next) => {
  try {

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json(patient);

  } catch (error) {
    next(error);
  }
};


exports.deletePatient = async (req, res, next) => {
  try {

    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json({ message: "Patient deleted" });

  } catch (error) {
    next(error);
  }
};


exports.searchPatient = async (req, res, next) => {
  try {

    const name = req.query.name;

    const patients = await Patient.find({
      fullName: { $regex: name, $options: "i" }
    });

    res.status(200).json(patients);

  } catch (error) {
    next(error);
  }
};