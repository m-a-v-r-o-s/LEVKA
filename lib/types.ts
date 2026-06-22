export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Appointment {
  id: string;
  createdAt: string; // ISO
  service: string; // service key
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  name: string;
  phone: string;
  email?: string;
  viber: boolean;
  insurance: string; // insurance key, e.g. "eopyy" | "none" | "ethniki"
  notes?: string;
  status: BookingStatus;
}

export type NewAppointment = Omit<Appointment, "id" | "createdAt" | "status">;

// A manual block the dentist places on the calendar to mark themselves unavailable.
export interface Block {
  id: string;
  date: string; // YYYY-MM-DD
  allDay: boolean;
  start?: string; // HH:mm inclusive (when !allDay)
  end?: string; // HH:mm exclusive (when !allDay)
  createdAt: string; // ISO
}

export type NewBlock = Omit<Block, "id" | "createdAt">;
