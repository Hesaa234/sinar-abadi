// ============================================
// DOMAIN TYPES
// ============================================

export interface Reservation {
  id: string
  date: string           // ISO date: "2024-07-15"
  session_time: string   // "19:00:00"
  slot_number: number
  name: string
  phone: string
  address: string
  status: 'booked' | 'cancelled'
  created_at: string
  updated_at: string
}

export interface SlotInfo {
  slot_number: number
  is_booked: boolean
  reservation?: Pick<Reservation, 'name' | 'phone'>
}

export interface SessionInfo {
  time: string           // "19:00"
  label: string          // "Sesi 1 - 19:00"
  slots: SlotInfo[]
}

export interface ReservationFormData {
  name: string
  phone: string
  address: string
}

export interface CreateReservationPayload extends ReservationFormData {
  date: string
  session_time: string
  slot_number: number
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

// Sessions: 18:00 - 21:00 with 15min intervals = 13 sessions
export const SESSIONS: string[] = Array.from({ length: 12 }, (_, i) => {
  const totalMinutes = 18 * 60 + i * 15
  const h = Math.floor(totalMinutes / 60).toString().padStart(2, '0')
  const m = (totalMinutes % 60).toString().padStart(2, '0')
  return `${h}:${m}`
})

// 1 slot per session (each session can only be booked by 1 person)
export const SLOTS_PER_SESSION = 1