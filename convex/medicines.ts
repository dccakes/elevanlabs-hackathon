import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Validator for medicine object
const medicineValidator = v.object({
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
});

// ============================================================================
// QUERIES
// ============================================================================

/**
 * Get a single medicine by ID
 */
export const getById = query({
  args: { medicineId: v.id("medicines") },
  returns: v.union(medicineValidator, v.null()),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.medicineId);
  },
});

/**
 * List all medicines for a treatment plan
 */
export const listByTreatmentPlan = query({
  args: { treatmentPlanId: v.id("treatmentPlans") },
  returns: v.array(medicineValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("medicines")
      .withIndex("by_treatmentPlanId", (q) =>
        q.eq("treatmentPlanId", args.treatmentPlanId)
      )
      .collect();
  },
});

/**
 * List active medicines for a treatment plan
 */
export const listActiveByTreatmentPlan = query({
  args: { treatmentPlanId: v.id("treatmentPlans") },
  returns: v.array(medicineValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("medicines")
      .withIndex("by_treatmentPlanId_and_isActive", (q) =>
        q.eq("treatmentPlanId", args.treatmentPlanId).eq("isActive", true)
      )
      .collect();
  },
});

// ============================================================================
// MUTATIONS
// ============================================================================

/**
 * Add a new medicine to a treatment plan
 */
export const create = mutation({
  args: {
    treatmentPlanId: v.id("treatmentPlans"),
    name: v.string(),
    dosage: v.string(),
    frequency: v.string(),
    route: v.optional(v.string()),
    instructions: v.optional(v.string()),
    startDate: v.string(),
    endDate: v.optional(v.string()),
    prescribedBy: v.optional(v.id("users")),
  },
  returns: v.id("medicines"),
  handler: async (ctx, args) => {
    // Verify treatment plan exists
    const plan = await ctx.db.get(args.treatmentPlanId);
    if (!plan) {
      throw new Error("Treatment plan not found");
    }
    // Verify prescriber exists if provided
    if (args.prescribedBy) {
      const user = await ctx.db.get(args.prescribedBy);
      if (!user) {
        throw new Error("Prescriber user not found");
      }
    }
    return await ctx.db.insert("medicines", {
      ...args,
      isActive: true,
    });
  },
});

/**
 * Update a medicine
 */
export const update = mutation({
  args: {
    medicineId: v.id("medicines"),
    name: v.optional(v.string()),
    dosage: v.optional(v.string()),
    frequency: v.optional(v.string()),
    route: v.optional(v.string()),
    instructions: v.optional(v.string()),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    isActive: v.optional(v.boolean()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const { medicineId, ...updates } = args;
    const medicine = await ctx.db.get(medicineId);
    if (!medicine) {
      throw new Error("Medicine not found");
    }
    await ctx.db.patch(medicineId, updates);
    return null;
  },
});

/**
 * Deactivate a medicine (stop prescription)
 */
export const deactivate = mutation({
  args: {
    medicineId: v.id("medicines"),
    endDate: v.optional(v.string()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const medicine = await ctx.db.get(args.medicineId);
    if (!medicine) {
      throw new Error("Medicine not found");
    }
    await ctx.db.patch(args.medicineId, {
      isActive: false,
      endDate: args.endDate ?? new Date().toISOString().split("T")[0],
    });
    return null;
  },
});

/**
 * Reactivate a medicine
 */
export const reactivate = mutation({
  args: { medicineId: v.id("medicines") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const medicine = await ctx.db.get(args.medicineId);
    if (!medicine) {
      throw new Error("Medicine not found");
    }
    await ctx.db.patch(args.medicineId, {
      isActive: true,
      endDate: undefined,
    });
    return null;
  },
});

/**
 * Delete a medicine record
 */
export const remove = mutation({
  args: { medicineId: v.id("medicines") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const medicine = await ctx.db.get(args.medicineId);
    if (!medicine) {
      throw new Error("Medicine not found");
    }
    await ctx.db.delete(args.medicineId);
    return null;
  },
});

