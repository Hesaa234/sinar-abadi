import { google } from 'googleapis'
import { Reservation } from '@/types'
import { format } from 'date-fns'
import { id as localeId } from 'date-fns/locale'

const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID!

function getAuth() {
  return new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })
}

// Tab name per bulan: "2024-07", "2024-08", dst.
function getTabName(dateStr: string): string {
  const date = new Date(dateStr)
  return format(date, 'yyyy-MM', { locale: localeId })
}

const HEADERS = [
  'ID', 'Tanggal', 'Hari', 'Sesi', 'Slot', 'Nama', 'No. Telepon', 'Alamat', 'Status', 'Dibuat'
]

async function ensureTab(sheets: ReturnType<typeof google.sheets>, tabName: string) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId: SPREADSHEET_ID })
  const exists = meta.data.sheets?.some(s => s.properties?.title === tabName)

  if (!exists) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId: SPREADSHEET_ID,
      requestBody: {
        requests: [{
          addSheet: { properties: { title: tabName } }
        }]
      }
    })
    // Write header row
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${tabName}!A1`,
      valueInputOption: 'RAW',
      requestBody: { values: [HEADERS] }
    })
  }
}

export async function appendReservationToSheet(reservation: Reservation): Promise<void> {
  try {
    const auth = getAuth()
    const sheets = google.sheets({ version: 'v4', auth })
    const tabName = getTabName(reservation.date)

    await ensureTab(sheets, tabName)

    const date = new Date(reservation.date)
    const dayName = format(date, 'EEEE', { locale: localeId })
    const formattedDate = format(date, 'dd/MM/yyyy')

    const row = [
      reservation.id,
      formattedDate,
      dayName,
      reservation.session_time.slice(0, 5),
      reservation.slot_number,
      reservation.name,
      reservation.phone,
      reservation.address,
      reservation.status,
      format(new Date(reservation.created_at), 'dd/MM/yyyy HH:mm')
    ]

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${tabName}!A1`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: { values: [row] }
    })
  } catch (err) {
    console.error('[GoogleSheets] Failed to append reservation:', err)
    // Non-fatal: DB write succeeded, log the error but don't throw
  }
}

export function getSpreadsheetUrl(): string {
  return `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/edit`
}
