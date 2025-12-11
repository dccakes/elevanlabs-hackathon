"use client";

import { useConvexAuth, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import Link from "next/link";
import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md p-4 border-b border-slate-200 dark:border-slate-700 flex flex-row justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <h1 className="font-semibold text-slate-800 dark:text-slate-200 text-xl">
            🏥 Patient Monitoring System
          </h1>
        </div>
        <SignOutButton />
      </header>
      <main className="p-8 flex flex-col gap-8">
        <Content />
      </main>
    </>
  );
}

function SignOutButton() {
  const { isAuthenticated } = useConvexAuth();
  const { signOut } = useAuthActions();
  const router = useRouter();
  return (
    <>
      {isAuthenticated && (
        <button
          className="bg-slate-600 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
          onClick={() =>
            void signOut().then(() => {
              router.push("/signin");
            })
          }
        >
          Sign out
        </button>
      )}
    </>
  );
}

function Content() {
  const { isAuthenticated } = useConvexAuth();
  const patients = useQuery(api.patients.listActive);

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
          Welcome to Patient Monitoring
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          A comprehensive system for managing chronic disease patients and their treatment plans.
        </p>
        <Link
          href="/signin"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all"
        >
          Sign in to continue
        </Link>
      </div>
    );
  }

  if (patients === undefined) {
    return (
      <div className="mx-auto">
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
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      <div>
        <h2 className="font-bold text-2xl text-slate-800 dark:text-slate-200">
          Patient Dashboard
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Manage chronic disease patients and their treatment plans.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Active Patients"
          value={patients.length}
          icon="👥"
        />
        <StatCard
          title="Chronic Conditions"
          value="7+"
          icon="🩺"
          subtitle="Diabetes, Gout, COPD, etc."
        />
        <StatCard
          title="Treatment Plans"
          value="Active"
          icon="📋"
        />
      </div>

      <div className="h-px bg-slate-200 dark:bg-slate-700"></div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-xl text-slate-800 dark:text-slate-200">
            Active Patients
          </h2>
        </div>

        {patients.length === 0 ? (
          <div className="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center">
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              No patients found. Seed the database to get started.
            </p>
            <code className="text-sm bg-slate-200 dark:bg-slate-700 px-3 py-2 rounded-lg">
              npx convex run seed:seedDatabase {`'{"userId": "YOUR_USER_ID"}'`}
            </code>
          </div>
        ) : (
          <div className="grid gap-4">
            {patients.map((patient) => (
              <PatientCard key={patient._id} patient={patient} />
            ))}
          </div>
        )}
      </div>

      <div className="h-px bg-slate-200 dark:bg-slate-700"></div>

      <div className="flex flex-col gap-4">
        <h2 className="font-semibold text-xl text-slate-800 dark:text-slate-200">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <QuickActionCard title="Add Patient" icon="➕" href="#" />
          <QuickActionCard title="View Appointments" icon="📅" href="#" />
          <QuickActionCard title="Medications" icon="💊" href="#" />
          <QuickActionCard title="Reports" icon="📊" href="#" />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  subtitle,
}: {
  title: string;
  value: string | number;
  icon: string;
  subtitle?: string;
}) {
  return (
    <div className="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-400">{title}</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-500">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function PatientCard({
  patient,
}: {
  patient: {
    _id: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    email?: string;
    phone?: string;
    medicalRecordNumber?: string;
  };
}) {
  const age = new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear();
  
  return (
    <Link
      href={`/patient/${patient._id}`}
      className="block bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer group"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {patient.firstName} {patient.lastName}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {age} years old • MRN: {patient.medicalRecordNumber || "N/A"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-xs font-medium">
            Active
          </span>
          <span className="text-slate-400 group-hover:text-blue-500 transition-colors">→</span>
        </div>
      </div>
      <div className="mt-3 flex gap-4 text-sm text-slate-600 dark:text-slate-400">
        {patient.email && (
          <span className="flex items-center gap-1">
            📧 {patient.email}
          </span>
        )}
        {patient.phone && (
          <span className="flex items-center gap-1">
            📱 {patient.phone}
          </span>
        )}
      </div>
    </Link>
  );
}

function QuickActionCard({
  title,
  icon,
  href,
}: {
  title: string;
  icon: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="flex flex-col items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 p-5 rounded-xl border border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] cursor-pointer"
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {title}
      </span>
    </a>
  );
}
