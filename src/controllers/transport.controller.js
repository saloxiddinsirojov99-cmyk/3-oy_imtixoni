import Transport from "../models/transport.model.js";

export const createTransport = async (req, res) => {
  try {
    const transport = await Transport.create(req.body);
    res.status(201).json({ success: true, data: transport });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const getAllTransports = async (req, res) => {
  try {
    const transports = await Transport.find().populate("branch");
    res.status(200).json({ success: true, data: transports });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getSingleTransport = async (req, res) => {
  try {
    const transport = await Transport.findById(req.params.id).populate("branch");
    if (!transport) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, data: transport });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateTransport = async (req, res) => {
  try {
    const transport = await Transport.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!transport) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, data: transport });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const deleteTransport = async (req, res) => {
  try {
    const transport = await Transport.findByIdAndDelete(req.params.id);
    if (!transport) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
