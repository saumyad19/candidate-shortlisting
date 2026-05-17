const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');

// POST /api/candidates - Add a new candidate
router.post('/', async (req, res) => {
  try {
    const { name, email, skills, experience, summary } = req.body;

    // Parse skills if it's a comma-separated string
    const parsedSkills =
      typeof skills === 'string'
        ? skills.split(',').map((s) => s.trim()).filter(Boolean)
        : skills;

    const candidate = new Candidate({
      name,
      email,
      skills: parsedSkills,
      experience: Number(experience),
      summary: summary || '',
    });

    await candidate.save();
    res.status(201).json({ success: true, data: candidate });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, error: 'A candidate with this email already exists.' });
    }
    res.status(400).json({ success: false, error: err.message });
  }
});

// GET /api/candidates - Get all candidates
router.get('/', async (req, res) => {
  try {
    const { search, skill } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (skill) {
      query.skills = { $in: [new RegExp(skill, 'i')] };
    }

    const candidates = await Candidate.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: candidates.length, data: candidates });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE /api/candidates/:id - Delete a candidate
router.delete('/:id', async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndDelete(req.params.id);
    if (!candidate) {
      return res.status(404).json({ success: false, error: 'Candidate not found' });
    }
    res.json({ success: true, message: 'Candidate deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
