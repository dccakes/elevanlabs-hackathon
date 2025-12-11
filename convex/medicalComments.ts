import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Validators
const commentTypeValidator = v.union(
  v.literal("progress_note"),
  v.literal("observation"),
  v.literal("recommendation"),
  v.literal("warning"),
  v.literal("general")
);

const medicalCommentValidator = v.object({
  _id: v.id("medicalComments"),
  _creationTime: v.number(),
  treatmentPlanId: v.id("treatmentPlans"),
  patientId: v.id("patients"),
  content: v.string(),
  commentType: v.optional(commentTypeValidator),
  createdBy: v.id("users"),
  isPrivate: v.optional(v.boolean()),
});

// ============================================================================
// QUERIES
// ============================================================================

/**
 * Get a single medical comment by ID
 */
export const getById = query({
  args: { commentId: v.id("medicalComments") },
  returns: v.union(medicalCommentValidator, v.null()),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.commentId);
  },
});

/**
 * List all comments for a treatment plan
 */
export const listByTreatmentPlan = query({
  args: { treatmentPlanId: v.id("treatmentPlans") },
  returns: v.array(medicalCommentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("medicalComments")
      .withIndex("by_treatmentPlanId", (q) =>
        q.eq("treatmentPlanId", args.treatmentPlanId)
      )
      .order("desc") // Most recent first
      .collect();
  },
});

/**
 * List all comments for a patient
 */
export const listByPatient = query({
  args: { patientId: v.id("patients") },
  returns: v.array(medicalCommentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("medicalComments")
      .withIndex("by_patientId", (q) => q.eq("patientId", args.patientId))
      .order("desc") // Most recent first
      .collect();
  },
});

/**
 * List comments by type for a treatment plan
 */
export const listByType = query({
  args: { commentType: commentTypeValidator },
  returns: v.array(medicalCommentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("medicalComments")
      .withIndex("by_commentType", (q) => q.eq("commentType", args.commentType))
      .order("desc")
      .collect();
  },
});

/**
 * List comments created by a specific user
 */
export const listByCreator = query({
  args: { userId: v.id("users") },
  returns: v.array(medicalCommentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("medicalComments")
      .withIndex("by_createdBy", (q) => q.eq("createdBy", args.userId))
      .order("desc")
      .collect();
  },
});

/**
 * List recent comments for a treatment plan (limited)
 */
export const listRecentByTreatmentPlan = query({
  args: {
    treatmentPlanId: v.id("treatmentPlans"),
    limit: v.number(),
  },
  returns: v.array(medicalCommentValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("medicalComments")
      .withIndex("by_treatmentPlanId", (q) =>
        q.eq("treatmentPlanId", args.treatmentPlanId)
      )
      .order("desc")
      .take(args.limit);
  },
});

// ============================================================================
// MUTATIONS
// ============================================================================

/**
 * Create a new medical comment
 */
export const create = mutation({
  args: {
    treatmentPlanId: v.id("treatmentPlans"),
    patientId: v.id("patients"),
    content: v.string(),
    commentType: v.optional(commentTypeValidator),
    createdBy: v.id("users"),
    isPrivate: v.optional(v.boolean()),
  },
  returns: v.id("medicalComments"),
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
    return await ctx.db.insert("medicalComments", {
      treatmentPlanId: args.treatmentPlanId,
      patientId: args.patientId,
      content: args.content,
      commentType: args.commentType ?? "general",
      createdBy: args.createdBy,
      isPrivate: args.isPrivate ?? false,
    });
  },
});

/**
 * Update a medical comment
 */
export const update = mutation({
  args: {
    commentId: v.id("medicalComments"),
    content: v.optional(v.string()),
    commentType: v.optional(commentTypeValidator),
    isPrivate: v.optional(v.boolean()),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const { commentId, ...updates } = args;
    const comment = await ctx.db.get(commentId);
    if (!comment) {
      throw new Error("Medical comment not found");
    }
    await ctx.db.patch(commentId, updates);
    return null;
  },
});

/**
 * Delete a medical comment
 */
export const remove = mutation({
  args: { commentId: v.id("medicalComments") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const comment = await ctx.db.get(args.commentId);
    if (!comment) {
      throw new Error("Medical comment not found");
    }
    await ctx.db.delete(args.commentId);
    return null;
  },
});

