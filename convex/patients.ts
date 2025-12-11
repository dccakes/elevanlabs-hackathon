import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// ============================================================================
// QUERIES
// ============================================================================

/**
 * Get a single patient by ID
 */
export const getById = query({
  args: { patientId: v.id("patients") },
  returns: v.union(
    v.object({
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
    v.null()
  ),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.patientId);
  },
});

/**
 * List all active patients
 */
export const listActive = query({
  args: {},
  returns: v.array(
    v.object({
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
    })
  ),
  handler: async (ctx) => {
    return await ctx.db
      .query("patients")
      .withIndex("by_isActive", (q) => q.eq("isActive", true))
      .collect();
  },
});

/**
 * List all patients (including inactive)
 */
export const listAll = query({
  args: {},
  returns: v.array(
    v.object({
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
    })
  ),
  handler: async (ctx) => {
    return await ctx.db.query("patients").collect();
  },
});

/**
 * Search patients by last name
 */
export const searchByLastName = query({
  args: { lastName: v.string() },
  returns: v.array(
    v.object({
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
    })
  ),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("patients")
      .withIndex("by_lastName", (q) => q.eq("lastName", args.lastName))
      .collect();
  },
});

// ============================================================================
// MUTATIONS
// ============================================================================

/**
 * Create a new patient
 */
export const create = mutation({
  args: {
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
  },
  returns: v.id("patients"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("patients", {
      ...args,
      isActive: true,
    });
  },
});

/**
 * Update an existing patient
 */
export const update = mutation({
  args: {
    patientId: v.id("patients"),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    dateOfBirth: v.optional(v.string()),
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
    isActive: v.optional(v.boolean()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const { patientId, ...updates } = args;
    const patient = await ctx.db.get(patientId);
    if (!patient) {
      throw new Error("Patient not found");
    }
    await ctx.db.patch(patientId, updates);
    return null;
  },
});

/**
 * Soft delete a patient (set isActive to false)
 */
export const deactivate = mutation({
  args: { patientId: v.id("patients") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const patient = await ctx.db.get(args.patientId);
    if (!patient) {
      throw new Error("Patient not found");
    }
    await ctx.db.patch(args.patientId, { isActive: false });
    return null;
  },
});

/**
 * Reactivate a patient
 */
export const reactivate = mutation({
  args: { patientId: v.id("patients") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const patient = await ctx.db.get(args.patientId);
    if (!patient) {
      throw new Error("Patient not found");
    }
    await ctx.db.patch(args.patientId, { isActive: true });
    return null;
  },
});

/**
 * Permanently delete a patient (use with caution)
 */
export const remove = mutation({
  args: { patientId: v.id("patients") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const patient = await ctx.db.get(args.patientId);
    if (!patient) {
      throw new Error("Patient not found");
    }
    await ctx.db.delete(args.patientId);
    return null;
  },
});

