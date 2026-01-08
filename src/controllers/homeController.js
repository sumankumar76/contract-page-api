const homePage = require("../models/homePage");

exports.createHome = async (req, res) => {
  const existing = await homePage.findOne();
  if (existing) {
    return res.status(400).json({ message: "User already exist" });
  }
  const data = await homePage.create(req.body);
  res.status(201).json(data);
};

exports.getHome = async (req, res) => {
  const data = await homePage.findOne();
  res.status(201).json(data);
};

exports.updateHome = async (req, res) => {
  const { id } = req.params;
  const data = await homePage.findByIdAndUpdate(id, req.body, { new: true });
  res.json("Home updated successfully :", data);
};

exports.deleteHome = async (req, res) => {
  const { id } = req.params;
  await homePage.findByIdAndDelete(id);
  res.json({ message: "Home deleted successfully" });
};
