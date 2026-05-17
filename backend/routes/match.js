const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');

// POST /api/match - Match candidates based on job requirements
router.post('/', async (req, res) => {
  try {
    const { requiredSkills, minExperience } = req.body;

    if (!requiredSkills || requiredSkills.length === 0) {
      return res.status(400).json({ success: false, error: 'Required skills are needed for matching.' });
    }

    const parsedSkills =
      typeof requiredSkills === 'string'
        ? requiredSkills.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
        : requiredSkills.map((s) => s.toLowerCase());

    const minExp = Number(minExperience) || 0;

    // Get all candidates
    const candidates = await Candidate.find();

    // Calculate match scores
    const scoredCandidates = candidates.map((candidate) => {
      const candidateSkills = candidate.skills.map((s) => s.toLowerCase());

      // Skill overlap
      const matchedSkills = parsedSkills.filter((skill) =>
        candidateSkills.some((cs) => cs.includes(skill) || skill.includes(cs))
      );

      const skillMatchPercent = Math.round((matchedSkills.length / parsedSkills.length) * 100);

      // Experience match
      const experienceMet = candidate.experience >= minExp;
      const experienceScore = experienceMet
        ? 100
        : Math.round((candidate.experience / minExp) * 100);

      // Overall score: 70% skill weight + 30% experience weight
      const overallScore = Math.round(skillMatchPercent * 0.7 + experienceScore * 0.3);

      return {
        ...candidate.toObject(),
        matchScore: overallScore,
        skillMatchPercent,
        experienceScore,
        matchedSkills,
        missingSkills: parsedSkills.filter(
          (skill) => !candidateSkills.some((cs) => cs.includes(skill) || skill.includes(cs))
        ),
        experienceMet,
      };
    });

    // Sort by overall score descending
    scoredCandidates.sort((a, b) => b.matchScore - a.matchScore);

    res.json({
      success: true,
      jobRequirements: { requiredSkills: parsedSkills, minExperience: minExp },
      count: scoredCandidates.length,
      data: scoredCandidates,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
