"use server"

import { createClient } from "@/lib/supabase/server"

interface BookingData {
  name: string
  email: string
  phone?: string
  service?: string
  date?: string
  message?: string
}

export async function submitBooking(data: BookingData) {
  try {
    const supabase = await createClient()

    const { data: result, error } = await supabase.from("bookings").insert([data]).select()

    if (error) {
      console.error("[v0] Booking submission error:", error)
      return {
        success: false,
        error: error.message || "Failed to submit booking",
      }
    }

    return {
      success: true,
      data: result,
    }
  } catch (error) {
    console.error("[v0] Booking submission exception:", error)
    return {
      success: false,
      error: "An unexpected error occurred",
    }
  }
}
