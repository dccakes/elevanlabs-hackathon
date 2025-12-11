/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as appointments from "../appointments.js";
import type * as auth from "../auth.js";
import type * as http from "../http.js";
import type * as medicalComments from "../medicalComments.js";
import type * as medicines from "../medicines.js";
import type * as patientDetails from "../patientDetails.js";
import type * as patients from "../patients.js";
import type * as seed from "../seed.js";
import type * as treatmentPlans from "../treatmentPlans.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  appointments: typeof appointments;
  auth: typeof auth;
  http: typeof http;
  medicalComments: typeof medicalComments;
  medicines: typeof medicines;
  patientDetails: typeof patientDetails;
  patients: typeof patients;
  seed: typeof seed;
  treatmentPlans: typeof treatmentPlans;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
