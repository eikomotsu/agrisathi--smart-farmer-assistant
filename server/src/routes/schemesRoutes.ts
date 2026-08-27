import { Router } from 'express';
import { dbAll } from '../db/database.js';

export const schemesRouter = Router();

// GET /api/v1/schemes
schemesRouter.get('/', async (_req, res, next) => {
  try {
    const schemes = await dbAll('SELECT * FROM schemes');
    const formatted = schemes.map(s => ({
      id: s.id,
      title: s.title,
      hindiTitle: s.hindi_title,
      provider: s.provider,
      category: s.category,
      description: s.description,
      benefit: s.benefit,
      eligibility: s.eligibility_json ? JSON.parse(s.eligibility_json) : [],
      documentsRequired: s.documents_json ? JSON.parse(s.documents_json) : [],
      applicationUrl: s.application_url,
      tollFreeHelpline: s.helpline,
    }));
    res.json({ success: true, data: formatted });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/schemes/eligibility-quiz
schemesRouter.post('/eligibility-quiz', async (req, res, next) => {
  try {
    const { landAreaAcres = 2.5, category = 'Small' } = req.body;
    const schemes = await dbAll('SELECT * FROM schemes');

    let totalEst = 0;
    if (landAreaAcres <= 5) {
      totalEst += 6000; // PM Kisan
      totalEst += 120000; // SMAM Subsidy
      totalEst += 45000; // PMKSY Micro-irrigation
    } else {
      totalEst += 6000;
      totalEst += 80000;
    }

    res.json({
      success: true,
      data: {
        farmerCategory: category,
        landAreaAcres,
        totalPotentialBenefit: `₹${totalEst.toLocaleString('en-IN')}`,
        eligibleSchemesCount: schemes.length,
        recommendedNextSteps: [
          'Complete Aadhaar eKYC on PM-Kisan Portal (pmkisan.gov.in)',
          'Obtain updated 7/12 land extract from revenue office or CSC',
          'Apply for Solar Pump 60% subsidy under PM-KUSUM Component-B',
        ],
      },
    });
  } catch (err) {
    next(err);
  }
});
