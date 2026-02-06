import { NextResponse } from "next/server"

export async function GET() {
  const res = await fetch(
    "https://interview-api.si-techno.id/api/smart-inventory-dashboard",
    { cache: "no-store" }
  )

  const data = await res.json()

  return NextResponse.json(data)
}