const Grievance = require("../models/Grievance");

// ADD
exports.addGrievance = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    const grievance = await Grievance.create({
      user: req.user,
      title,
      description,
      category
    });

    res.status(201).json(grievance);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL
exports.getGrievances = async (req, res) => {
  try {
    const grievances = await Grievance.find({ user: req.user });
    res.json(grievances);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET BY ID
exports.getGrievanceById = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);

    if (!grievance) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(grievance);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
exports.updateGrievance = async (req, res) => {
  try {
    const grievance = await Grievance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(grievance);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteGrievance = async (req, res) => {
  try {
    await Grievance.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// SEARCH
exports.searchGrievance = async (req, res) => {
  try {
    const { title } = req.query;

    const results = await Grievance.find({
      title: { $regex: title, $options: "i" },
      user: req.user
    });

    res.json(results);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};