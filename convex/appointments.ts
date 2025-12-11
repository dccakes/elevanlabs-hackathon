import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Validators
const appointmentStatusValidator = v.union(
  v.literal("scheduled"),
  v.literal("completed"),
  v.literal("cancelled"),
  v.literal("no_show")
);

const appointmentValidator = v.object({
  _id: v.id("appointments"),
  _creationTime: v.number(),
  treatmentPlanId: v.id("treatmentPlans"),
  patientId: v.id("patients"),
  title: v.string(),
  description: v.optional(v.string()),
  scheduledDate: v.string(),
  duration: v.optional(v.number()),
  location: v.optional(v.string()),
  calendarLink: v.optional(v.string()),
  status: appointmentStatusValidator,
  createdBy: v.id("users"),
  notes: v.optional(v.string()),
});

// ============================================================================
// QUERIES
// ============================================================================

/**
 * Get a single appointment by ID
 */
export const getById = query({
  args: { appointmentId: v.id("appointments") },
  returns: v.union(appointmentValidator, v.null()),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.appointmentId);
  },
});

/**
 * List all appointments for a treatment plan
 */
export const listByTreatmentPlan = query({
  args: { treatmentPlanId: v.id("treatmentPlans") },
  returns: v.array(appointmentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("appointments")
      .withIndex("by_treatmentPlanId", (q) =>
        q.eq("treatmentPlanId", args.treatmentPlanId)
      )
      .collect();
  },
});

/**
 * List all appointments for a patient
 */
export const listByPatient = query({
  args: { patientId: v.id("patients") },
  returns: v.array(appointmentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("appointments")
      .withIndex("by_patientId", (q) => q.eq("patientId", args.patientId))
      .collect();
  },
});

/**
 * List appointments by status
 */
export const listByStatus = query({
  args: { status: appointmentStatusValidator },
  returns: v.array(appointmentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("appointments")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .collect();
  },
});

/**
 * List appointments created by a specific user
 */
export const listByCreator = query({
  args: { userId: v.id("users") },
  returns: v.array(appointmentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("appointments")
      .withIndex("by_createdBy", (q) => q.eq("createdBy", args.userId))
      .collect();
  },
});

/**
 * List upcoming appointments for a patient (sorted by date)
 */
export const listUpcomingByPatient = query({
  args: {
    patientId: v.id("patients"),
    fromDate: v.string(), // ISO date string to filter from
  },
  returns: v.array(appointmentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("appointments")
      .withIndex("by_patientId_and_scheduledDate", (q) =>
        q.eq("patientId", args.patientId).gte("scheduledDate", args.fromDate)
      )
      .collect();
  },
});

// ============================================================================
// MUTATIONS
// ============================================================================

/**
 * Create a new appointment
 */
export const create = mutation({
  args: {
    treatmentPlanId: v.id("treatmentPlans"),
    patientId: v.id("patients"),
    title: v.string(),
    description: v.optional(v.string()),
    scheduledDate: v.string(),
    duration: v.optional(v.number()),
    location: v.optional(v.string()),
    calendarLink: v.optional(v.string()),
    createdBy: v.id("users"),
  },
  returns: v.id("appointments"),
  handler: async (ctx, args) => {
    // Verify treatment plan exists
    const plan = await ctx.db.get(args.treatmentPlanId);
    if (!plan) {
      throw new Error("Treatment plan not found");
    }
    // Verify patient exists
    const patient = await ctx.db.get(args.patientId);
    if (!patient) {
      throw new Error("Patient not found");
    }
    // Verify user exists
    const user = await ctx.db.get(args.createdBy);
    if (!user) {
      throw new Error("User not found");
    }
    return await ctx.db.insert("appointments", {
      ...args,
      status: "scheduled",
    });
  },
});

/**
 * Update an appointment
 */
export const update = mutation({
  args: {
    appointmentId: v.id("appointments"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    scheduledDate: v.optional(v.string()),
    duration: v.optional(v.number()),
    location: v.optional(v.string()),
    calendarLink: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const { appointmentId, ...updates } = args;
    const appointment = await ctx.db.get(appointmentId);
    if (!appointment) {
      throw new Error("Appointment not found");
    }
    await ctx.db.patch(appointmentId, updates);
    return null;
  },
});

/**
 * Update appointment status
 */
export const updateStatus = mutation({
  args: {
    appointmentId: v.id("appointments"),
    status: appointmentStatusValidator,
    notes: v.optional(v.string()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const appointment = await ctx.db.get(args.appointmentId);
    if (!appointment) {
      throw new Error("Appointment not found");
    }
    const updates: { status: typeof args.status; notes?: string } = {
      status: args.status,
    };
    if (args.notes !== undefined) {
      updates.notes = args.notes;
    }
    await ctx.db.patch(args.appointmentId, updates);
    return null;
  },
});

/**
 * Cancel an appointment
 */
export const cancel = mutation({
  args: {
    appointmentId: v.id("appointments"),
    reason: v.optional(v.string()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const appointment = await ctx.db.get(args.appointmentId);
    if (!appointment) {
      throw new Error("Appointment not found");
    }
    await ctx.db.patch(args.appointmentId, {
      status: "cancelled",
      notes: args.reason
        ? `Cancelled: ${args.reason}`
        : appointment.notes,
    });
    return null;
  },
});

/**
 * Mark appointment as completed
 */
export const complete = mutation({
  args: {
    appointmentId: v.id("appointments"),
    notes: v.optional(v.string()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const appointment = await ctx.db.get(args.appointmentId);
    if (!appointment) {
      throw new Error("Appointment not found");
    }
    await ctx.db.patch(args.appointmentId, {
      status: "completed",
      notes: args.notes ?? appointment.notes,
    });
    return null;
  },
});

/**
 * Delete an appointment
 */
export const remove = mutation({
  args: { appointmentId: v.id("appointments") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const appointment = await ctx.db.get(args.appointmentId);
    if (!appointment) {
      throw new Error("Appointment not found");
    }
    await ctx.db.delete(args.appointmentId);
    return null;
  },
});

