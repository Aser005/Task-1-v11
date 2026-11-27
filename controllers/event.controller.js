const Event = require('../models/event.model.js');

// Turns known Mongoose/MongoDB errors into the right status code
const handleError = (res, error) => {
  if (error.code === 11000) {
    return res.status(409).json({ message: 'An event with this title already exists on this date' });
  }
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message });
  }
  res.status(500).json({ message: error.message });
};

const createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    handleError(res, error);
  }
};

const getEvents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.isFree !== undefined) {
      // Query-string values are text, so "false" must be turned into the boolean false
      filter.isFree = req.query.isFree === 'true';
    }
    const events = await Event.find(filter);
    res.status(200).json(events);
  } catch (error) {
    handleError(res, error);
  }
};

const getUpcomingEvents = async (req, res) => {
  try {
    const events = await Event.find({ date: { $gt: new Date() } }).sort({ date: 1 });
    res.status(200).json(events);
  } catch (error) {
    handleError(res, error);
  }
};

const getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.status(200).json(event);
  } catch (error) {
    handleError(res, error);
  }
};

const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    // new: true returns the updated document; runValidators: true re-runs schema rules (e.g. capacity min 1)
    const event = await Event.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.status(200).json(event);
  } catch (error) {
    handleError(res, error);
  }
};

const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findByIdAndDelete(id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.status(200).json({ message: 'Event deleted successfully' });
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = {
  createEvent,
  getEvents,
  getUpcomingEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
