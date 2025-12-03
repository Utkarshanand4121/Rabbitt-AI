import { extractEntitiesWithAI } from '../services/aiService.js';
import Joi from 'joi';

const meetingSummarySchema = Joi.object({
  summary: Joi.string().min(20).max(5000).required()
});

export const extractData = async (req, res, next) => {
  try {
    // Validate input
    const { error } = meetingSummarySchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: error.details[0].message
      });
    }

    const { summary } = req.body;

    console.log('📝 Processing meeting summary...');

    // Extract data using AI
    const result = await extractEntitiesWithAI(summary);

    // Add metadata
    const response = {
      success: true,
      data: {
        contact: result.data.contact,
        company: result.data.company,
        deal: result.data.deal,
        metadata: {
          extractedAt: new Date().toISOString(),
          confidence: calculateConfidence(result.data),
          summaryLength: summary.length
        }
      }
    };

    console.log('✅ Extraction successful');
    res.json(response);

  } catch (error) {
    console.error('❌ Extraction failed:', error);
    next(error);
  }
};

// Calculate confidence score based on extracted data completeness
function calculateConfidence(data) {
  let totalFields = 0;
  let filledFields = 0;

  const countFields = (obj) => {
    for (const value of Object.values(obj)) {
      totalFields++;
      if (value !== null && value !== '' && 
          (!Array.isArray(value) || value.length > 0)) {
        filledFields++;
      }
    }
  };

  countFields(data.contact);
  countFields(data.company);
  countFields(data.deal);

  const confidence = Math.round((filledFields / totalFields) * 100);
  
  if (confidence >= 80) return 'high';
  if (confidence >= 60) return 'medium';
  return 'low';
}