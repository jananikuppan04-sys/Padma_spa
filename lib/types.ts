export type BookingStatus =
  | "pending"
  | "confirmed"
  | "checked_in"
  | "in_service"
  | "completed"
  | "cancelled"
  | "no_show";

export type Service = {
  id: string;
  name: string;
  category: string;
  duration: number;
  price: number;
  description: string;
  featured?: boolean;
};

export type Staff = {
  id: string;
  name: string;
  role: string;
  services: string[];
};

export type Booking = {
  id: string;
  reference: string;
  customerName: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceName: string;
  staffId: string;
  staffName: string;
  date: string;
  time: string;
  duration: number;
  total: number;
  deposit: number;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
};

export type BlockedDate = {
  id: string;
  date: string;
  reason: string;
  staffId?: string;
};
