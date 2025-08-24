import express from 'express';
import Event from '../models/Event.js';

const router = express.Router();

// GET all events
router.get('/', async (req, res) => {
  try {
    const { committee, category, date } = req.query;
    let filter = {};

    // Apply filters if provided
    if (committee) filter.committee = committee;
    if (category) filter.category = category;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      filter.date = { $gte: startDate, $lt: endDate };
    }

    const events = await Event.find(filter).sort({ date: 1 });
    
    res.json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching events',
      error: error.message
    });
  }
});

// GET single event by ID
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching event',
      error: error.message
    });
  }
});

// POST new event
router.post('/', async (req, res) => {
  try {
    const { title, description, date, committee, location, time, category } = req.body;

    // Validate required fields
    if (!title || !description || !date || !committee || !location) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: title, description, date, committee, location'
      });
    }

    const event = new Event({
      title,
      description,
      date: new Date(date),
      committee,
      location,
      time: time || 'TBD',
      category: category || 'social'
    });

    const savedEvent = await event.save();

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: savedEvent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating event',
      error: error.message
    });
  }
});

// PUT update event
router.put('/:id', async (req, res) => {
  try {
    const { title, description, date, committee, location, time, category } = req.body;

    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Update fields if provided
    if (title) event.title = title;
    if (description) event.description = description;
    if (date) event.date = new Date(date);
    if (committee) event.committee = committee;
    if (location) event.location = location;
    if (time) event.time = time;
    if (category) event.category = category;

    event.updatedAt = new Date();
    const updatedEvent = await event.save();

    res.json({
      success: true,
      message: 'Event updated successfully',
      data: updatedEvent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating event',
      error: error.message
    });
  }
});

// DELETE event
router.delete('/:id', async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.json({
      success: true,
      message: 'Event deleted successfully',
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting event',
      error: error.message
    });
  }
});

export default router;
