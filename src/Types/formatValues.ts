export type FormValues = {
  fullName: string;
  email: string;      // HTML inputs devuelven string → lo convertimos
  motivo: string;             // type="date" → string "YYYY-MM-DD"
  telefono: string;
  startDate: string;             // "YYYY-MM-DD"
  endDate: string;               // "YYYY-MM-DD"
};