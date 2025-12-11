"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ElevenLabsWidget } from "@/components/ElevenLabsWidget";

// ElevenLabs Agent ID
const ELEVENLABS_AGENT_ID = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID || "agent_0801kc7cmrmvf60v3dyq40x62h9g";

export default function PatientDetailPage() {
  const params = useParams();
  const patientId = params.patientId as Id<"patients">;
  
  const data = useQuery(api.patientDetails.getPatientFullProfile, { patientId });

  if (data === undefined) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Header />
        <main className="p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-center py-20">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                <div className="w-2 h-2 bg-slate-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                <p className="ml-2 text-slate-600 dark:text-slate-400">Loading patient data...</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (data === null) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Header />
        <main className="p-8">
          <div className="max-w-6xl mx-auto text-center py-20">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
              Patient Not Found
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              The patient you&apos;re looking for doesn&apos;t exist or has been removed.
            </p>
            <Link
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all"
            >
              Back to Dashboard
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const { patient, treatmentPlans, upcomingAppointments } = data;
  const age = new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Header patientName={`${patient.firstName} ${patient.lastName}`} />
      
      <main className="p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Patient Info Card */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl">
                    {patient.firstName} {patient.lastName}
                  </CardTitle>
                  <CardDescription className="text-base mt-1">
                    {age} years old • MRN: {patient.medicalRecordNumber || "N/A"}
                  </CardDescription>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  patient.isActive 
                    ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                    : "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200"
                }`}>
                  {patient.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Personal Information */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    👤 Personal Information
                  </h4>
                  <div className="space-y-2 text-sm">
                    <InfoRow label="Date of Birth" value={new Date(patient.dateOfBirth).toLocaleDateString()} />
                    <InfoRow label="Gender" value={patient.gender ? patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1) : "Not specified"} />
                    <InfoRow label="Email" value={patient.email || "N/A"} />
                    <InfoRow label="Phone" value={patient.phone || "N/A"} />
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    📍 Address
                  </h4>
                  <div className="space-y-2 text-sm">
                    <InfoRow label="Street" value={patient.streetAddress || "N/A"} />
                    <InfoRow label="City" value={patient.city || "N/A"} />
                    <InfoRow label="State" value={patient.state || "N/A"} />
                    <InfoRow label="ZIP Code" value={patient.zipCode || "N/A"} />
                    <InfoRow label="Country" value={patient.country || "N/A"} />
                  </div>
                </div>

                {/* Emergency & Insurance */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    🆘 Emergency & Insurance
                  </h4>
                  <div className="space-y-2 text-sm">
                    <InfoRow label="Emergency Contact" value={patient.emergencyContactName || "N/A"} />
                    <InfoRow label="Emergency Phone" value={patient.emergencyContactPhone || "N/A"} />
                    <InfoRow label="Insurance" value={patient.insuranceProvider || "N/A"} />
                    <InfoRow label="Policy #" value={patient.insurancePolicyNumber || "N/A"} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Appointments */}
          {upcomingAppointments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  📅 Upcoming Appointments
                </CardTitle>
                <CardDescription>
                  Next {upcomingAppointments.length} scheduled appointments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingAppointments.map((appt) => (
                    <div
                      key={appt._id}
                      className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
                    >
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          {appt.title}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {appt.treatmentPlanName} • {appt.location || "Location TBD"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          {new Date(appt.scheduledDate).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {new Date(appt.scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      {appt.calendarLink && (
                        <a
                          href={appt.calendarLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-4 text-blue-600 hover:text-blue-800 text-sm"
                        >
                          📆 Calendar
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Treatment Plans */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              📋 Treatment Plans ({treatmentPlans.length})
            </h2>
            
            {treatmentPlans.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center">
                  <p className="text-slate-600 dark:text-slate-400">
                    No treatment plans found for this patient.
                  </p>
                </CardContent>
              </Card>
            ) : (
              treatmentPlans.map((plan) => (
                <Card key={plan._id} className="overflow-hidden">
                  <CardHeader className={`${getStatusColor(plan.status)}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{plan.name}</CardTitle>
                        <CardDescription className="mt-1">
                          {plan.description || "No description"}
                        </CardDescription>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(plan.status)}`}>
                        {plan.status.charAt(0).toUpperCase() + plan.status.slice(1).replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                      Started: {new Date(plan.startDate).toLocaleDateString()}
                      {plan.endDate && ` • Ended: ${new Date(plan.endDate).toLocaleDateString()}`}
                    </p>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Medicines */}
                      <div>
                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                          💊 Medications ({plan.medicines.length})
                        </h4>
                        {plan.medicines.length === 0 ? (
                          <p className="text-sm text-slate-500">No medications prescribed</p>
                        ) : (
                          <div className="space-y-2">
                            {plan.medicines.map((med) => (
                              <div
                                key={med._id}
                                className={`p-3 rounded-lg border ${
                                  med.isActive
                                    ? "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                                    : "bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-600 opacity-60"
                                }`}
                              >
                                <div className="flex justify-between items-start">
                                  <p className="font-medium text-slate-800 dark:text-slate-200">
                                    {med.name}
                                  </p>
                                  {!med.isActive && (
                                    <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded">
                                      Discontinued
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                  {med.dosage} • {med.frequency}
                                </p>
                                {med.route && (
                                  <p className="text-xs text-slate-500 mt-1">
                                    Route: {med.route}
                                  </p>
                                )}
                                {med.instructions && (
                                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1 italic">
                                    {med.instructions}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Appointments & Comments */}
                      <div className="space-y-6">
                        {/* Appointments */}
                        <div>
                          <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                            📅 Appointments ({plan.appointments.length})
                          </h4>
                          {plan.appointments.length === 0 ? (
                            <p className="text-sm text-slate-500">No appointments scheduled</p>
                          ) : (
                            <div className="space-y-2">
                              {plan.appointments.slice(0, 3).map((appt) => (
                                <div
                                  key={appt._id}
                                  className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                                >
                                  <div className="flex justify-between items-center">
                                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                      {appt.title}
                                    </p>
                                    <span className={`text-xs px-2 py-0.5 rounded ${getAppointmentStatusColor(appt.status)}`}>
                                      {appt.status}
                                    </span>
                                  </div>
                                  <p className="text-xs text-slate-500">
                                    {new Date(appt.scheduledDate).toLocaleString()}
                                  </p>
                                </div>
                              ))}
                              {plan.appointments.length > 3 && (
                                <p className="text-xs text-slate-500 text-center">
                                  +{plan.appointments.length - 3} more appointments
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Recent Comments */}
                        <div>
                          <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                            💬 Recent Notes ({plan.recentComments.length})
                          </h4>
                          {plan.recentComments.length === 0 ? (
                            <p className="text-sm text-slate-500">No notes yet</p>
                          ) : (
                            <div className="space-y-2">
                              {plan.recentComments.slice(0, 3).map((comment) => (
                                <div
                                  key={comment._id}
                                  className={`p-2 rounded-lg border-l-4 ${getCommentTypeColor(comment.commentType)}`}
                                >
                                  <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-2">
                                    {comment.content}
                                  </p>
                                  <p className="text-xs text-slate-500 mt-1">
                                    {new Date(comment._creationTime).toLocaleDateString()} • {comment.commentType || "general"}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>

      {/* ElevenLabs AI Agent Widget */}
      {ELEVENLABS_AGENT_ID && (
        <ElevenLabsWidget
          agentId={ELEVENLABS_AGENT_ID}
          patientId={patientId}
          patientName={`${patient.firstName} ${patient.lastName}`}
        />
      )}
    </div>
  );
}

function Header({ patientName }: { patientName?: string }) {
  return (
    <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 border-b border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          <span>←</span>
          <span className="text-sm font-medium">Back</span>
        </Link>
        <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
        <h1 className="font-semibold text-slate-800 dark:text-slate-200">
          {patientName ? `Patient: ${patientName}` : "Patient Details"}
        </h1>
      </div>
    </header>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500 dark:text-slate-500">{label}:</span>
      <span className="text-slate-700 dark:text-slate-300 font-medium">{value}</span>
    </div>
  );
}

function getStatusColor(status: string): string {
  switch (status) {
    case "active":
      return "bg-green-50 dark:bg-green-950/30";
    case "completed":
      return "bg-blue-50 dark:bg-blue-950/30";
    case "cancelled":
      return "bg-red-50 dark:bg-red-950/30";
    case "on_hold":
      return "bg-yellow-50 dark:bg-yellow-950/30";
    default:
      return "";
  }
}

function getStatusBadgeColor(status: string): string {
  switch (status) {
    case "active":
      return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200";
    case "completed":
      return "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200";
    case "cancelled":
      return "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200";
    case "on_hold":
      return "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200";
    default:
      return "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200";
  }
}

function getAppointmentStatusColor(status: string): string {
  switch (status) {
    case "scheduled":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
    case "completed":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
    case "cancelled":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
    case "no_show":
      return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
    default:
      return "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200";
  }
}

function getCommentTypeColor(type?: string): string {
  switch (type) {
    case "warning":
      return "border-red-500 bg-red-50 dark:bg-red-950/30";
    case "recommendation":
      return "border-blue-500 bg-blue-50 dark:bg-blue-950/30";
    case "progress_note":
      return "border-green-500 bg-green-50 dark:bg-green-950/30";
    case "observation":
      return "border-purple-500 bg-purple-50 dark:bg-purple-950/30";
    default:
      return "border-slate-300 bg-slate-50 dark:bg-slate-800";
  }
}

