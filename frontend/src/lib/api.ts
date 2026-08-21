// // src/lib/api.ts
// import Cookies from "js-cookie";

// /* =========================
//    CONFIG
// ========================= */
// const API_BASE_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// /* =========================
//    SHARED TYPES
// ========================= */
// export type Json = string | number | boolean | null | JsonObject | Json[];
// export type JsonObject = { [key: string]: Json };


// type RequestBody = JsonObject | FormData;

// export interface ApiResponse<T> {
//   success: boolean;
//   data?: T;
//   error?: string;
// }

// export type Role = "PATIENT";

// export type MedicationStatus = "ACTIVE" | "PAUSED" | "STOPPED";

// export type OrderStatus =
//   | "PENDING"
//   | "ACCEPTED"
//   | "REJECTED"
//   | "COMPLETED"
//   | "CANCELLED";

// export type NotificationType = "SYSTEM" | "ORDER" | "MESSAGE";

// /* =========================
//    AUTH TYPES
// ========================= */
// export interface LoginResponse {
//   token: string;
// }

// /* =========================
//    ENTITY TYPES
// ========================= */
// export interface PatientProfile {
//   patient: {
//     id: number;
//     firstName: string;
//     lastName: string;
//     phone: string;
//     createdAt: string;
//     updatedAt?: string;
//   };
//   user: {
//     id: number;
//     username: string;
//     email: string;
//     role: Role;
//     isActive: boolean;
//     createdAt: string;
//     updatedAt?: string;
//   };
// }

// export interface MedicalInfo {
//   id: number;
//   patientId: number;
//   gender: "MALE" | "FEMALE";
//   birthDate: string;
//   height: number;
//   weight: number;
//   currentMedications?: string | null;
//   chronicMedications?: string | null;
//   chronicDiseases?: string | null;
//   allergies?: string | null;
// }

// export interface MedicationSchedule {
//   id: number;
//   time: string; // HH:mm
// }

// export interface PatientMedication {
//   id: number;
//   name: string;
//   dosage: string;
//   reason?: string | null;
//   notes?: string | null;
//   status: MedicationStatus;
//   schedules: MedicationSchedule[];
//   createdAt?: string;
//   updatedAt?: string;
// }

// export interface MedicationWarning {
//   severity: string;
//   warning: string;
//   withDrug: {
//     drugId: number;
//     drugName: string;
//     strength: string;
//     patientMedicationId: number;
//     patientMedicationName: string;
//   };
// }

// export interface CreateMedicationResponse {
//   medication: PatientMedication;
//   warnings: MedicationWarning[];
// }

// export interface Order {
//   id: number;
//   drugName: string;
//   quantity: number;
//   status: OrderStatus;
//   createdAt: string;
//   pharmacy: {
//     id: number;
//     name: string;
//     address: string;
//     phone: string;
//     latitude?: number | null;
//     longitude?: number | null;
//   };
//   prescriptionImage?: string | null;
// }

// export interface OcrScanResponse {
//   text: string;
//   language: string;
// }

// export interface PrescriptionScanResponse {
//   content: string;
//   translatedContent?: string | null;
// }

// export interface AiChatResponse {
//   answer: string;
// }

// export interface PublicDrug {
//   id: number;
//   name: string;
//   strength: string;
//   description?: string | null;

//   composition: string;
//   indications: string;
//   contraindications: string;
//   dosage: string;
//   warnings: string;
//   sideEffects: string;
//   interactions: string;
//   overdose: string;
// }

// /* =========================
//    DASHBOARD (PATIENT)
// ========================= */
// export interface PatientDashboard {
//   patient: {
//     id: number;
//     firstName: string;
//     lastName: string;
//     phone: string;
//   };
//   overview: {
//     medications: {
//       total: number;
//       active: number;
//       paused: number;
//       stopped: number;
//     };
//   };
// }

// /* =========================
//    NOTIFICATIONS (PATIENT)
// ========================= */
// export interface PatientNotification {
//   id: number;
//   type: NotificationType;
//   title: string;
//   message: string;
//   isRead: boolean;
//   createdAt: string;
// }

// /* =========================
//    SETTINGS (PATIENT)
// ========================= */
// export interface PatientSetting extends JsonObject {
//   key: string;
//   value: string;
// }

// /* =========================
//    API CLIENT
// ========================= */
// class ApiClient {
//   constructor(private baseUrl: string) {}

//   private async request<T>(
//     endpoint: string,
//     options: Omit<RequestInit, "body"> & { body?: RequestBody } = {}
//   ): Promise<ApiResponse<T>> {
//     const token = Cookies.get("token");

//     const headers: Record<string, string> = {
//       ...(options.headers as Record<string, string>),
//     };

//     // ✅ فقط ضع Content-Type JSON عندما يكون body = JSON
//     if (options.body && !(options.body instanceof FormData)) {
//       if (!headers["Content-Type"]) headers["Content-Type"] = "application/json";
//     }

//     if (token) {
//       headers.Authorization = `Bearer ${token}`;
//     }

//     const body =
//       options.body instanceof FormData
//         ? options.body
//         : options.body
//         ? JSON.stringify(options.body)
//         : undefined;

//     try {
//       const res = await fetch(`${this.baseUrl}${endpoint}`, {
//         ...options,
//         headers,
//         body,
//       });

//       if (res.status === 204) {
//         return { success: true };
//       }

//       const data = await res.json();

//       if (!res.ok) {
//         return {
//           success: false,
//           error: data?.error || data?.message || "Request failed",
//         };
//       }

//       // backend returns { success, data }
//       return data as ApiResponse<T>;
//     } catch (e: unknown) {
//       const message = e instanceof Error ? e.message : "Network error";
//       return { success: false, error: message };
//     }
//   }

//   get<T>(endpoint: string) {
//     return this.request<T>(endpoint, { method: "GET" });
//   }

//   post<T>(endpoint: string, body?: RequestBody) {
//     return this.request<T>(endpoint, { method: "POST", body });
//   }

//   put<T>(endpoint: string, body?: RequestBody) {
//     return this.request<T>(endpoint, { method: "PUT", body });
//   }

//   patch<T>(endpoint: string, body?: RequestBody) {
//     return this.request<T>(endpoint, { method: "PATCH", body });
//   }

//   delete<T>(endpoint: string) {
//     return this.request<T>(endpoint, { method: "DELETE" });
//   }
// }

// /* =========================
//    CLIENT INSTANCE
// ========================= */
// const patientApi = new ApiClient(`${API_BASE_URL}/api/patient`);

// /* =========================
//    AUTH
// ========================= */
// export const authApi = {
//   register: (payload: JsonObject) =>
//     patientApi.post<{ token: string }>("/register", payload),

//   login: (payload: JsonObject) => patientApi.post<LoginResponse>("/login", payload),
// };

// /* =========================
//    DASHBOARD
// ========================= */
// export const dashboardApi = {
//   get: () => patientApi.get<PatientDashboard>("/dashboard"),
// };

// /* =========================
//    PROFILE
// ========================= */
// export const profileApi = {
//   getProfile: () => patientApi.get<PatientProfile>("/profile"),

//   updateProfile: (payload: JsonObject) =>
//     patientApi.put<PatientProfile>("/profile", payload),
// };

// /* =========================
//    MEDICAL INFO (STEP 2)
// ========================= */
// export const medicalInfoApi = {
//   get: () => patientApi.get<MedicalInfo | null>("/medical-info"),

//   upsert: (payload: Partial<MedicalInfo>) =>
//     patientApi.put<MedicalInfo>("/medical-info", payload as unknown as JsonObject),
// };

// /* =========================
//    NOTIFICATIONS
// ========================= */
// export const notificationsApi = {
//   getAll: () => patientApi.get<PatientNotification[]>("/notifications"),

//   markAsRead: (id: number) =>
//     patientApi.patch(`/notifications/${id}/read`),
// };

// /* =========================
//    SETTINGS
// ========================= */
// export const settingsApi = {
//   get: () => patientApi.get<PatientSetting[]>("/settings"),

//   update: (settings: PatientSetting[]) =>
//     patientApi.put("/settings", { settings }),
// };

// /* =========================
//    PUBLIC DRUGS
// ========================= */
// export const publicDrugsApi = {
//   search: (query: string) =>
//     patientApi.get<PublicDrug[]>(`/../drugs?search=${encodeURIComponent(query)}`),

//   getById: (id: number) => patientApi.get<PublicDrug>(`/../drugs/${id}`),
// };

// /* =========================
//    MEDICATIONS
// ========================= */
// export const medicationsApi = {
//   getAll: () => patientApi.get<PatientMedication[]>("/medications"),

//   create: (payload: JsonObject) =>
//     patientApi.post<CreateMedicationResponse>("/medications", payload),

//   updateStatus: (id: number, status: MedicationStatus) =>
//     patientApi.put<PatientMedication>(`/medications/${id}/status`, { status }),

//   delete: (id: number) => patientApi.delete<void>(`/medications/${id}`),

//   addSchedule: (medicationId: number, time: string) =>
//     patientApi.post(`/medications/${medicationId}/schedules`, { time }),
// };

// /* =========================
//    MEDICATION LOG (TAKEN)
// ========================= */
// export const medicationLogApi = {
//   markTaken: (scheduleId: number) =>
//     patientApi.post(`/medication-logs/schedules/${scheduleId}/taken`),
// };

// /* =========================
//    ORDERS
// ========================= */
// export const ordersApi = {
//   getMyOrders: () => patientApi.get<Order[]>("/orders/my"),

//   create: (payload: JsonObject) => patientApi.post<Order>("/orders", payload),

//   cancel: (orderId: number) => patientApi.put(`/orders/${orderId}/cancel`),
// };

// /* =========================
//    OCR
// ========================= */
// export const ocrApi = {
//   scanImage: (file: File) => {
//     const formData = new FormData();
//     formData.append("image", file);
//     return patientApi.post<OcrScanResponse>("/../ocr/scan", formData);
//   },

//   scanPrescription: (file: File) => {
//     const formData = new FormData();
//     formData.append("image", file);
//     return patientApi.post<PrescriptionScanResponse>(
//       "/../ocr/prescription",
//       formData
//     );
//   },
// };

// /* =========================
//    AI ASSISTANT
// ========================= */
// export const aiApi = {
//   chat: (message: string) =>
//     patientApi.post<AiChatResponse>("/../ai/chat", { message }),

//   drugInteractionQuestion: (drugA: string, drugB: string) =>
//     patientApi.post<AiChatResponse>("/../ai/interactions", { drugA, drugB }),

//   analyzePrescriptionImage: (file: File) => {
//     const formData = new FormData();
//     formData.append("image", file);
//     return patientApi.post<AiChatResponse>(
//       "/../ai/prescription-analyze",
//       formData
//     );
//   },
// };

// /* =========================
//    SEARCH
// ========================= */
// export const searchApi = {
//   pharmaciesByDrug: (drugId: number) =>
//     patientApi.get(`/search/drugs/${drugId}/pharmacies`),

//   drugsByPharmacy: (pharmacyId: number) =>
//     patientApi.get(`/search/pharmacies/${pharmacyId}/drugs`),
// };

// /* =========================
//    INTERACTIONS
// ========================= */
// export const interactionsApi = {
//   between: (drugAId: number, drugBId: number) =>
//     patientApi.get(
//       `/interactions/between?drugAId=${drugAId}&drugBId=${drugBId}`
//     ),

//   withMyMeds: (drugId: number) =>
//     patientApi.get(`/interactions/with-my-meds?drugId=${drugId}`),
// };
