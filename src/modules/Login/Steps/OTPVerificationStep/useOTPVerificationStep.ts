import { sendOTPToPhoneNumber, verifyOtp } from "@telephotos/services";
import {
    LOGIN_OTP_SESSION_ID_KEY,
    LOGIN_PHONE_NUMBER_KEY,
} from "@telephotos/utils/constants";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const RESEND_COUNTDOWN_SECONDS = 60;
const MIN_OTP_LENGTH = 5;
const MAX_OTP_LENGTH = 8;

// Telegram rate-limits sign-ins with FLOOD_WAIT (HTTP 420), e.g.
// "A wait of 81392 seconds is required (caused by auth.SignIn)"
const getFloodWaitSeconds = (err: any): number | null => {
  const message: string = err?.response?.data?.message ?? "";
  const match = message.match(/wait of (\d+) seconds/i);
  if (match) return Number(match[1]);
  return err?.response?.status === 420 ? 0 : null;
};

const formatWait = (seconds: number): string => {
  if (seconds <= 0) return "a while";
  const totalMinutes = Math.ceil(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  return minutes === 0 ? `${hours} h` : `${hours} h ${minutes} min`;
};

export const useOTPVerificationStep = (isActive: boolean) => {
  const [otpCode, setOtpCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(RESEND_COUNTDOWN_SECONDS);
  const otpInputRef = useRef<HTMLInputElement | null>(null);
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);
  const router = useRouter(); // ✅ app router navigation

  // This step is mounted (hidden) from the start, so read the phone number and
  // restart the countdown only once the user actually reaches it.
  useEffect(() => {
    if (!isActive) return;
    setPhoneNumber(sessionStorage.getItem(LOGIN_PHONE_NUMBER_KEY));
    setCountdown(RESEND_COUNTDOWN_SECONDS);
    setTimeout(() => otpInputRef.current?.focus(), 100);
  }, [isActive]);

  useEffect(() => {
    if (!isActive || countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [isActive, countdown]);

  // Keeps digits only, so pasted codes like "123 456" or "Code: 12345" work too
  const handleOtpChange = (value: string) => {
    setOtpCode(value.replace(/\D/g, "").slice(0, MAX_OTP_LENGTH));
    setError("");
  };

  const handleOtpSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const code = otpCode;

    // Telegram codes are 5 or 6 digits depending on the account, so no fixed length
    if (code.length < MIN_OTP_LENGTH) {
      setError("Please enter the complete code from Telegram");
      return;
    }

    const phoneCodeHash = typeof window !== 'undefined' ? sessionStorage.getItem(LOGIN_OTP_SESSION_ID_KEY) : null;
    const syncPhoneNumber = typeof window !== 'undefined' ? sessionStorage.getItem(LOGIN_PHONE_NUMBER_KEY) : null;
    const finalPhoneNumber = syncPhoneNumber || phoneNumber;

    if (!finalPhoneNumber) {
      setError("Session expired or missing phone number. Please refresh and try again.");
      return;
    }

    try {
      setIsLoading(true);
      const response = await verifyOtp({
        otp: code,
        phoneCodeHash: phoneCodeHash!,
        phoneNumber: finalPhoneNumber,
      });

      // Clear existing cookies first, then set new ones
      document.cookie =
        "telephotos_access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      document.cookie =
        "telephotos_refresh_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

      // Set new tokens in cookies
      document.cookie = `telephotos_access_token=${
        response.data.accessToken
      }; path=/; max-age=${7 * 24 * 60 * 60}; samesite=lax`;
      document.cookie = `telephotos_refresh_token=${
        response.data.refreshToken
      }; path=/; max-age=${40 * 24 * 60 * 60}; samesite=lax`;

      router.push("/dashboard");
    } catch (err: any) {
      const waitSeconds = getFloodWaitSeconds(err);
      setError(
        waitSeconds !== null
          ? `Too many login attempts. Telegram has paused logins for this number — try again in ${formatWait(waitSeconds)}.`
          : "Please enter valid OTP."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    const finalPhoneNumber =
      sessionStorage.getItem(LOGIN_PHONE_NUMBER_KEY) || phoneNumber;

    if (!finalPhoneNumber) {
      setError("Session expired or missing phone number. Please refresh and try again.");
      return;
    }

    setOtpCode("");
    setError("");

    try {
      setIsResending(true);
      const { data } = await sendOTPToPhoneNumber(finalPhoneNumber);
      // The previous phoneCodeHash is invalidated by a new code
      sessionStorage.setItem(
        LOGIN_OTP_SESSION_ID_KEY,
        data.phoneCodeHash.phoneCodeHash
      );
      setCountdown(RESEND_COUNTDOWN_SECONDS);
      setTimeout(() => otpInputRef.current?.focus(), 100);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to resend code. Please try again."
      );
    } finally {
      setIsResending(false);
    }
  };

  return {
    otpCode,
    isLoading,
    isResending,
    error,
    countdown,
    otpInputRef,
    handleOtpChange,
    handleOtpSubmit,
    handleResendCode,
    phoneNumber,
  };
};
