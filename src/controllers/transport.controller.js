import { Transport } from "../models/transport.model.js";
import { logger } from "../config/logger.js";

export const getTransports = async (req, res) => {
  try {
    const transports = await Transport.find().populate("branch");
    res.json(transports);
  } catch (err) {
    logger.error("GetTransports error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const addTransport = async (req, res) => {
  try {
    const transport = await Transport.create(req.body);
    res.json({ message: "Transport added", transport });
  } catch (err) {
    logger.error("AddTransport error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateTransport = async (req, res) => {
  try {
    const transport = await Transport.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!transport) return res.status(404).json({ message: "Transport not found" });
    res.json({ message: "Transport updated", transport });
  } catch (err) {
    logger.error("UpdateTransport error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const deleteTransport = async (req, res) => {
  try {
    const transport = await Transport.findByIdAndDelete(req.params.id);
    if (!transport) return res.status(404).json({ message: "Transport not found" });
    res.json({ message: "Transport deleted" });
  } catch (err) {
    logger.error("DeleteTransport error: " + err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
