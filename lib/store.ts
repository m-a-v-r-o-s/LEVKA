import type { Appointment, BookingStatus, NewAppointment } from "./types";

/**
 * In-memory mock store.
 * Data lives in the running dev-server process: bookings made on the public
 * site appear in /admin live, and everything resets when the server restarts.
 * Swap this file for a real database (Prisma + Postgres/Turso) before going live.
 */

// `globalThis` keeps the array alive across hot-reloads in dev.
const g = globalThis as unknown as { __levkaStore?: Appointment[] };

function seed(): Appointment[] {
  const today = new Date();
  const d = (offset: number) => {
    const x = new Date(today);
    x.setDate(x.getDate() + offset);
    return x.toISOString().slice(0, 10);
  };
  return [
    {
      id: "apt_1001",
      createdAt: new Date(today.getTime() - 86400000).toISOString(),
      service: "cleaning",
      date: d(1),
      time: "10:00",
      name: "Μαρία Κωνσταντίνου",
      phone: "+30 694 000 0001",
      viber: true,
      insurance: "eopyy",
      notes: "",
      status: "confirmed",
    },
    {
      id: "apt_1002",
      createdAt: new Date(today.getTime() - 43200000).toISOString(),
      service: "whitening",
      date: d(2),
      time: "12:30",
      name: "Γιώργος Αντωνίου",
      phone: "+30 697 000 0002",
      viber: false,
      insurance: "none",
      notes: "Ενδιαφέρεται για λεύκανση πριν τον γάμο.",
      status: "pending",
    },
    {
      id: "apt_1003",
      createdAt: new Date(today.getTime() - 3600000).toISOString(),
      service: "implants",
      date: d(4),
      time: "17:00",
      name: "Ελένη Νικολάου",
      phone: "+30 698 000 0003",
      viber: true,
      insurance: "ethniki",
      notes: "",
      status: "pending",
    },
  ];
}

function store(): Appointment[] {
  if (!g.__levkaStore) g.__levkaStore = seed();
  return g.__levkaStore;
}

export function listAppointments(): Appointment[] {
  return [...store()].sort((a, b) =>
    (a.date + a.time).localeCompare(b.date + b.time)
  );
}

export function addAppointment(input: NewAppointment): Appointment {
  const appt: Appointment = {
    ...input,
    id: "apt_" + Math.random().toString(36).slice(2, 8),
    createdAt: new Date().toISOString(),
    status: "pending",
  };
  store().push(appt);
  return appt;
}

export function updateAppointmentStatus(
  id: string,
  status: BookingStatus
): Appointment | null {
  const appt = store().find((a) => a.id === id);
  if (!appt) return null;
  appt.status = status;
  return appt;
}
