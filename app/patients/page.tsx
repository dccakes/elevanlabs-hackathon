"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PatientsPage() {
  const patients = useQuery(api.patients.listActive);

  if (patients === undefined) {
    return (
      <div className="p-8">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
          <div
            className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="w-2 h-2 bg-slate-600 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
          <p className="ml-2 text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-6">
          Patients
        </h1>

        {patients.length === 0 ? (
          <p className="text-slate-600 dark:text-slate-400">No active patients found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {patients.map((patient) => (
              <Card key={patient._id}>
                <CardHeader>
                  <CardTitle>
                    {patient.firstName} {patient.lastName}
                  </CardTitle>
                  <CardDescription>
                    DOB: {new Date(patient.dateOfBirth).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    {patient.email && (
                      <p className="text-slate-600 dark:text-slate-400">
                        <span className="font-medium">Email:</span> {patient.email}
                      </p>
                    )}
                    {patient.phone && (
                      <p className="text-slate-600 dark:text-slate-400">
                        <span className="font-medium">Phone:</span> {patient.phone}
                      </p>
                    )}
                    {patient.medicalRecordNumber && (
                      <p className="text-slate-600 dark:text-slate-400">
                        <span className="font-medium">MRN:</span> {patient.medicalRecordNumber}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
