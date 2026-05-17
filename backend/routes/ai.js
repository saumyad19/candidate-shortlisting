const express = require('express');
const router = express.Router();
const axios = require('axios');
const Candidate = require('../models/Candidate');

router.post('/shortlist', async (req, res) => {
  try {
    const { requiredSkills, minExperience, jobTitle, jobDescription } = req.body;

    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.OPENROUTER_MODEL || 'openai/gpt-3.5-turbo';

    console.log("🔥 USING MODEL:", model); // DEBUG

    if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
      return res.status(400).json({
        success: false,
        error: 'API key missing',
      });
    }

    const parsedSkills =
      typeof requiredSkills === 'string'
        ? requiredSkills.split(',').map((s) => s.trim())
        : requiredSkills;

    const candidates = await Candidate.find();

    if (candidates.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No candidates found',
      });
    }

    const candidateList = candidates
      .map(
        (c, i) =>
          `${i + 1}. ${c.name} (${c.email}) | Skills: ${c.skills.join(', ')} | Exp: ${c.experience}`
      )
      .join('\n');

    const prompt = `
You are an HR AI.

Job: ${jobTitle}
Skills: ${parsedSkills.join(', ')}
Experience: ${minExperience}

Candidates:
${candidateList}

Return JSON with best candidates ranking.
`;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: model, // ✅ FIXED
        messages: [{ role: 'user', content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const aiText = response.data.choices[0].message.content;

    res.json({
      success: true,
      data: aiText,
    });

  } catch (err) {
    console.log("❌ ERROR:", err.response?.data || err.message);

    res.status(500).json({
      success: false,
      error: err.git response?.data?.error?.message || err.message,
    });
  }
});

module.exports = router;