"use server";

import axios from "axios";
import { cookies } from "next/headers";

export async function verifyOTP(
  phoneNumber: string | undefined,
  otp: string,
  phoneCodeHash: string
) {
  if (!phoneNumber || !otp) return { success: false, error: "Invalid input" };

  try {
    const response = await axios.post("http://localhost:5001/verify-otp", {
      phoneNumber,
      otp,
      phoneCodeHash,
    });

    const { accessToken, refreshToken } = response.data.data;

    // Store tokens securely in cookies
    (await cookies()).set("telephotos_access_token", accessToken, {
      httpOnly: true,
      secure: true,
    });
    (await cookies()).set("telephotos_refresh_token", refreshToken, {
      httpOnly: true,
      secure: true,
    });

    return { success: true };
  } catch (error) {
    console.error("OTP Verification Error:", error);
    return { success: false, error: "Invalid OTP" };
  }
}

export async function logout() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("telephotos_access_token")?.value;
  const baseURL = process.env.NEXT_PUBLIC_BASE_BACKEND_URL;

  // End the Telegram session and remove it from the server, not just the browser cookies.
  // Best effort: the user is logged out locally either way.
  if (accessToken && baseURL) {
    try {
      const response = await fetch(`${baseURL}/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
        body: "{}",
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) console.error(`Backend logout failed with HTTP ${response.status}`);
    } catch (error) {
      console.error("Backend logout failed:", error);
    }
  }

  cookieStore.delete("telephotos_access_token");
  cookieStore.delete("telephotos_refresh_token");
}
