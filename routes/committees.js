import express from 'express';
import Committee from '../models/Committee.js';

const router = express.Router();

// GET all committees
router.get('/', async (req, res) => {
  try {
    const { category, isActive } = req.query;
    let filter = {};

    // Apply filters if provided
    if (category) filter.category = category;
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const committees = await Committee.find(filter).sort({ name: 1 });
    
    res.json({
      success: true,
      count: committees.length,
      data: committees
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching committees',
      error: error.message
    });
  }
});

// GET single committee by ID
router.get('/:id', async (req, res) => {
  try {
    const committee = await Committee.findById(req.params.id);
    
    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Committee not found'
      });
    }

    res.json({
      success: true,
      data: committee
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching committee',
      error: error.message
    });
  }
});

// POST new committee
router.post('/', async (req, res) => {
  try {
    const { 
      name, 
      description, 
      logo, 
      contact, 
      members, 
      founded, 
      achievements, 
      category 
    } = req.body;

    // Validate required fields
    if (!name || !description || !contact?.email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, description, and contact email'
      });
    }

    // Check if committee name already exists
    const existingCommittee = await Committee.findOne({ name });
    if (existingCommittee) {
      return res.status(400).json({
        success: false,
        message: 'Committee with this name already exists'
      });
    }

    const committee = new Committee({
      name,
      description,
      logo: logo || '/default-logo.png',
      contact,
      members: members || [],
      founded: founded ? new Date(founded) : new Date(),
      achievements: achievements || [],
      category: category || 'technical'
    });

    const savedCommittee = await committee.save();

    res.status(201).json({
      success: true,
      message: 'Committee created successfully',
      data: savedCommittee
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating committee',
      error: error.message
    });
  }
});

// PUT update committee
router.put('/:id', async (req, res) => {
  try {
    const { 
      name, 
      description, 
      logo, 
      contact, 
      members, 
      founded, 
      achievements, 
      category,
      isActive 
    } = req.body;

    const committee = await Committee.findById(req.params.id);
    
    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Committee not found'
      });
    }

    // Update fields if provided
    if (name) committee.name = name;
    if (description) committee.description = description;
    if (logo) committee.logo = logo;
    if (contact) committee.contact = { ...committee.contact, ...contact };
    if (members) committee.members = members;
    if (founded) committee.founded = new Date(founded);
    if (achievements) committee.achievements = achievements;
    if (category) committee.category = category;
    if (isActive !== undefined) committee.isActive = isActive;

    committee.updatedAt = new Date();
    const updatedCommittee = await committee.save();

    res.json({
      success: true,
      message: 'Committee updated successfully',
      data: updatedCommittee
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating committee',
      error: error.message
    });
  }
});

// DELETE committee (soft delete by setting isActive to false)
router.delete('/:id', async (req, res) => {
  try {
    const committee = await Committee.findById(req.params.id);
    
    if (!committee) {
      return res.status(404).json({
        success: false,
        message: 'Committee not found'
      });
    }

    committee.isActive = false;
    committee.updatedAt = new Date();
    await committee.save();

    res.json({
      success: true,
      message: 'Committee deactivated successfully',
      data: committee
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deactivating committee',
      error: error.message
    });
  }
});

export default router;
