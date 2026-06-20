export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Appointment {
  id: string;
  createdAt: string; // ISO
  service: string; // service key
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  name: string;
  phone: string;
  viber: boolean;
  insurance: string; // insurance key, e.g. "eopyy" | "none" | "ethniki"
  notes?: string;
  status: BookingStatus;
}

export type NewAppointment = Omit<Appointment, "id" | "createdAt" | "status">;
