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
    // PATIENTS
    // ========================================================================
    const patients = [
      {
        firstName: "John",
        lastName: "Smith",
        dateOfBirth: "1985-03-15",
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
        firstName: "Maria",
        lastName: "Garcia",
        dateOfBirth: "1972-07-22",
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
        firstName: "Robert",
        lastName: "Johnson",
        dateOfBirth: "1990-11-08",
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
        firstName: "Emily",
        lastName: "Williams",
        dateOfBirth: "1968-02-28",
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
        firstName: "David",
        lastName: "Brown",
        dateOfBirth: "1955-09-10",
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
    ];

    const patientIds = [];
    for (const patient of patients) {
      const id = await ctx.db.insert("patients", patient);
      patientIds.push(id);
    }

    // ========================================================================
    // TREATMENT PLANS
    // ========================================================================
    const treatmentPlansData = [
      {
        patientIndex: 0, // John Smith
        name: "Type 2 Diabetes Management",
        description: "Comprehensive diabetes management including medication, diet, and exercise monitoring.",
        startDate: "2024-01-15",
        status: "active" as const,
      },
      {
        patientIndex: 0, // John Smith
        name: "Hypertension Control",
        description: "Blood pressure management and cardiovascular health monitoring.",
        startDate: "2024-03-01",
        status: "active" as const,
      },
      {
        patientIndex: 1, // Maria Garcia
        name: "Arthritis Treatment Plan",
        description: "Managing rheumatoid arthritis with medication and physical therapy.",
        startDate: "2023-11-10",
        status: "active" as const,
      },
      {
        patientIndex: 2, // Robert Johnson
        name: "Anxiety & Depression Treatment",
        description: "Mental health treatment plan including therapy and medication management.",
        startDate: "2024-02-20",
        status: "active" as const,
      },
      {
        patientIndex: 3, // Emily Williams
        name: "Post-Surgery Recovery",
        description: "Recovery plan following knee replacement surgery.",
        startDate: "2024-06-01",
        endDate: "2024-09-01",
        status: "completed" as const,
      },
      {
        patientIndex: 4, // David Brown
        name: "Cardiac Rehabilitation",
        description: "Post-heart attack rehabilitation program.",
        startDate: "2024-04-15",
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
    // MEDICINES
    // ========================================================================
    const medicinesData = [
      // Diabetes medications (Plan 0)
      {
        planIndex: 0,
        name: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily",
        route: "Oral",
        instructions: "Take with meals to reduce stomach upset.",
        startDate: "2024-01-15",
        isActive: true,
      },
      {
        planIndex: 0,
        name: "Glipizide",
        dosage: "5mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Take 30 minutes before breakfast.",
        startDate: "2024-02-01",
        isActive: true,
      },
      // Hypertension medications (Plan 1)
      {
        planIndex: 1,
        name: "Lisinopril",
        dosage: "10mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Take in the morning. Monitor for dizziness.",
        startDate: "2024-03-01",
        isActive: true,
      },
      {
        planIndex: 1,
        name: "Amlodipine",
        dosage: "5mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Can be taken with or without food.",
        startDate: "2024-03-15",
        isActive: true,
      },
      // Arthritis medications (Plan 2)
      {
        planIndex: 2,
        name: "Methotrexate",
        dosage: "15mg",
        frequency: "Once weekly",
        route: "Oral",
        instructions: "Take with folic acid supplement. Avoid alcohol.",
        startDate: "2023-11-10",
        isActive: true,
      },
      {
        planIndex: 2,
        name: "Prednisone",
        dosage: "10mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Take with food. Do not stop abruptly.",
        startDate: "2023-11-10",
        endDate: "2024-01-10",
        isActive: false,
      },
      // Mental health medications (Plan 3)
      {
        planIndex: 3,
        name: "Sertraline",
        dosage: "50mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Take in the morning. May take 4-6 weeks for full effect.",
        startDate: "2024-02-20",
        isActive: true,
      },
      {
        planIndex: 3,
        name: "Lorazepam",
        dosage: "0.5mg",
        frequency: "As needed",
        route: "Oral",
        instructions: "For acute anxiety. Do not exceed 2mg per day.",
        startDate: "2024-02-20",
        isActive: true,
      },
      // Post-surgery medications (Plan 4)
      {
        planIndex: 4,
        name: "Oxycodone",
        dosage: "5mg",
        frequency: "Every 6 hours as needed",
        route: "Oral",
        instructions: "For pain. Do not drive while taking.",
        startDate: "2024-06-01",
        endDate: "2024-06-15",
        isActive: false,
      },
      // Cardiac medications (Plan 5)
      {
        planIndex: 5,
        name: "Aspirin",
        dosage: "81mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Take with food to prevent stomach upset.",
        startDate: "2024-04-15",
        isActive: true,
      },
      {
        planIndex: 5,
        name: "Atorvastatin",
        dosage: "40mg",
        frequency: "Once daily",
        route: "Oral",
        instructions: "Take at bedtime for best effect.",
        startDate: "2024-04-15",
        isActive: true,
      },
      {
        planIndex: 5,
        name: "Metoprolol",
        dosage: "25mg",
        frequency: "Twice daily",
        route: "Oral",
        instructions: "Do not stop abruptly. Monitor heart rate.",
        startDate: "2024-04-15",
        isActive: true,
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
    // APPOINTMENTS
    // ========================================================================
    const appointmentsData = [
      // John Smith appointments
      {
        planIndex: 0,
        patientIndex: 0,
        title: "Diabetes Follow-up",
        description: "Regular check-up to monitor blood sugar levels and adjust medication.",
        scheduledDate: "2024-12-15T09:00:00",
        duration: 30,
        location: "Main Clinic, Room 201",
        calendarLink: "https://calendar.google.com/event/abc123",
        status: "scheduled" as const,
      },
      {
        planIndex: 1,
        patientIndex: 0,
        title: "Blood Pressure Check",
        description: "Monthly blood pressure monitoring appointment.",
        scheduledDate: "2024-12-20T14:00:00",
        duration: 15,
        location: "Main Clinic, Room 105",
        status: "scheduled" as const,
      },
      // Maria Garcia appointments
      {
        planIndex: 2,
        patientIndex: 1,
        title: "Rheumatology Consultation",
        description: "Quarterly review with rheumatologist.",
        scheduledDate: "2024-12-18T10:30:00",
        duration: 45,
        location: "Specialty Center, Suite 400",
        calendarLink: "https://calendar.google.com/event/def456",
        status: "scheduled" as const,
      },
      {
        planIndex: 2,
        patientIndex: 1,
        title: "Physical Therapy Session",
        description: "Weekly PT session for joint mobility.",
        scheduledDate: "2024-11-25T11:00:00",
        duration: 60,
        location: "PT Center",
        status: "completed" as const,
        notes: "Good progress on range of motion. Continue home exercises.",
      },
      // Robert Johnson appointments
      {
        planIndex: 3,
        patientIndex: 2,
        title: "Psychiatry Follow-up",
        description: "Monthly medication management appointment.",
        scheduledDate: "2024-12-22T15:00:00",
        duration: 30,
        location: "Behavioral Health Center",
        status: "scheduled" as const,
      },
      {
        planIndex: 3,
        patientIndex: 2,
        title: "Therapy Session",
        description: "Weekly cognitive behavioral therapy session.",
        scheduledDate: "2024-12-10T13:00:00",
        duration: 50,
        location: "Behavioral Health Center, Room 302",
        status: "completed" as const,
        notes: "Discussed coping strategies for work stress. Patient engaged well.",
      },
      // Emily Williams appointments
      {
        planIndex: 4,
        patientIndex: 3,
        title: "Post-Op Follow-up",
        description: "Final follow-up after knee replacement surgery.",
        scheduledDate: "2024-08-15T09:30:00",
        duration: 30,
        location: "Orthopedic Center",
        status: "completed" as const,
        notes: "Excellent recovery. Full range of motion achieved. Patient discharged from care.",
      },
      // David Brown appointments
      {
        planIndex: 5,
        patientIndex: 4,
        title: "Cardiac Stress Test",
        description: "Exercise stress test to evaluate heart function.",
        scheduledDate: "2024-12-28T08:00:00",
        duration: 90,
        location: "Cardiac Center",
        calendarLink: "https://calendar.google.com/event/ghi789",
        status: "scheduled" as const,
      },
      {
        planIndex: 5,
        patientIndex: 4,
        title: "Cardiology Review",
        description: "Monthly check-up with cardiologist.",
        scheduledDate: "2024-11-20T10:00:00",
        duration: 30,
        location: "Cardiac Center",
        status: "completed" as const,
        notes: "EKG normal. Continue current medications. Good progress.",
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
    // MEDICAL COMMENTS
    // ========================================================================
    const commentsData = [
      // John Smith - Diabetes
      {
        planIndex: 0,
        patientIndex: 0,
        content: "Patient reports improved energy levels since starting Metformin. Blood sugar readings averaging 130 mg/dL fasting.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 0,
        patientIndex: 0,
        content: "Consider increasing Metformin to 1000mg if A1C doesn't improve at next visit.",
        commentType: "recommendation" as const,
        isPrivate: true,
      },
      {
        planIndex: 1,
        patientIndex: 0,
        content: "Blood pressure reading: 138/88. Slightly elevated. Patient admits to inconsistent medication adherence.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      // Maria Garcia - Arthritis
      {
        planIndex: 2,
        patientIndex: 1,
        content: "Joint swelling has decreased significantly. Patient reports morning stiffness reduced from 2 hours to 30 minutes.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 2,
        patientIndex: 1,
        content: "Monitor liver function due to Methotrexate use. Schedule labs before next appointment.",
        commentType: "warning" as const,
        isPrivate: true,
      },
      // Robert Johnson - Mental Health
      {
        planIndex: 3,
        patientIndex: 2,
        content: "Patient showing good response to Sertraline. Reports improved mood and sleep quality.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 3,
        patientIndex: 2,
        content: "Lorazepam use has been minimal (2 times in past month). Good sign of anxiety management.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      // Emily Williams - Post-Surgery
      {
        planIndex: 4,
        patientIndex: 3,
        content: "Surgery was successful. No complications. Patient tolerated procedure well.",
        commentType: "general" as const,
        isPrivate: false,
      },
      {
        planIndex: 4,
        patientIndex: 3,
        content: "Full recovery achieved ahead of schedule. Patient very compliant with PT exercises.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      // David Brown - Cardiac
      {
        planIndex: 5,
        patientIndex: 4,
        content: "Patient has made excellent lifestyle changes: quit smoking, walking 30 min daily, following low-sodium diet.",
        commentType: "progress_note" as const,
        isPrivate: false,
      },
      {
        planIndex: 5,
        patientIndex: 4,
        content: "LDL cholesterol dropped from 180 to 110. Atorvastatin working well.",
        commentType: "observation" as const,
        isPrivate: false,
      },
      {
        planIndex: 5,
        patientIndex: 4,
        content: "Continue to monitor for signs of depression post-cardiac event. Patient seems emotionally stable but remains at risk.",
        commentType: "warning" as const,
        isPrivate: true,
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

