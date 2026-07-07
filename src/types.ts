export interface UserAddress {
  id: string;
  fullName: string;
  mobile: string;
  house: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Specialty {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  specialtyId: string;
  experience: number;
  rating: number;
  reviewsCount: number;
  hospital: string;
  languages: string[];
  fee: number;
  availableToday: boolean;
  avatar: string;
  bio: string;
  education: string;
  availabilitySlots: string[];
}

export interface Hospital {
  id: string;
  name: string;
  distance: string;
  rating: number;
  specialties: string[];
  emergency: boolean;
  address: string;
  govBenefits: boolean;
  image: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  gender: string;
  bloodGroup: string;
  allergies: string;
  chronicConditions: string;
  medications: string;
  height?: string;
  weight?: string;
  phone?: string;
  email?: string;
  onboardingComplete?: boolean;
  abhaNumber?: string;
  abhaVerified?: boolean;
}

export interface TimelineRecord {
  id: string;
  date: string; // ISO format for easy sorting
  title: string;
  patientId: string;
  patientName: string;
  category: string;
  doctorName: string;
  details: string;
  attachments: string[];
  source: "HealthTribe" | "ABHA" | "Apollo" | "AIIMS" | "Care Hospitals" | "Uploaded PDF" | "Patient Upload";
  type: "Consultation" | "Prescription" | "Lab Report" | "Surgery" | "Medical Document" | "Vaccination" | "Health Checkup" | "Emergency" | "Triage";
  hospital?: string;
  specialty?: string;
  diagnosis?: string;
  aiSummary?: string;
}

export interface Medicine {
  id: string;
  name: string;
  strength: string;
  manufacturer: string;
  mrp: number;
  discount: number;
  rxRequired: boolean;
  category: string;
}

export interface LabTest {
  id: string;
  name: string;
  description: string;
  preparation: string;
  price: number;
  originalPrice: number;
  tags: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  patientName: string;
  date: string;
  time: string;
  status: "Upcoming" | "Completed" | "Cancelled";
  type: "In-Person" | "Video" | "Voice";
  fee: number;
  notes?: string;
}

export interface TriageResult {
  assessment: string;
  urgency: "RED" | "ORANGE" | "YELLOW" | "GREEN" | "BLUE";
  clinicalCategories: string[];
  followUpQuestions: string[];
  recommendations: string[];
  specialist: string;
  emergencyWarnings: string[];
  nearbyHospitalRecommendation: string;
  aiDoctorResponse: string;
}

export interface DietPlan {
  scientificRationale: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string;
}

export interface InteractionAlert {
  severity: "CRITICAL" | "MODERATE" | "WARNING";
  interaction: string;
  risk: string;
  advice: string;
}

export interface InteractionResponse {
  safe: boolean;
  alertsCount: number;
  alerts: InteractionAlert[];
}

export interface ReportAnalysis {
  summary: string;
  findings: Array<{
    marker: string;
    value: string;
    status: "High" | "Normal" | "Low";
    description: string;
  }>;
  concerns: string[];
  nextSteps: string[];
}

export interface AuditLog {
  id: string;
  action: string;
  timestamp: string;
  user: string;
  ip: string;
  details: string;
}

export interface AdminStats {
  usersCount: number;
  doctorsCount: number;
  hospitalsCount: number;
  appointmentsCount: number;
  medicineOrdersCount: number;
  labBookingsCount: number;
  totalRevenue: number;
  auditLogs: AuditLog[];
  appointments: Appointment[];
  familyMembers: FamilyMember[];
  medicalTimeline: TimelineRecord[];
}
