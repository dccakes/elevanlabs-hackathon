import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

// Patient Monitoring System Schema
// Includes auth tables for user management and healthcare-specific tables
export default defineSchema({
  ...authTables,

  // Patients table - stores basic patient information
  patients: defineTable({
    firstName: v.string(),
    lastName: v.string(),
    dateOfBirth: v.string(), // ISO date string (YYYY-MM-DD)
    gender: v.optional(v.union(v.literal("male"), v.literal("female"), v.literal("other"))),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    // Address fields
    streetAddress: v.optional(v.string()),
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    zipCode: v.optional(v.string()),
    country: v.optional(v.string()),
    // Emergency contact
    emergencyContactName: v.optional(v.string()),
    emergencyContactPhone: v.optional(v.string()),
    // Medical identifiers
    medicalRecordNumber: v.optional(v.string()),
    insuranceProvider: v.optional(v.string()),
    insurancePolicyNumber: v.optional(v.string()),
    // Status
    isActive: v.boolean(),
  })
    .index("by_lastName", ["lastName"])
    .index("by_medicalRecordNumber", ["medicalRecordNumber"])
    .index("by_isActive", ["isActive"]),

  // Treatment Plans table - linked to a patient
  treatmentPlans: defineTable({
    patientId: v.id("patients"),
    name: v.string(), // e.g., "Diabetes Management Plan"
    description: v.optional(v.string()),
    startDate: v.string(), // ISO date string
    endDate: v.optional(v.string()), // ISO date string, optional for ongoing plans
    status: v.union(
      v.literal("active"),
      v.literal("completed"),
      v.literal("cancelled"),
      v.literal("on_hold")
    ),
    createdBy: v.id("users"), // User who created the plan
  })
    .index("by_patientId", ["patientId"])
    .index("by_status", ["status"])
    .index("by_patientId_and_status", ["patientId", "status"]),

  // Medicines table - linked to a treatment plan (one-to-many)
  medicines: defineTable({
    treatmentPlanId: v.id("treatmentPlans"),
    name: v.string(), // e.g., "Metformin"
    dosage: v.string(), // e.g., "500mg"
    frequency: v.string(), // e.g., "twice daily", "every 8 hours"
    route: v.optional(v.string()), // e.g., "oral", "injection", "topical"
    instructions: v.optional(v.string()), // e.g., "Take with food"
    startDate: v.string(), // ISO date string
    endDate: v.optional(v.string()), // ISO date string
    isActive: v.boolean(),
    prescribedBy: v.optional(v.id("users")), // User who prescribed
  })
    .index("by_treatmentPlanId", ["treatmentPlanId"])
    .index("by_treatmentPlanId_and_isActive", ["treatmentPlanId", "isActive"]),

  // Appointments table - linked to a treatment plan (one-to-many)
  appointments: defineTable({
    treatmentPlanId: v.id("treatmentPlans"),
    patientId: v.id("patients"), // Denormalized for easier querying
    title: v.string(), // e.g., "Follow-up Checkup"
    description: v.optional(v.string()),
    scheduledDate: v.string(), // ISO date-time string
    duration: v.optional(v.number()), // Duration in minutes
    location: v.optional(v.string()),
    calendarLink: v.optional(v.string()), // External calendar link (Google, Outlook, etc.)
    status: v.union(
      v.literal("scheduled"),
      v.literal("completed"),
      v.literal("cancelled"),
      v.literal("no_show")
    ),
    createdBy: v.id("users"), // User who created the appointment
    notes: v.optional(v.string()), // Post-appointment notes
  })
    .index("by_treatmentPlanId", ["treatmentPlanId"])
    .index("by_patientId", ["patientId"])
    .index("by_scheduledDate", ["scheduledDate"])
    .index("by_status", ["status"])
    .index("by_createdBy", ["createdBy"])
    .index("by_patientId_and_scheduledDate", ["patientId", "scheduledDate"]),

  // Medical Comments table - linked to a treatment plan (one-to-many)
  medicalComments: defineTable({
    treatmentPlanId: v.id("treatmentPlans"),
    patientId: v.id("patients"), // Denormalized for easier querying
    content: v.string(), // The actual comment/note
    commentType: v.optional(
      v.union(
        v.literal("progress_note"),
        v.literal("observation"),
        v.literal("recommendation"),
        v.literal("warning"),
        v.literal("general")
      )
    ),
    createdBy: v.id("users"), // User who made the comment
    isPrivate: v.optional(v.boolean()), // Whether visible only to medical staff
  })
    .index("by_treatmentPlanId", ["treatmentPlanId"])
    .index("by_patientId", ["patientId"])
    .index("by_createdBy", ["createdBy"])
    .index("by_commentType", ["commentType"]),
});
