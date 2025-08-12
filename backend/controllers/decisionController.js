const OpenAI = require('openai');
const Decision = require('../models/Decision');

const generateDecision = async (req, res) => {
  try {
    const { option1, option2, city, monthlyIncome, age, riskTolerance } = req.body;

    // Validate required fields
    if (!option1 || !option2) {
      return res.status(400).json({ 
        error: 'Both Option 1 and Option 2 are required' 
      });
    }

    // Initialize OpenAI client
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // Create the prompt for OpenAI
    const prompt = `
You are a decision-making advisor. Please analyze these two life scenarios and provide a comprehensive comparison focusing on opportunity cost and future prospects.

Option 1:
${option1}

Option 2:
${option2}

Additional Context:
${city ? `Current City: ${city}` : ''}
${monthlyIncome ? `Current Monthly Income: $${monthlyIncome}` : ''}
${age ? `Age: ${age}` : ''}
${riskTolerance ? `Risk Tolerance: ${riskTolerance}` : ''}

Please provide:
1. A brief analysis of each option
2. The opportunity cost of choosing each option
3. Long-term implications for career and personal growth
4. A clear recommendation with reasoning
5. Key factors to consider before making the final decision

Format your response in a clear, structured manner that's easy to read and understand.
    `.trim();

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a thoughtful career and life advisor who helps people make important decisions by analyzing opportunity costs and potential outcomes."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const aiResult = completion.choices[0].message.content;

    // Save to database
    const decision = new Decision({
      option1,
      option2,
      city: city || '',
      monthlyIncome: monthlyIncome || '',
      age: age || null,
      riskTolerance: riskTolerance || 'Medium',
      aiResult
    });

    await decision.save();

    res.json({
      success: true,
      result: aiResult,
      decisionId: decision._id
    });

  } catch (error) {
    console.error('Error generating decision:', error);
    
    if (error.code === 'insufficient_quota') {
      return res.status(400).json({ 
        error: 'OpenAI API quota exceeded. Please check your API key and billing.' 
      });
    }
    
    res.status(500).json({ 
      error: 'Failed to generate decision. Please try again.' 
    });
  }
};

module.exports = {
  generateDecision
};