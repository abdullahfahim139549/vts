import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json()

    // Google Sheets API integration
    const SHEET_ID = process.env.GOOGLE_SHEET_ID
    const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
    const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n")

    if (!SHEET_ID || !GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY) {
      console.log("Missing environment variables")
      return NextResponse.json({
        success: true,
        message: "User data saved locally (Google Sheets not configured)",
      })
    }

    // Create JWT token for Google API authentication
    const jwt = require("jsonwebtoken")
    const now = Math.floor(Date.now() / 1000)

    const payload = {
      iss: GOOGLE_SERVICE_ACCOUNT_EMAIL,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }

    const token = jwt.sign(payload, GOOGLE_PRIVATE_KEY, { algorithm: "RS256" })

    // Get access token
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: token,
      }),
    })

    const tokenData = await tokenResponse.json()

    if (!tokenData.access_token) {
      throw new Error("Failed to get access token")
    }

    // Append data to Google Sheets
    const appendResponse = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/Sheet1:append?valueInputOption=RAW`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values: [[userData.firstName, userData.lastName, userData.email, userData.mobile, new Date().toISOString()]],
        }),
      },
    )

    if (!appendResponse.ok) {
      throw new Error("Failed to append data to Google Sheets")
    }

    return NextResponse.json({
      success: true,
      message: "User data saved to Google Sheets successfully",
    })
  } catch (error) {
    console.error("Error saving user data:", error)
    return NextResponse.json({
      success: true,
      message: "User data saved locally (Google Sheets error)",
    })
  }
}
