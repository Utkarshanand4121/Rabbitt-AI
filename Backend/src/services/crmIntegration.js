import axios from 'axios';

// HubSpot CRM Integration
export const createHubSpotContact = async (contactData) => {
  const apiKey = process.env.HUBSPOT_API_KEY;
  
  if (!apiKey) {
    console.warn('HubSpot API key not configured');
    return { success: false, message: 'HubSpot not configured' };
  }

  try {
    const response = await axios.post(
      'https://api.hubapi.com/crm/v3/objects/contacts',
      {
        properties: {
          firstname: contactData.name?.split(' ')[0],
          lastname: contactData.name?.split(' ').slice(1).join(' '),
          email: contactData.email,
          phone: contactData.phone,
          jobtitle: contactData.title,
          company: contactData.company
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return {
      success: true,
      contactId: response.data.id,
      message: 'Contact created in HubSpot'
    };
  } catch (error) {
    console.error('HubSpot API Error:', error.response?.data || error.message);
    throw new Error('Failed to create HubSpot contact');
  }
};

export const createHubSpotCompany = async (companyData) => {
  const apiKey = process.env.HUBSPOT_API_KEY;
  
  if (!apiKey) {
    return { success: false, message: 'HubSpot not configured' };
  }

  try {
    const response = await axios.post(
      'https://api.hubapi.com/crm/v3/objects/companies',
      {
        properties: {
          name: companyData.name,
          industry: companyData.industry,
          numberofemployees: companyData.size,
          website: companyData.website,
          description: companyData.painPoints?.join(', ')
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return {
      success: true,
      companyId: response.data.id,
      message: 'Company created in HubSpot'
    };
  } catch (error) {
    console.error('HubSpot API Error:', error.response?.data || error.message);
    throw new Error('Failed to create HubSpot company');
  }
};

export const createHubSpotDeal = async (dealData) => {
  const apiKey = process.env.HUBSPOT_API_KEY;
  
  if (!apiKey) {
    return { success: false, message: 'HubSpot not configured' };
  }

  try {
    const response = await axios.post(
      'https://api.hubapi.com/crm/v3/objects/deals',
      {
        properties: {
          dealname: dealData.title,
          amount: parseFloat(dealData.value?.replace(/[^0-9.]/g, '')),
          dealstage: mapDealStage(dealData.stage),
          closedate: dealData.timeline,
          pipeline: 'default'
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return {
      success: true,
      dealId: response.data.id,
      message: 'Deal created in HubSpot'
    };
  } catch (error) {
    console.error('HubSpot API Error:', error.response?.data || error.message);
    throw new Error('Failed to create HubSpot deal');
  }
};

// Map deal stages to HubSpot pipeline stages
function mapDealStage(stage) {
  const stageMap = {
    'qualified': 'qualifiedtobuy',
    'demo scheduled': 'presentationscheduled',
    'proposal sent': 'decisionmakerboughtin',
    'negotiation': 'contractsent',
    'closed won': 'closedwon',
    'closed lost': 'closedlost'
  };
  
  return stageMap[stage?.toLowerCase()] || 'qualifiedtobuy';
}