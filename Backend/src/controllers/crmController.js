import { 
  createHubSpotContact, 
  createHubSpotCompany, 
  createHubSpotDeal 
} from '../services/crmIntegration.js';

export const syncToCRM = async (req, res, next) => {
  try {
    const { contact, company, deal } = req.body;

    if (!contact || !company || !deal) {
      return res.status(400).json({
        success: false,
        error: 'Missing required data: contact, company, and deal are required'
      });
    }

    console.log('🔄 Syncing data to CRM...');

    const results = {
      contact: null,
      company: null,
      deal: null
    };

    // Create company first
    if (company.name) {
      results.company = await createHubSpotCompany(company);
    }

    // Create contact
    if (contact.name) {
      results.contact = await createHubSpotContact({
        ...contact,
        company: company.name
      });
    }

    // Create deal
    if (deal.title) {
      results.deal = await createHubSpotDeal(deal);
    }

    console.log('✅ CRM sync completed');

    res.json({
      success: true,
      message: 'Data synced to CRM successfully',
      results
    });

  } catch (error) {
    console.error('❌ CRM sync failed:', error);
    next(error);
  }
};