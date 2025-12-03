import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const extractEntitiesWithAI = async (meetingSummary) => {
  const prompt = `You are an expert CRM data extraction assistant. Analyze the following sales meeting summary and extract structured CRM data.

Meeting Summary:
${meetingSummary}

Extract the following information in JSON format:
{
  "contact": {
    "name": "Full name",
    "title": "Job title",
    "email": "Email address (if mentioned)",
    "phone": "Phone number (if mentioned)",
    "department": "Department",
    "decisionMaker": true/false
  },
  "company": {
    "name": "Company name",
    "industry": "Industry sector",
    "size": "Number of employees or team size",
    "website": "Website URL (if mentioned)",
    "painPoints": ["List of challenges mentioned"],
    "budget": "Budget amount with currency"
  },
  "deal": {
    "title": "Deal/opportunity title",
    "value": "Deal value with currency",
    "stage": "Current sales stage",
    "timeline": "Expected timeline",
    "nextSteps": ["List of next actions"],
    "competitors": ["Competing solutions being evaluated"],
    "decisionCriteria": ["Key decision factors"]
  }
}

Rules:
1. Extract only information explicitly mentioned in the summary
2. Use null for missing information
3. Preserve exact amounts, dates, and names as stated
4. Infer reasonable values only when context is clear
5. Return valid JSON only, no additional text

JSON Output:`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      messages: [{
        role: 'user',
        content: prompt
      }]
    });

    const responseText = message.content[0].text;
    
    // Extract JSON from response (handles cases where AI adds markdown)
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No valid JSON found in AI response');
    }

    const extractedData = JSON.parse(jsonMatch[0]);
    
    return {
      success: true,
      data: extractedData,
      rawResponse: responseText
    };

  } catch (error) {
    console.error('AI Extraction Error:', error);
    throw new Error(`Failed to extract data: ${error.message}`);
  }
};