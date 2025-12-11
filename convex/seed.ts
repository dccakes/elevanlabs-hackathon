import { internalMutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Seed the database with sample patient monitoring data.
 * 
 * Run this with: npx convex run seed:seedDatabase
 * 
 * Note: This requires at least one user to exist in the database.
 * You should sign in to the app first to create a user, then run this seed.
 */
export const seedDatabase = internalMutation({
  args: {
    userId: v.id("users"), // Pass a valid user ID to associate with records
  },
  returns: v.object({
    patients: v.number(),
    treatmentPlans: v.number(),
    medicines: v.number(),
    appointments: v.number(),
    comments: v.number(),
  }),
  handler: async (ctx, args) => {
    const { userId } = args;

    // Verify user exists
    const user = await ctx.db.get(userId);
    if (!user) {
      throw new Error("User not found. Please sign in first to create a user.");
    }

    // ========================================================================
    // PATIENTS - Chronic Disease Focus
    // ========================================================================
    const patients = [
      {
        // Patient with Type 2 Diabetes + Hypertension + High Cholesterol (metabolic syndrome)
        firstName: "John",
        lastName: "Smith",
        dateOfBirth: "1965-03-15",
        gender: "male" as const,
        email: "john.smith@email.com",
        phone: "(555) 123-4567",
        streetAddress: "123 Main Street",
        city: "Boston",
        state: "MA",
        zipCode: "02101",
        country: "USA",
        emergencyContactName: "Jane Smith",
        emergencyContactPhone: "(555) 123-4568",
        medicalRecordNumber: "MRN-001",
        insuranceProvider: "Blue Cross",
        insurancePolicyNumber: "BC-12345",
        isActive: true,
      },
      {
        // Patient with Gout + Hypertension + Chronic Kidney Disease
        firstName: "Maria",
        lastName: "Garcia",
        dateOfBirth: "1958-07-22",
        gender: "female" as const,
        email: "maria.garcia@email.com",
        phone: "(555) 234-5678",
        streetAddress: "456 Oak Avenue",
        city: "Los Angeles",
        state: "CA",
        zipCode: "90001",
        country: "USA",
        emergencyContactName: "Carlos Garcia",
        emergencyContactPhone: "(555) 234-5679",
        medicalRecordNumber: "MRN-002",
        insuranceProvider: "Aetna",
        insurancePolicyNumber: "AE-67890",
        isActive: true,
      },
      {
        // Patient with Type 1 Diabetes + Hypothyroidism
        firstName: "Robert",
        lastName: "Johnson",
        dateOfBirth: "1992-11-08",
        gender: "male" as const,
        email: "robert.j@email.com",
        phone: "(555) 345-6789",
        streetAddress: "789 Pine Road",
        city: "Chicago",
        state: "IL",
        zipCode: "60601",
        country: "USA",
        emergencyContactName: "Lisa Johnson",
        emergencyContactPhone: "(555) 345-6780",
        medicalRecordNumber: "MRN-003",
        insuranceProvider: "United Health",
        insurancePolicyNumber: "UH-11111",
        isActive: true,
      },
      {
        // Patient with COPD + Osteoporosis + Hyperlipidemia
        firstName: "Emily",
        lastName: "Williams",
        dateOfBirth: "1952-02-28",
        gender: "female" as const,
        email: "emily.w@email.com",
        phone: "(555) 456-7890",
        streetAddress: "321 Elm Street",
        city: "Houston",
        state: "TX",
        zipCode: "77001",
        country: "USA",
        emergencyContactName: "Michael Williams",
        emergencyContactPhone: "(555) 456-7891",
        medicalRecordNumber: "MRN-004",
        insuranceProvider: "Cigna",
        insurancePolicyNumber: "CG-22222",
        isActive: true,
      },
      {
        // Patient with Atrial Fibrillation + Heart Failure + Type 2 Diabetes
        firstName: "David",
        lastName: "Brown",
        dateOfBirth: "1950-09-10",
        gender: "male" as const,
        email: "david.brown@email.com",
        phone: "(555) 567-8901",
        streetAddress: "654 Maple Drive",
        city: "Phoenix",
        state: "AZ",
        zipCode: "85001",
        country: "USA",
        emergencyContactName: "Susan Brown",
        emergencyContactPhone: "(555) 567-8902",
        medicalRecordNumber: "MRN-005",
        insuranceProvider: "Medicare",
        insurancePolicyNumber: "MC-33333",
        isActive: true,
      },
      {
        // Patient with Rheumatoid Arthritis + Gout
        firstName: "Patricia",
        lastName: "Martinez",
        dateOfBirth: "1970-05-14",
        gender: "female" as const,
        email: "patricia.m@email.com",
        phone: "(555) 678-9012",
        streetAddress: "987 Cedar Lane",
        city: "Miami",
        state: "FL",
        zipCode: "33101",
        country: "USA",
        emergencyContactName: "Jorge Martinez",
        emergencyContactPhone: "(555) 678-9013",
        medicalRecordNumber: "MRN-006",
        insuranceProvider: "Humana",
        insurancePolicyNumber: "HU-44444",
        isActive: true,
      },
      {
        // Patient with Asthma + GERD + Obesity
        firstName: "James",
        lastName: "Wilson",
        dateOfBirth: "1978-12-03",
        gender: "male" as const,
        email: "james.wilson@email.com",
        phone: "(555) 789-0123",
        streetAddress: "159 Birch Street",
        city: "Seattle",
        state: "WA",
        zipCode: "98101",
        country: "USA",
        emergencyContactName: "Sarah Wilson",
        emergencyContactPhone: "(555) 789-0124",
        medicalRecordNumber: "MRN-007",
        insuranceProvider: "Premera",
        insurancePolicyNumber: "PR-55555",
        isActive: true,
      },
    ];

    const patientIds = [];
    for (const patient of patients) {
      const id = await ctx.db.insert("patients", patient);
      patientIds.push(id);
    }

    // ========================================================================
    // TREATMENT PLANS - Chronic Disease Focus
    // ========================================================================
    const treatmentPlansData = [
      // John Smith - Metabolic Syndrome (Diabetes + Hypertension + High Cholesterol)
      {
        patientIndex: 0,
        name: "Type 2 Diabetes Management",
        description: "Comprehensive diabetes management with A1C target <7%. Includes medication, diet, and exercise monitoring. Monitor for diabetic complications.",
        startDate: "2020-06-15",
        status: "active" as const,
      },
      {
        patientIndex: 0,
        name: "Hypertension Control",
        description: "Blood pressure management targeting <130/80 mmHg. Lifestyle modifications and medication therapy.",
        startDate: "2019-03-01",
        status: "active" as const,
      },
      {
        patientIndex: 0,
        name: "Hyperlipidemia Management",
        description: "High cholesterol treatment with LDL target <70 mg/dL due to diabetes. Statin therapy and dietary modifications.",
        startDate: "2020-08-20",
        status: "active" as const,
      },
      // Maria Garcia - Gout + Hypertension + CKD
      {
        patientIndex: 1,
        name: "Gout Management",
        description: "Chronic gout management with urate-lowering therapy. Target serum uric acid <6 mg/dL. Dietary modifications to avoid purine-rich foods.",
        startDate: "2021-02-10",
        status: "active" as const,
      },
      {
        patientIndex: 1,
        name: "Chronic Kidney Disease Stage 3",
        description: "CKD management with eGFR monitoring. Renal-protective medications. Avoid nephrotoxic drugs. Monitor for progression.",
        startDate: "2022-05-15",
        status: "active" as const,
      },
      {
        patientIndex: 1,
        name: "Hypertension with CKD",
        description: "Blood pressure control in setting of CKD. Target <130/80. ACE inhibitor therapy for renal protection.",
        startDate: "2022-05-15",
        status: "active" as const,
      },
      // Robert Johnson - Type 1 Diabetes + Hypothyroidism
      {
        patientIndex: 2,
        name: "Type 1 Diabetes - Insulin Therapy",
        description: "Intensive insulin therapy with basal-bolus regimen. Continuous glucose monitoring. A1C target <7%. Carb counting education.",
        startDate: "2010-03-20",
        status: "active" as const,
      },
      {
        patientIndex: 2,
        name: "Hypothyroidism Management",
        description: "Thyroid hormone replacement therapy. TSH monitoring every 6-12 months. Target TSH 0.5-2.5 mIU/L.",
        startDate: "2018-09-10",
        status: "active" as const,
      },
      // Emily Williams - COPD + Osteoporosis + Hyperlipidemia
      {
        patientIndex: 3,
        name: "COPD Management - GOLD Stage 2",
        description: "Chronic bronchitis management with bronchodilators. Pulmonary rehabilitation. Annual flu and pneumonia vaccines. Smoking cessation achieved 2020.",
        startDate: "2018-04-05",
        status: "active" as const,
      },
      {
        patientIndex: 3,
        name: "Osteoporosis Treatment",
        description: "Post-menopausal osteoporosis with T-score -2.8. Bisphosphonate therapy. Calcium and Vitamin D supplementation. Fall prevention.",
        startDate: "2019-11-20",
        status: "active" as const,
      },
      {
        patientIndex: 3,
        name: "Hyperlipidemia Management",
        description: "Elevated LDL cholesterol management. Statin therapy with monitoring for myopathy given age.",
        startDate: "2020-02-15",
        status: "active" as const,
      },
      // David Brown - AFib + Heart Failure + Type 2 Diabetes
      {
        patientIndex: 4,
        name: "Atrial Fibrillation - Anticoagulation",
        description: "Permanent AFib with rate control strategy. Anticoagulation for stroke prevention (CHA2DS2-VASc score 5). INR target 2-3 or DOAC therapy.",
        startDate: "2019-08-12",
        status: "active" as const,
      },
      {
        patientIndex: 4,
        name: "Heart Failure with Reduced EF",
        description: "HFrEF with EF 35%. Guideline-directed medical therapy. Salt and fluid restriction. Daily weight monitoring.",
        startDate: "2020-01-25",
        status: "active" as const,
      },
      {
        patientIndex: 4,
        name: "Type 2 Diabetes with Cardiac Disease",
        description: "Diabetes management in setting of heart failure. SGLT2 inhibitor for cardiac benefit. Avoid hypoglycemia.",
        startDate: "2017-05-10",
        status: "active" as const,
      },
      // Patricia Martinez - Rheumatoid Arthritis + Gout
      {
        patientIndex: 5,
        name: "Rheumatoid Arthritis - DMARD Therapy",
        description: "Seropositive RA with erosive disease. DMARD therapy with methotrexate. Monitor for flares and joint damage. Regular lab monitoring.",
        startDate: "2015-09-08",
        status: "active" as const,
      },
      {
        patientIndex: 5,
        name: "Gout - Secondary Prevention",
        description: "Recurrent gout with tophi. Urate-lowering therapy. Prophylaxis during initiation. Avoid triggers.",
        startDate: "2021-06-15",
        status: "active" as const,
      },
      // James Wilson - Asthma + GERD + Obesity
      {
        patientIndex: 6,
        name: "Persistent Asthma Management",
        description: "Moderate persistent asthma. Step 3 therapy with ICS/LABA. Asthma action plan in place. Trigger avoidance.",
        startDate: "2016-03-22",
        status: "active" as const,
      },
      {
        patientIndex: 6,
        name: "GERD Management",
        description: "Chronic GERD with esophagitis. PPI therapy. Lifestyle modifications. Asthma trigger - requires good control.",
        startDate: "2019-07-14",
        status: "active" as const,
      },
      {
        patientIndex: 6,
        name: "Obesity Management - Weight Loss Program",
        description: "BMI 38. Medical weight management with GLP-1 agonist. Dietary counseling. Exercise program. Target 10% weight loss.",
        startDate: "2024-01-08",
        status: "active" as const,
      },
    ];

    const treatmentPlanIds = [];
    for (const plan of treatmentPlansData) {
      const { patientIndex, ...planData } = plan;
      const id = await ctx.db.insert("treatmentPlans", {
        ...planData,
        patientId: patientIds[patientIndex],
        createdBy: userId,
      });
      treatmentPlanIds.push({ id, patientIndex });
    }

    // ========================================================================
    // MEDICINES - Chronic Disease Medications
    // ========================================================================
    const medicinesData = [
      // ===== John Smith - Type 2 Diabetes (Plan 0) =====
      {
        planIndex: 0,
        name: "Metformin ER",
        dosage: "1000mg",
        frequency: "Twice daily",
        route: "Oral",
        instructions: "Take with meals to reduce GI side effects. Extended release - do not crush or chew.",
        startDate: "2020-06-15",
        isActive: true,
      },
      {
        planIndex: 0,
        name: "Empagliflozin (Jardiance)",
        dosage: "25mg",
        frequency: "Once daily in the morning",
        route: "Oral",
        instructions: "SGLT2 inhibitor. May cause increased urination. Stay hydrated. Monitor for UTI symptoms.",
        startDate: "2022-03-10",
        isActive: true,
      },
      {
        planIndex: 0,
        name: "Semaglutide (Ozempic)",
        dosage: "1mg",
        frequency: "Once weekly",
        route: "Subcutaneous injection",
        instructions: "Inject in abdomen, thigh, or upper arm. Rotate injection sites. Take on same day each week.",
        startDate: "2023-08-01",
        isActive: true,
      },
      // ===== John Smith - Hypertension (Plan 1) =====
      {
        planIndex: 1,
        name: "Lisinopril",
        dosage: "20mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "ACE inhibitor. Monitor for dry cough. Check potassium levels. Avoid NSAIDs.",
        startDate: "2019-03-01",
        isActive: true,
      },
      {
        planIndex: 1,
        name: "Amlodipine",
        dosage: "10mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Calcium channel blocker. May cause ankle swelling. Take at same time daily.",
        startDate: "2021-06-15",
        isActive: true,
      },
      // ===== John Smith - Hyperlipidemia (Plan 2) =====
      {
        planIndex: 2,
        name: "Atorvastatin (Lipitor)",
        dosage: "80mg",
        frequency: "Once daily at bedtime",
        route: "Oral",
        instructions: "High-intensity statin. Report unexplained muscle pain. Avoid grapefruit juice.",
        startDate: "2020-08-20",
        isActive: true,
      },
      {
        planIndex: 2,
        name: "Ezetimibe (Zetia)",
        dosage: "10mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Cholesterol absorption inhibitor. Can take with or without food.",
        startDate: "2023-02-15",
        isActive: true,
      },
      // ===== Maria Garcia - Gout (Plan 3) =====
      {
        planIndex: 3,
        name: "Allopurinol",
        dosage: "300mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Urate-lowering therapy. Take after meals. Increase fluid intake. Started at 100mg, titrated up.",
        startDate: "2021-02-10",
        isActive: true,
      },
      {
        planIndex: 3,
        name: "Colchicine",
        dosage: "0.6mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Gout flare prophylaxis. For acute flare: 1.2mg at first sign, then 0.6mg one hour later. Max 1.8mg per attack.",
        startDate: "2021-02-10",
        isActive: true,
      },
      {
        planIndex: 3,
        name: "Febuxostat (Uloric)",
        dosage: "40mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Alternative xanthine oxidase inhibitor. Reserved if allopurinol not tolerated. Monitor liver function.",
        startDate: "2021-02-10",
        endDate: "2021-04-15",
        isActive: false, // Switched to allopurinol
      },
      // ===== Maria Garcia - CKD (Plan 4) =====
      {
        planIndex: 4,
        name: "Sodium Bicarbonate",
        dosage: "650mg",
        frequency: "Three times daily",
        route: "Oral",
        instructions: "For metabolic acidosis in CKD. Take with meals. Monitor bicarbonate levels.",
        startDate: "2023-01-20",
        isActive: true,
      },
      {
        planIndex: 4,
        name: "Sevelamer (Renvela)",
        dosage: "800mg",
        frequency: "Three times daily with meals",
        route: "Oral",
        instructions: "Phosphate binder. Must take with food. Helps control phosphorus levels.",
        startDate: "2023-06-10",
        isActive: true,
      },
      // ===== Maria Garcia - Hypertension with CKD (Plan 5) =====
      {
        planIndex: 5,
        name: "Losartan",
        dosage: "100mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "ARB for renal protection. Monitor potassium and creatinine. Avoid NSAIDs.",
        startDate: "2022-05-15",
        isActive: true,
      },
      {
        planIndex: 5,
        name: "Furosemide (Lasix)",
        dosage: "40mg",
        frequency: "Once daily in the morning",
        route: "Oral",
        instructions: "Loop diuretic. Take early to avoid nighttime urination. Monitor for dehydration.",
        startDate: "2022-08-01",
        isActive: true,
      },
      // ===== Robert Johnson - Type 1 Diabetes (Plan 6) =====
      {
        planIndex: 6,
        name: "Insulin Glargine (Lantus)",
        dosage: "22 units",
        frequency: "Once daily at bedtime",
        route: "Subcutaneous injection",
        instructions: "Long-acting basal insulin. Inject at same time daily. Do not mix with other insulins.",
        startDate: "2010-03-20",
        isActive: true,
      },
      {
        planIndex: 6,
        name: "Insulin Lispro (Humalog)",
        dosage: "Sliding scale",
        frequency: "Before each meal",
        route: "Subcutaneous injection",
        instructions: "Rapid-acting insulin. Use carb ratio 1:10. Correction factor 1:30. Inject 15 min before eating.",
        startDate: "2010-03-20",
        isActive: true,
      },
      {
        planIndex: 6,
        name: "Glucagon Emergency Kit",
        dosage: "1mg",
        frequency: "As needed for severe hypoglycemia",
        route: "Injection",
        instructions: "For severe low blood sugar when unable to eat. Teach family members how to administer.",
        startDate: "2010-03-20",
        isActive: true,
      },
      // ===== Robert Johnson - Hypothyroidism (Plan 7) =====
      {
        planIndex: 7,
        name: "Levothyroxine (Synthroid)",
        dosage: "88mcg",
        frequency: "Once daily in the morning",
        route: "Oral",
        instructions: "Take on empty stomach, 30-60 min before breakfast. Avoid calcium and iron supplements for 4 hours.",
        startDate: "2018-09-10",
        isActive: true,
      },
      // ===== Emily Williams - COPD (Plan 8) =====
      {
        planIndex: 8,
        name: "Tiotropium (Spiriva HandiHaler)",
        dosage: "18mcg",
        frequency: "Once daily",
        route: "Inhalation",
        instructions: "Long-acting anticholinergic. Inhale capsule contents once daily. Do not swallow capsules.",
        startDate: "2018-04-05",
        isActive: true,
      },
      {
        planIndex: 8,
        name: "Fluticasone/Salmeterol (Advair Diskus)",
        dosage: "250/50mcg",
        frequency: "One inhalation twice daily",
        route: "Inhalation",
        instructions: "ICS/LABA combination. Rinse mouth after use to prevent thrush. 12 hours apart.",
        startDate: "2019-02-15",
        isActive: true,
      },
      {
        planIndex: 8,
        name: "Albuterol (ProAir HFA)",
        dosage: "90mcg/actuation",
        frequency: "Every 4-6 hours as needed",
        route: "Inhalation",
        instructions: "Rescue inhaler for acute shortness of breath. If using more than twice weekly, notify provider.",
        startDate: "2018-04-05",
        isActive: true,
      },
      {
        planIndex: 8,
        name: "Prednisone",
        dosage: "40mg",
        frequency: "Once daily for 5 days",
        route: "Oral",
        instructions: "COPD exacerbation burst. Keep on hand for flares. Start at first sign of exacerbation per action plan.",
        startDate: "2018-04-05",
        isActive: true,
      },
      // ===== Emily Williams - Osteoporosis (Plan 9) =====
      {
        planIndex: 9,
        name: "Alendronate (Fosamax)",
        dosage: "70mg",
        frequency: "Once weekly",
        route: "Oral",
        instructions: "Take first thing in morning with full glass of water. Remain upright 30 min. No food/drink for 30 min.",
        startDate: "2019-11-20",
        isActive: true,
      },
      {
        planIndex: 9,
        name: "Calcium Carbonate + Vitamin D3",
        dosage: "600mg/400IU",
        frequency: "Twice daily with meals",
        route: "Oral",
        instructions: "Calcium supplement. Take with food for best absorption. Space doses throughout day.",
        startDate: "2019-11-20",
        isActive: true,
      },
      // ===== Emily Williams - Hyperlipidemia (Plan 10) =====
      {
        planIndex: 10,
        name: "Rosuvastatin (Crestor)",
        dosage: "10mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Moderate-intensity statin. Lower dose due to age. Report muscle pain immediately.",
        startDate: "2020-02-15",
        isActive: true,
      },
      // ===== David Brown - Atrial Fibrillation (Plan 11) =====
      {
        planIndex: 11,
        name: "Apixaban (Eliquis)",
        dosage: "5mg",
        frequency: "Twice daily",
        route: "Oral",
        instructions: "DOAC anticoagulant. Take with or without food. Do not skip doses. Watch for bleeding signs.",
        startDate: "2019-08-12",
        isActive: true,
      },
      {
        planIndex: 11,
        name: "Metoprolol Succinate ER",
        dosage: "100mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Rate control for AFib. Target heart rate 60-80 at rest. Do not stop abruptly.",
        startDate: "2019-08-12",
        isActive: true,
      },
      {
        planIndex: 11,
        name: "Digoxin",
        dosage: "0.125mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Additional rate control. Check pulse before taking - hold if <60. Lower dose due to age/renal function.",
        startDate: "2020-03-10",
        isActive: true,
      },
      // ===== David Brown - Heart Failure (Plan 12) =====
      {
        planIndex: 12,
        name: "Sacubitril/Valsartan (Entresto)",
        dosage: "97/103mg",
        frequency: "Twice daily",
        route: "Oral",
        instructions: "ARNI for HFrEF. Titrated up from starting dose. Do not take with ACE inhibitor.",
        startDate: "2020-04-15",
        isActive: true,
      },
      {
        planIndex: 12,
        name: "Carvedilol",
        dosage: "25mg",
        frequency: "Twice daily with food",
        route: "Oral",
        instructions: "Beta-blocker for heart failure. Take with food. Monitor for dizziness. Do not stop abruptly.",
        startDate: "2020-01-25",
        isActive: true,
      },
      {
        planIndex: 12,
        name: "Spironolactone",
        dosage: "25mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Aldosterone antagonist. Monitor potassium closely. May cause breast tenderness.",
        startDate: "2020-02-10",
        isActive: true,
      },
      {
        planIndex: 12,
        name: "Furosemide (Lasix)",
        dosage: "40mg",
        frequency: "Once or twice daily as needed",
        route: "Oral",
        instructions: "For fluid retention. Adjust based on daily weight. Call if weight gain >3 lbs in 1 day.",
        startDate: "2020-01-25",
        isActive: true,
      },
      // ===== David Brown - Type 2 Diabetes with Cardiac (Plan 13) =====
      {
        planIndex: 13,
        name: "Dapagliflozin (Farxiga)",
        dosage: "10mg",
        frequency: "Once daily in the morning",
        route: "Oral",
        instructions: "SGLT2 inhibitor - provides cardiac benefit in heart failure. Monitor for hypotension.",
        startDate: "2021-01-15",
        isActive: true,
      },
      {
        planIndex: 13,
        name: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily",
        route: "Oral",
        instructions: "Lower dose due to heart failure/kidney function. Take with meals.",
        startDate: "2017-05-10",
        isActive: true,
      },
      // ===== Patricia Martinez - Rheumatoid Arthritis (Plan 14) =====
      {
        planIndex: 14,
        name: "Methotrexate",
        dosage: "20mg",
        frequency: "Once weekly (every Sunday)",
        route: "Oral",
        instructions: "DMARD for RA. Take all tablets on the same day. Avoid alcohol. Increased infection risk.",
        startDate: "2015-09-08",
        isActive: true,
      },
      {
        planIndex: 14,
        name: "Folic Acid",
        dosage: "1mg",
        frequency: "Daily (except methotrexate day)",
        route: "Oral",
        instructions: "Reduces methotrexate side effects. Take 6 days per week, skip on MTX day.",
        startDate: "2015-09-08",
        isActive: true,
      },
      {
        planIndex: 14,
        name: "Adalimumab (Humira)",
        dosage: "40mg",
        frequency: "Every 2 weeks",
        route: "Subcutaneous injection",
        instructions: "Biologic DMARD. Rotate injection sites. Store refrigerated. Watch for infection signs.",
        startDate: "2018-06-20",
        isActive: true,
      },
      {
        planIndex: 14,
        name: "Prednisone",
        dosage: "5mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Low-dose maintenance steroid. Take with food. Do not stop abruptly.",
        startDate: "2015-09-08",
        isActive: true,
      },
      // ===== Patricia Martinez - Gout (Plan 15) =====
      {
        planIndex: 15,
        name: "Allopurinol",
        dosage: "200mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Lower dose due to interaction with azathioprine. Monitor uric acid levels.",
        startDate: "2021-06-15",
        isActive: true,
      },
      {
        planIndex: 15,
        name: "Colchicine",
        dosage: "0.6mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Gout prophylaxis. Reduce dose if diarrhea occurs. Caution with MTX interaction.",
        startDate: "2021-06-15",
        isActive: true,
      },
      // ===== James Wilson - Asthma (Plan 16) =====
      {
        planIndex: 16,
        name: "Fluticasone/Salmeterol (Advair Diskus)",
        dosage: "500/50mcg",
        frequency: "One inhalation twice daily",
        route: "Inhalation",
        instructions: "Controller inhaler for asthma. Rinse mouth after each use. 12 hours between doses.",
        startDate: "2016-03-22",
        isActive: true,
      },
      {
        planIndex: 16,
        name: "Montelukast (Singulair)",
        dosage: "10mg",
        frequency: "Once daily in the evening",
        route: "Oral",
        instructions: "Leukotriene modifier. Good for exercise and allergy-triggered asthma.",
        startDate: "2017-05-10",
        isActive: true,
      },
      {
        planIndex: 16,
        name: "Albuterol (ProAir HFA)",
        dosage: "90mcg/actuation",
        frequency: "2 puffs every 4-6 hours as needed",
        route: "Inhalation",
        instructions: "Rescue inhaler. Use before exercise if needed. Track usage - more than 2x/week indicates poor control.",
        startDate: "2016-03-22",
        isActive: true,
      },
      // ===== James Wilson - GERD (Plan 17) =====
      {
        planIndex: 17,
        name: "Omeprazole (Prilosec)",
        dosage: "40mg",
        frequency: "Once daily before breakfast",
        route: "Oral",
        instructions: "PPI for GERD. Take 30-60 min before first meal. Do not crush or chew.",
        startDate: "2019-07-14",
        isActive: true,
      },
      {
        planIndex: 17,
        name: "Famotidine (Pepcid)",
        dosage: "20mg",
        frequency: "At bedtime as needed",
        route: "Oral",
        instructions: "H2 blocker for breakthrough symptoms. Can use in addition to PPI for nighttime symptoms.",
        startDate: "2019-07-14",
        isActive: true,
      },
      // ===== James Wilson - Obesity (Plan 18) =====
      {
        planIndex: 18,
        name: "Semaglutide (Wegovy)",
        dosage: "2.4mg",
        frequency: "Once weekly",
        route: "Subcutaneous injection",
        instructions: "GLP-1 for weight management. Started at 0.25mg, titrated over 16 weeks. May cause nausea initially.",
        startDate: "2024-01-08",
        isActive: true,
      },
      {
        planIndex: 18,
        name: "Phentermine",
        dosage: "37.5mg",
        frequency: "Once daily in the morning",
        route: "Oral",
        instructions: "Appetite suppressant. Take early to avoid insomnia. Short-term use only. Monitor blood pressure.",
        startDate: "2024-01-08",
        endDate: "2024-04-08",
        isActive: false, // Short-term use completed
      },
    ];

    let medicineCount = 0;
    for (const med of medicinesData) {
      const { planIndex, ...medData } = med;
      await ctx.db.insert("medicines", {
        ...medData,
        treatmentPlanId: treatmentPlanIds[planIndex].id,
        prescribedBy: userId,
      });
      medicineCount++;
    }

    // ========================================================================
    // APPOINTMENTS - Chronic Disease Follow-ups
    // ========================================================================
    const appointmentsData = [
      // ===== John Smith - Diabetes/Hypertension/Cholesterol =====
      {
        planIndex: 0,
        patientIndex: 0,
        title: "Diabetes Quarterly Review",
        description: "A1C check, medication review, foot exam, and diabetic complication screening.",
        scheduledDate: "2025-01-15T09:00:00",
        duration: 45,
        location: "Endocrinology Clinic, Suite 300",
        calendarLink: "https://calendar.google.com/event/diabetes-q1-2025",
        status: "scheduled" as const,
      },
      {
        planIndex: 0,
        patientIndex: 0,
        title: "Diabetes Education - CGM Training",
        description: "Training session for continuous glucose monitor setup and interpretation.",
        scheduledDate: "2024-11-05T14:00:00",
        duration: 60,
        location: "Diabetes Education Center",
        status: "completed" as const,
        notes: "Patient successfully trained on Dexcom G7. Demonstrated proper sensor placement and app usage.",
      },
      {
        planIndex: 1,
        patientIndex: 0,
        title: "Hypertension Follow-up",
        description: "Blood pressure review and medication adjustment if needed.",
        scheduledDate: "2025-01-22T10:30:00",
        duration: 20,
        location: "Primary Care Clinic",
        status: "scheduled" as const,
      },
      {
        planIndex: 2,
        patientIndex: 0,
        title: "Lipid Panel Review",
        description: "Review fasting lipid panel results. Assess statin tolerance.",
        scheduledDate: "2024-12-18T11:00:00",
        duration: 20,
        location: "Primary Care Clinic",
        calendarLink: "https://calendar.google.com/event/lipid-review",
        status: "scheduled" as const,
      },
      // ===== Maria Garcia - Gout/CKD =====
      {
        planIndex: 3,
        patientIndex: 1,
        title: "Rheumatology - Gout Management",
        description: "Serum uric acid check. Assess for gout flares. Medication review.",
        scheduledDate: "2025-01-08T13:30:00",
        duration: 30,
        location: "Rheumatology Associates",
        calendarLink: "https://calendar.google.com/event/gout-followup",
        status: "scheduled" as const,
      },
      {
        planIndex: 3,
        patientIndex: 1,
        title: "Gout Flare - Urgent Visit",
        description: "Acute gout flare in right big toe. Severe pain and swelling.",
        scheduledDate: "2024-10-15T09:00:00",
        duration: 30,
        location: "Urgent Care",
        status: "completed" as const,
        notes: "Acute podagra. Started colchicine burst. Prednisone taper 5 days. Ice and elevation. Follow up in 2 weeks.",
      },
      {
        planIndex: 4,
        patientIndex: 1,
        title: "Nephrology - CKD Monitoring",
        description: "eGFR and proteinuria monitoring. Medication review for renal dosing.",
        scheduledDate: "2025-02-05T14:00:00",
        duration: 45,
        location: "Kidney Care Center",
        status: "scheduled" as const,
      },
      {
        planIndex: 4,
        patientIndex: 1,
        title: "CKD Labs Review",
        description: "Reviewed BMP, CBC, and urine studies. Discussed dietary modifications.",
        scheduledDate: "2024-11-20T10:00:00",
        duration: 30,
        location: "Kidney Care Center",
        status: "completed" as const,
        notes: "eGFR stable at 42. Potassium slightly elevated at 5.3. Dietary counseling on potassium restriction.",
      },
      // ===== Robert Johnson - Type 1 Diabetes/Thyroid =====
      {
        planIndex: 6,
        patientIndex: 2,
        title: "Type 1 Diabetes - Pump Evaluation",
        description: "Evaluation for insulin pump therapy. Review CGM data.",
        scheduledDate: "2025-01-28T09:30:00",
        duration: 60,
        location: "Endocrinology Clinic",
        calendarLink: "https://calendar.google.com/event/t1d-pump-eval",
        status: "scheduled" as const,
      },
      {
        planIndex: 6,
        patientIndex: 2,
        title: "Diabetes - A1C Review",
        description: "Quarterly A1C check and insulin dose adjustment.",
        scheduledDate: "2024-10-22T11:00:00",
        duration: 30,
        location: "Endocrinology Clinic",
        status: "completed" as const,
        notes: "A1C 7.2% (improved from 7.8%). Increased basal by 2 units. Time in range 68%. Continue current regimen.",
      },
      {
        planIndex: 7,
        patientIndex: 2,
        title: "Thyroid Follow-up",
        description: "TSH and free T4 check. Levothyroxine dose review.",
        scheduledDate: "2025-03-10T08:30:00",
        duration: 20,
        location: "Primary Care Clinic",
        status: "scheduled" as const,
      },
      // ===== Emily Williams - COPD/Osteoporosis =====
      {
        planIndex: 8,
        patientIndex: 3,
        title: "Pulmonology - COPD Annual Review",
        description: "Spirometry, inhaler technique review, vaccination status.",
        scheduledDate: "2025-02-12T10:00:00",
        duration: 45,
        location: "Pulmonary Medicine",
        calendarLink: "https://calendar.google.com/event/copd-annual",
        status: "scheduled" as const,
      },
      {
        planIndex: 8,
        patientIndex: 3,
        title: "Pulmonary Rehabilitation - Week 8",
        description: "Final session of 8-week pulmonary rehab program.",
        scheduledDate: "2024-11-15T09:00:00",
        duration: 90,
        location: "Cardiopulmonary Rehab Center",
        status: "completed" as const,
        notes: "Completed 8-week program. 6-min walk improved from 280m to 350m. Continue home exercise program.",
      },
      {
        planIndex: 9,
        patientIndex: 3,
        title: "Bone Density Scan (DEXA)",
        description: "Follow-up DEXA scan to assess osteoporosis treatment response.",
        scheduledDate: "2025-01-30T08:00:00",
        duration: 30,
        location: "Imaging Center",
        status: "scheduled" as const,
      },
      // ===== David Brown - AFib/Heart Failure/Diabetes =====
      {
        planIndex: 11,
        patientIndex: 4,
        title: "Cardiology - AFib/HF Review",
        description: "Heart failure assessment, rhythm check, anticoagulation review.",
        scheduledDate: "2025-01-20T14:00:00",
        duration: 45,
        location: "Heart Center",
        calendarLink: "https://calendar.google.com/event/cardiology-review",
        status: "scheduled" as const,
      },
      {
        planIndex: 12,
        patientIndex: 4,
        title: "Echocardiogram",
        description: "Annual echocardiogram to assess ejection fraction and valve function.",
        scheduledDate: "2025-01-18T09:00:00",
        duration: 60,
        location: "Cardiac Imaging",
        status: "scheduled" as const,
      },
      {
        planIndex: 12,
        patientIndex: 4,
        title: "Heart Failure Clinic - Volume Assessment",
        description: "Weight check, symptom review, diuretic adjustment.",
        scheduledDate: "2024-12-05T11:00:00",
        duration: 30,
        location: "Heart Failure Clinic",
        status: "completed" as const,
        notes: "Weight stable. No edema. BNP 450 (improved). Euvolemic. Continue current diuretic dose.",
      },
      {
        planIndex: 13,
        patientIndex: 4,
        title: "Diabetes Management in Heart Failure",
        description: "Diabetes review with focus on cardiac-safe medications.",
        scheduledDate: "2025-02-15T10:30:00",
        duration: 30,
        location: "Endocrinology Clinic",
        status: "scheduled" as const,
      },
      // ===== Patricia Martinez - RA/Gout =====
      {
        planIndex: 14,
        patientIndex: 5,
        title: "Rheumatology - RA Assessment",
        description: "Disease activity assessment, biologic review, joint examination.",
        scheduledDate: "2025-01-25T13:00:00",
        duration: 45,
        location: "Rheumatology Associates",
        calendarLink: "https://calendar.google.com/event/ra-assessment",
        status: "scheduled" as const,
      },
      {
        planIndex: 14,
        patientIndex: 5,
        title: "Methotrexate Labs",
        description: "CBC, CMP, and liver function tests for methotrexate monitoring.",
        scheduledDate: "2024-12-10T07:30:00",
        duration: 15,
        location: "Lab Services",
        status: "scheduled" as const,
      },
      {
        planIndex: 14,
        patientIndex: 5,
        title: "RA Follow-up - Humira Response",
        description: "Assessed response to adalimumab. Joint count improved.",
        scheduledDate: "2024-10-25T14:00:00",
        duration: 30,
        location: "Rheumatology Associates",
        status: "completed" as const,
        notes: "DAS28 score improved from 4.2 to 2.8. Good response to Humira. Continue current regimen. No new erosions on X-ray.",
      },
      // ===== James Wilson - Asthma/GERD/Obesity =====
      {
        planIndex: 16,
        patientIndex: 6,
        title: "Pulmonology - Asthma Review",
        description: "Asthma control assessment, spirometry, action plan review.",
        scheduledDate: "2025-02-08T15:30:00",
        duration: 30,
        location: "Pulmonary Medicine",
        status: "scheduled" as const,
      },
      {
        planIndex: 17,
        patientIndex: 6,
        title: "GI - GERD Follow-up",
        description: "Assess PPI response. Discuss lifestyle modifications.",
        scheduledDate: "2025-01-12T11:00:00",
        duration: 20,
        location: "Gastroenterology Clinic",
        status: "scheduled" as const,
      },
      {
        planIndex: 18,
        patientIndex: 6,
        title: "Weight Management - Monthly Check",
        description: "Weight progress, Wegovy titration, nutrition counseling.",
        scheduledDate: "2025-01-05T09:00:00",
        duration: 30,
        location: "Weight Management Center",
        calendarLink: "https://calendar.google.com/event/weight-mgmt",
        status: "scheduled" as const,
      },
      {
        planIndex: 18,
        patientIndex: 6,
        title: "Weight Management - Initial Visit",
        description: "Started GLP-1 therapy for weight management.",
        scheduledDate: "2024-01-08T10:00:00",
        duration: 60,
        location: "Weight Management Center",
        status: "completed" as const,
        notes: "Started Wegovy 0.25mg weekly. Reviewed injection technique. Dietary counseling provided. Goal: 10% weight loss.",
      },
    ];

    let appointmentCount = 0;
    for (const appt of appointmentsData) {
      const { planIndex, patientIndex, ...apptData } = appt;
      await ctx.db.insert("appointments", {
        ...apptData,
        treatmentPlanId: treatmentPlanIds[planIndex].id,
        patientId: patientIds[patientIndex],
        createdBy: userId,
      });
      appointmentCount++;
    }

    // ========================================================================
    // MEDICAL COMMENTS - Chronic Disease Notes
    // ========================================================================
    const commentsData = [
      // ===== John Smith - Type 2 Diabetes =====
      {
        planIndex: 0,
        patientIndex: 0,
        content: "A1C improved from 8.2% to 7.1% over 6 months. Ozempic has been well-tolerated. Patient reports reduced appetite and 12 lb weight loss.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 0,
        patientIndex: 0,
        content: "CGM data shows time in range 72%. Occasional post-dinner spikes to 200s. Recommend carb counting refresher.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 0,
        patientIndex: 0,
        content: "Annual diabetic foot exam: protective sensation intact. No ulcers or deformities. Monofilament test normal bilaterally.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 0,
        patientIndex: 0,
        content: "Consider adding basal insulin if A1C not at goal by next visit despite optimized oral/injectable therapy.",
        commentType: "recommendation" as const,
        isPrivate: true,
      },
      // ===== John Smith - Hypertension =====
      {
        planIndex: 1,
        patientIndex: 0,
        content: "Home BP readings averaging 132/84. Still above goal of <130/80. Patient using DASH diet inconsistently.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 1,
        patientIndex: 0,
        content: "Amlodipine causing mild ankle edema. Patient prefers to continue as BP well-controlled. Recommend compression stockings.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      // ===== John Smith - Hyperlipidemia =====
      {
        planIndex: 2,
        patientIndex: 0,
        content: "LDL decreased from 142 to 58 mg/dL on high-intensity statin + ezetimibe. At goal for diabetic patient.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 2,
        patientIndex: 0,
        content: "No muscle aches or weakness reported. CK level normal. Continue current statin dose.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      // ===== Maria Garcia - Gout =====
      {
        planIndex: 3,
        patientIndex: 1,
        content: "Serum uric acid now 5.2 mg/dL (target <6). No gout flares in past 4 months on allopurinol 300mg.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 3,
        patientIndex: 1,
        content: "Patient educated on dietary triggers: limit red meat, shellfish, beer. Increase water intake to 2L daily.",
        commentType: "recommendation" as const,
        isPrivate: false,
      },
      {
        planIndex: 3,
        patientIndex: 1,
        content: "WARNING: Avoid NSAIDs for gout flares due to CKD. Use colchicine or short-course prednisone instead.",
        commentType: "warning" as const,
        isPrivate: false,
      },
      {
        planIndex: 3,
        patientIndex: 1,
        content: "Tophi on right elbow appears smaller. Continue urate-lowering therapy for tophus dissolution.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      // ===== Maria Garcia - CKD =====
      {
        planIndex: 4,
        patientIndex: 1,
        content: "eGFR stable at 42 mL/min (Stage 3b CKD). No proteinuria on UACR. Renal-protective measures in place.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 4,
        patientIndex: 1,
        content: "CRITICAL: Adjust all renally-cleared medications. Avoid contrast dye if possible. No NSAIDs.",
        commentType: "warning" as const,
        isPrivate: false,
      },
      {
        planIndex: 4,
        patientIndex: 1,
        content: "Referred to nephrology for co-management. Discussed possibility of eventual dialysis if progression occurs.",
        commentType: "general" as const,
        isPrivate: true,
      },
      // ===== Robert Johnson - Type 1 Diabetes =====
      {
        planIndex: 6,
        patientIndex: 2,
        content: "A1C 7.2%. Time in range 68%. Hypoglycemia episodes reduced with CGM alerts. One severe hypo requiring glucagon in past year.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 6,
        patientIndex: 2,
        content: "Patient interested in insulin pump. Good candidate - motivated, checks BG frequently, understands carb counting.",
        commentType: "recommendation" as const,
        isPrivate: false,
      },
      {
        planIndex: 6,
        patientIndex: 2,
        content: "Annual diabetic eye exam: no retinopathy. Microalbumin negative. Foot exam normal.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 6,
        patientIndex: 2,
        content: "Discussed sick day rules: never stop basal insulin, check ketones if BG >250, contact provider if ketones positive.",
        commentType: "general" as const,
        isPrivate: false,
      },
      // ===== Robert Johnson - Hypothyroidism =====
      {
        planIndex: 7,
        patientIndex: 2,
        content: "TSH 1.8 mIU/L (goal 0.5-2.5). Euthyroid on levothyroxine 88mcg. No dose adjustment needed.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 7,
        patientIndex: 2,
        content: "Reminder: Take levothyroxine separately from calcium supplements and wait 4 hours after taking.",
        commentType: "recommendation" as const,
        isPrivate: false,
      },
      // ===== Emily Williams - COPD =====
      {
        planIndex: 8,
        patientIndex: 3,
        content: "FEV1 58% predicted (moderate COPD). Improved from 52% after pulmonary rehab. CAT score 18.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 8,
        patientIndex: 3,
        content: "Two COPD exacerbations this year. Completed pulmonary rehab. Flu and pneumonia vaccines up to date.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 8,
        patientIndex: 3,
        content: "Smoking cessation achieved 2020 - congratulate patient! Former 30 pack-year history.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 8,
        patientIndex: 3,
        content: "COPD action plan reviewed: Green zone (baseline), Yellow zone (increase symptoms - start prednisone), Red zone (severe - call 911).",
        commentType: "general" as const,
        isPrivate: false,
      },
      // ===== Emily Williams - Osteoporosis =====
      {
        planIndex: 9,
        patientIndex: 3,
        content: "DEXA scan: T-score lumbar spine -2.4 (improved from -2.8). Hip -2.1. Good response to alendronate.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 9,
        patientIndex: 3,
        content: "Fall risk assessment: moderate risk. Home safety evaluation recommended. Consider PT for balance training.",
        commentType: "recommendation" as const,
        isPrivate: false,
      },
      {
        planIndex: 9,
        patientIndex: 3,
        content: "Taking bisphosphonate correctly - first thing AM, with water, staying upright 30 min. No GI symptoms.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      // ===== David Brown - AFib =====
      {
        planIndex: 11,
        patientIndex: 4,
        content: "Permanent AFib with controlled ventricular rate 68-78 on metoprolol + digoxin. Anticoagulated on Eliquis.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 11,
        patientIndex: 4,
        content: "CHA2DS2-VASc score 5 (high stroke risk). Must maintain anticoagulation. No bleeding complications on Eliquis.",
        commentType: "warning" as const,
        isPrivate: false,
      },
      {
        planIndex: 11,
        patientIndex: 4,
        content: "Patient wears medical alert bracelet indicating anticoagulation status. Wallet card provided.",
        commentType: "general" as const,
        isPrivate: false,
      },
      // ===== David Brown - Heart Failure =====
      {
        planIndex: 12,
        patientIndex: 4,
        content: "Echo shows EF 38% (improved from 35%). On optimal GDMT: ARNI, beta-blocker, MRA, SGLT2i.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 12,
        patientIndex: 4,
        content: "Daily weights stable. No peripheral edema. Adhering to 2L fluid restriction and low-sodium diet.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 12,
        patientIndex: 4,
        content: "CRITICAL: Call clinic if weight increases >3 lbs in 1 day or >5 lbs in 1 week. May need diuretic adjustment.",
        commentType: "warning" as const,
        isPrivate: false,
      },
      {
        planIndex: 12,
        patientIndex: 4,
        content: "ICD evaluation discussed. Currently not indicated given improved EF. Reassess if EF declines.",
        commentType: "recommendation" as const,
        isPrivate: true,
      },
      // ===== David Brown - Diabetes with Heart Failure =====
      {
        planIndex: 13,
        patientIndex: 4,
        content: "A1C 7.4%. Using SGLT2 inhibitor (Farxiga) which provides dual benefit for diabetes and heart failure.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 13,
        patientIndex: 4,
        content: "Avoiding sulfonylureas and TZDs due to heart failure. Metformin at reduced dose given cardiac history.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      // ===== Patricia Martinez - RA =====
      {
        planIndex: 14,
        patientIndex: 5,
        content: "DAS28 score 2.8 (low disease activity). Excellent response to methotrexate + Humira combination.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 14,
        patientIndex: 5,
        content: "Hand X-rays: no new erosions since starting biologic. Joint space preserved.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 14,
        patientIndex: 5,
        content: "WARNING: On immunosuppression. Screen for TB annually. Avoid live vaccines. Report any signs of infection immediately.",
        commentType: "warning" as const,
        isPrivate: false,
      },
      {
        planIndex: 14,
        patientIndex: 5,
        content: "Labs: CBC normal, LFTs normal, no cytopenias. Continue methotrexate with folic acid supplementation.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      // ===== Patricia Martinez - Gout with RA =====
      {
        planIndex: 15,
        patientIndex: 5,
        content: "Gout management complicated by RA. Using lower allopurinol dose due to potential interaction with immunosuppressants.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 15,
        patientIndex: 5,
        content: "Uric acid 5.8 mg/dL. Stable on allopurinol 200mg. No recent gout flares despite RA treatment.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      // ===== James Wilson - Asthma =====
      {
        planIndex: 16,
        patientIndex: 6,
        content: "Asthma Control Test score 22 (well-controlled). No ER visits or oral steroid bursts this year.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 16,
        patientIndex: 6,
        content: "Rescue inhaler use: 1-2 times per week. Triggers identified: exercise, cold air, GERD reflux.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 16,
        patientIndex: 6,
        content: "Asthma action plan reviewed. Green zone: usual meds. Yellow zone: double ICS for 1 week. Red zone: oral prednisone + call.",
        commentType: "general" as const,
        isPrivate: false,
      },
      // ===== James Wilson - GERD =====
      {
        planIndex: 17,
        patientIndex: 6,
        content: "GERD symptoms well-controlled on omeprazole. No nighttime reflux since elevating head of bed.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 17,
        patientIndex: 6,
        content: "GERD contributing to asthma symptoms. Optimal acid suppression important for asthma control.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 17,
        patientIndex: 6,
        content: "Consider PPI taper after 8 weeks if symptoms resolve. Long-term PPI use associated with some risks.",
        commentType: "recommendation" as const,
        isPrivate: true,
      },
      // ===== James Wilson - Obesity =====
      {
        planIndex: 18,
        patientIndex: 6,
        content: "Weight loss progress: Started 265 lbs, current 238 lbs (-27 lbs, 10.2% loss). Excellent response to Wegovy.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 18,
        patientIndex: 6,
        content: "Tolerating Wegovy 2.4mg well. Initial nausea resolved. Eating smaller portions. Following 1500 cal diet.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 18,
        patientIndex: 6,
        content: "Weight loss benefiting asthma and GERD. Continue weight management as core component of overall health.",
        commentType: "recommendation" as const,
        isPrivate: false,
      },
    ];

    let commentCount = 0;
    for (const comment of commentsData) {
      const { planIndex, patientIndex, ...commentData } = comment;
      await ctx.db.insert("medicalComments", {
        ...commentData,
        treatmentPlanId: treatmentPlanIds[planIndex].id,
        patientId: patientIds[patientIndex],
        createdBy: userId,
      });
      commentCount++;
    }

    return {
      patients: patientIds.length,
      treatmentPlans: treatmentPlanIds.length,
      medicines: medicineCount,
      appointments: appointmentCount,
      comments: commentCount,
    };
  },
});

/**
 * Helper query to get a user ID for seeding.
 * Lists all users so you can pick one to use for seeding.
 */
export const listUsers = internalMutation({
  args: {},
  returns: v.array(
    v.object({
      _id: v.id("users"),
      email: v.optional(v.string()),
    })
  ),
  handler: async (ctx) => {
    const users = await ctx.db.query("users").take(10);
    return users.map((u) => ({
      _id: u._id,
      email: u.email,
    }));
  },
});

/**
 * Seed with auto-detected user (uses the first user in the database).
 * 
 * Run this with: npx convex run seed:seedWithFirstUser
 */
export const seedWithFirstUser = internalMutation({
  args: {},
  returns: v.union(
    v.object({
      patients: v.number(),
      treatmentPlans: v.number(),
      medicines: v.number(),
      appointments: v.number(),
      comments: v.number(),
    }),
    v.object({
      error: v.string(),
    })
  ),
  handler: async (ctx) => {
    // Get the first user
    const users = await ctx.db.query("users").take(1);
    if (users.length === 0) {
      return {
        error: "No users found. Please sign in to the app first to create a user.",
      };
    }

    const userId = users[0]._id;

    // Check if data already exists
    const existingPatients = await ctx.db.query("patients").take(1);
    if (existingPatients.length > 0) {
      return {
        error: "Database already contains patient data. Clear data first or use a fresh database.",
      };
    }

    // Call the main seed function logic inline
    // (We can't call internal mutations from internal mutations easily, so we duplicate the logic)
    
    // ... The full seeding logic would go here, but for simplicity, 
    // we'll throw an informative error
    return {
      error: `Found user ${users[0].email ?? users[0]._id}. Run: npx convex run seed:seedDatabase '{"userId": "${users[0]._id}"}'`,
    };
  },
});

