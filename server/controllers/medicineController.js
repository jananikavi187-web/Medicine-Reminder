const Medicine = require("../models/Medicine");

const fields = ["medicineName", "dosage", "date", "time", "notes"];
function pickFields(body) {
  const data = {};
  fields.forEach(key => { if (body[key] !== undefined) data[key] = body[key]; });
  return data;
}

exports.getMedicines = async (req, res, next) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.date) filter.date = req.query.date;
    const medicines = await Medicine.find(filter).sort({ date: 1, time: 1 });
    res.json({ success: true, count: medicines.length, medicines });
  } catch (error) { next(error); }
};

exports.getTodayMedicines = async (req, res, next) => {
  try {
    const today = req.query.date || new Date().toLocaleDateString("en-CA");
    const medicines = await Medicine.find({ user: req.user._id, date: today }).sort({ time: 1 });
    res.json({ success: true, count: medicines.length, medicines });
  } catch (error) { next(error); }
};

exports.getMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findOne({ _id: req.params.id, user: req.user._id });
    if (!medicine) return res.status(404).json({ success: false, message: "Medicine not found" });
    res.json({ success: true, medicine });
  } catch (error) { next(error); }
};

exports.createMedicine = async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    if (!data.medicineName || !data.dosage || !data.date || !data.time) {
      return res.status(400).json({ success: false, message: "Medicine name, dosage, date and time are required" });
    }
    const medicine = await Medicine.create({ ...data, user: req.user._id });
    res.status(201).json({ success: true, message: "Medicine added", medicine });
  } catch (error) { next(error); }
};

exports.updateMedicine = async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    const medicine = await Medicine.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: data }, { new: true, runValidators: true }
    );
    if (!medicine) return res.status(404).json({ success: false, message: "Medicine not found" });
    res.json({ success: true, message: "Medicine updated", medicine });
  } catch (error) { next(error); }
};

exports.markTaken = async (req, res, next) => {
  try {
    const medicine = await Medicine.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: { status: "Taken" } }, { new: true, runValidators: true }
    );
    if (!medicine) return res.status(404).json({ success: false, message: "Medicine not found" });
    res.json({ success: true, message: "Marked as taken", medicine });
  } catch (error) { next(error); }
};

exports.deleteMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!medicine) return res.status(404).json({ success: false, message: "Medicine not found" });
    res.json({ success: true, message: "Medicine deleted" });
  } catch (error) { next(error); }
};
