import { query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Get a patient with all their treatment plans and medicines in one query.
 * Returns a comprehensive view of the patient's chronic disease management.
 */
export const getPatientWithTreatmentPlans = query({
  args: { patientId: v.id("patients") },
  returns: v.union(
    v.object({
      patient: v.object({
        _id: v.id("patients"),
        _creationTime: v.number(),
        firstName: v.string(),
        lastName: v.string(),
        dateOfBirth: v.string(),
        gender: v.optional(v.union(v.literal("male"), v.literal("female"), v.literal("other"))),
        email: v.optional(v.string()),
        phone: v.optional(v.string()),
        streetAddress: v.optional(v.string()),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        zipCode: v.optional(v.string()),
        country: v.optional(v.string()),
        emergencyContactName: v.optional(v.string()),
        emergencyContactPhone: v.optional(v.string()),
        medicalRecordNumber: v.optional(v.string()),
        insuranceProvider: v.optional(v.string()),
        insurancePolicyNumber: v.optional(v.string()),
        isActive: v.boolean(),
      }),
      treatmentPlans: v.array(
        v.object({
          _id: v.id("treatmentPlans"),
          _creationTime: v.number(),
          patientId: v.id("patients"),
          name: v.string(),
          description: v.optional(v.string()),
          startDate: v.string(),
          endDate: v.optional(v.string()),
          status: v.union(
            v.literal("active"),
            v.literal("completed"),
            v.literal("cancelled"),
            v.literal("on_hold")
          ),
          createdBy: v.id("users"),
          medicines: v.array(
            v.object({
              _id: v.id("medicines"),
              _creationTime: v.number(),
              treatmentPlanId: v.id("treatmentPlans"),
              name: v.string(),
              dosage: v.string(),
              frequency: v.string(),
              route: v.optional(v.string()),
              instructions: v.optional(v.string()),
              startDate: v.string(),
              endDate: v.optional(v.string()),
              isActive: v.boolean(),
              prescribedBy: v.optional(v.id("users")),
            })
          ),
        })
      ),
    }),
    v.null()
  ),
  handler: async (ctx, args) => {
    // Get the patient
    const patient = await ctx.db.get(args.patientId);
    if (!patient) {
      return null;
    }

    // Get all treatment plans for this patient
    const treatmentPlans = await ctx.db
      .query("treatmentPlans")
      .withIndex("by_patientId", (q) => q.eq("patientId", args.patientId))
      .collect();

    // For each treatment plan, get the medicines
    const treatmentPlansWithMedicines = await Promise.all(
      treatmentPlans.map(async (plan) => {
        const medicines = await ctx.db
          .query("medicines")
          .withIndex("by_treatmentPlanId", (q) => q.eq("treatmentPlanId", plan._id))
          .collect();

        return {
          ...plan,
          medicines,
        };
      })
    );

    return {
      patient,
      treatmentPlans: treatmentPlansWithMedicines,
    };
  },
});

/**
 * Get a patient with ONLY active treatment plans and active medicines.
 * Useful for current medication lists and active care plans.
 */
export const getPatientActiveTreatments = query({
  args: { patientId: v.id("patients") },
  returns: v.union(
    v.object({
      patient: v.object({
        _id: v.id("patients"),
        _creationTime: v.number(),
        firstName: v.string(),
        lastName: v.string(),
        dateOfBirth: v.string(),
        gender: v.optional(v.union(v.literal("male"), v.literal("female"), v.literal("other"))),
        email: v.optional(v.string()),
        phone: v.optional(v.string()),
        medicalRecordNumber: v.optional(v.string()),
        isActive: v.boolean(),
      }),
      activeTreatmentPlans: v.array(
        v.object({
          _id: v.id("treatmentPlans"),
          _creationTime: v.number(),
          name: v.string(),
          description: v.optional(v.string()),
          startDate: v.string(),
          status: v.literal("active"),
          activeMedicines: v.array(
            v.object({
              _id: v.id("medicines"),
              name: v.string(),
              dosage: v.string(),
              frequency: v.string(),
              route: v.optional(v.string()),
              instructions: v.optional(v.string()),
            })
          ),
        })
      ),
      // Flattened list of all active medications across all plans
      allActiveMedications: v.array(
        v.object({
          _id: v.id("medicines"),
          treatmentPlanName: v.string(),
          name: v.string(),
          dosage: v.string(),
          frequency: v.string(),
          route: v.optional(v.string()),
          instructions: v.optional(v.string()),
        })
      ),
    }),
    v.null()
  ),
  handler: async (ctx, args) => {
    // Get the patient
    const patient = await ctx.db.get(args.patientId);
    if (!patient) {
      return null;
    }

    // Get only active treatment plans
    const activePlans = await ctx.db
      .query("treatmentPlans")
      .withIndex("by_patientId_and_status", (q) =>
        q.eq("patientId", args.patientId).eq("status", "active")
      )
      .collect();

    // For each active plan, get only active medicines
    const allActiveMedications: Array<{
      _id: typeof activePlans[0]["_id"] extends infer T ? T : never;
      treatmentPlanName: string;
      name: string;
      dosage: string;
      frequency: string;
      route?: string;
      instructions?: string;
    }> = [];

    const activeTreatmentPlans = await Promise.all(
      activePlans.map(async (plan) => {
        const activeMedicines = await ctx.db
          .query("medicines")
          .withIndex("by_treatmentPlanId_and_isActive", (q) =>
            q.eq("treatmentPlanId", plan._id).eq("isActive", true)
          )
          .collect();

        // Add to flattened list
        for (const med of activeMedicines) {
          allActiveMedications.push({
            _id: med._id,
            treatmentPlanName: plan.name,
            name: med.name,
            dosage: med.dosage,
            frequency: med.frequency,
            route: med.route,
            instructions: med.instructions,
          });
        }

        return {
          _id: plan._id,
          _creationTime: plan._creationTime,
          name: plan.name,
          description: plan.description,
          startDate: plan.startDate,
          status: plan.status as "active",
          activeMedicines: activeMedicines.map((med) => ({
            _id: med._id,
            name: med.name,
            dosage: med.dosage,
            frequency: med.frequency,
            route: med.route,
            instructions: med.instructions,
          })),
        };
      })
    );

    return {
      patient: {
        _id: patient._id,
        _creationTime: patient._creationTime,
        firstName: patient.firstName,
        lastName: patient.lastName,
        dateOfBirth: patient.dateOfBirth,
        gender: patient.gender,
        email: patient.email,
        phone: patient.phone,
        medicalRecordNumber: patient.medicalRecordNumber,
        isActive: patient.isActive,
      },
      activeTreatmentPlans,
      allActiveMedications,
    };
  },
});

/**
 * Get a complete patient profile including treatment plans, medicines, 
 * appointments, and medical comments.
 */
export const getPatientFullProfile = query({
  args: { patientId: v.id("patients") },
  returns: v.union(
    v.object({
      patient: v.object({
        _id: v.id("patients"),
        _creationTime: v.number(),
        firstName: v.string(),
        lastName: v.string(),
        dateOfBirth: v.string(),
        gender: v.optional(v.union(v.literal("male"), v.literal("female"), v.literal("other"))),
        email: v.optional(v.string()),
        phone: v.optional(v.string()),
        streetAddress: v.optional(v.string()),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        zipCode: v.optional(v.string()),
        country: v.optional(v.string()),
        emergencyContactName: v.optional(v.string()),
        emergencyContactPhone: v.optional(v.string()),
        medicalRecordNumber: v.optional(v.string()),
        insuranceProvider: v.optional(v.string()),
        insurancePolicyNumber: v.optional(v.string()),
        isActive: v.boolean(),
      }),
      treatmentPlans: v.array(
        v.object({
          _id: v.id("treatmentPlans"),
          _creationTime: v.number(),
          name: v.string(),
          description: v.optional(v.string()),
          startDate: v.string(),
          endDate: v.optional(v.string()),
          status: v.union(
            v.literal("active"),
            v.literal("completed"),
            v.literal("cancelled"),
            v.literal("on_hold")
          ),
          medicines: v.array(
            v.object({
              _id: v.id("medicines"),
              name: v.string(),
              dosage: v.string(),
              frequency: v.string(),
              route: v.optional(v.string()),
              instructions: v.optional(v.string()),
              isActive: v.boolean(),
            })
          ),
          appointments: v.array(
            v.object({
              _id: v.id("appointments"),
              title: v.string(),
              scheduledDate: v.string(),
              status: v.union(
                v.literal("scheduled"),
                v.literal("completed"),
                v.literal("cancelled"),
                v.literal("no_show")
              ),
              location: v.optional(v.string()),
              calendarLink: v.optional(v.string()),
            })
          ),
          recentComments: v.array(
            v.object({
              _id: v.id("medicalComments"),
              _creationTime: v.number(),
              content: v.string(),
              commentType: v.optional(
                v.union(
                  v.literal("progress_note"),
                  v.literal("observation"),
                  v.literal("recommendation"),
                  v.literal("warning"),
                  v.literal("general")
                )
              ),
            })
          ),
        })
      ),
      upcomingAppointments: v.array(
        v.object({
          _id: v.id("appointments"),
          treatmentPlanName: v.string(),
          title: v.string(),
          scheduledDate: v.string(),
          location: v.optional(v.string()),
          calendarLink: v.optional(v.string()),
        })
      ),
    }),
    v.null()
  ),
  handler: async (ctx, args) => {
    // Get the patient
    const patient = await ctx.db.get(args.patientId);
    if (!patient) {
      return null;
    }

    // Get all treatment plans
    const treatmentPlans = await ctx.db
      .query("treatmentPlans")
      .withIndex("by_patientId", (q) => q.eq("patientId", args.patientId))
      .collect();

    const now = new Date().toISOString();
    const upcomingAppointments: Array<{
      _id: typeof treatmentPlans[0]["_id"] extends infer T ? T : never;
      treatmentPlanName: string;
      title: string;
      scheduledDate: string;
      location?: string;
      calendarLink?: string;
    }> = [];

    // Build comprehensive treatment plan data
    const treatmentPlansWithDetails = await Promise.all(
      treatmentPlans.map(async (plan) => {
        // Get medicines for this plan
        const medicines = await ctx.db
          .query("medicines")
          .withIndex("by_treatmentPlanId", (q) => q.eq("treatmentPlanId", plan._id))
          .collect();

        // Get appointments for this plan
        const appointments = await ctx.db
          .query("appointments")
          .withIndex("by_treatmentPlanId", (q) => q.eq("treatmentPlanId", plan._id))
          .collect();

        // Collect upcoming appointments
        for (const appt of appointments) {
          if (appt.status === "scheduled" && appt.scheduledDate >= now) {
            upcomingAppointments.push({
              _id: appt._id,
              treatmentPlanName: plan.name,
              title: appt.title,
              scheduledDate: appt.scheduledDate,
              location: appt.location,
              calendarLink: appt.calendarLink,
            });
          }
        }

        // Get recent comments (last 5)
        const comments = await ctx.db
          .query("medicalComments")
          .withIndex("by_treatmentPlanId", (q) => q.eq("treatmentPlanId", plan._id))
          .order("desc")
          .take(5);

        return {
          _id: plan._id,
          _creationTime: plan._creationTime,
          name: plan.name,
          description: plan.description,
          startDate: plan.startDate,
          endDate: plan.endDate,
          status: plan.status,
          medicines: medicines.map((med) => ({
            _id: med._id,
            name: med.name,
            dosage: med.dosage,
            frequency: med.frequency,
            route: med.route,
            instructions: med.instructions,
            isActive: med.isActive,
          })),
          appointments: appointments.map((appt) => ({
            _id: appt._id,
            title: appt.title,
            scheduledDate: appt.scheduledDate,
            status: appt.status,
            location: appt.location,
            calendarLink: appt.calendarLink,
          })),
          recentComments: comments.map((c) => ({
            _id: c._id,
            _creationTime: c._creationTime,
            content: c.content,
            commentType: c.commentType,
          })),
        };
      })
    );

    // Sort upcoming appointments by date
    upcomingAppointments.sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate));

    return {
      patient,
      treatmentPlans: treatmentPlansWithDetails,
      upcomingAppointments: upcomingAppointments.slice(0, 10), // Limit to next 10 appointments
    };
  },
});

