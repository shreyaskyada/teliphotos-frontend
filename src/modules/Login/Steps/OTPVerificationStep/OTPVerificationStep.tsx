"use client";

import { Button } from "@telephotos/ui";
import { Loader2, MessageSquare, RefreshCw } from "lucide-react";
import React from "react";
import { useOTPVerificationStep } from "./useOTPVerificationStep";

const OtpVerificationStep: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const {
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
  } = useOTPVerificationStep(isActive);

  return (
    <div>
      <div className="text-center mb-4">
        <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
          <MessageSquare className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Check your Telegram
        </h2>
        <p className="text-sm text-slate-300 mb-1">
          We've sent a login code to your Telegram account
        </p>
        <p className="text-sm text-slate-400">Code sent to {phoneNumber}</p>
      </div>

      <div className="space-y-4">
        <form onSubmit={handleOtpSubmit} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="otp-code"
              className="block text-sm font-medium text-slate-200 text-center"
            >
              Verification Code
            </label>
            <input
              id="otp-code"
              ref={otpInputRef}
              type="text"
              value={otpCode}
              onChange={(e) => handleOtpChange(e.target.value)}
              placeholder="Enter code"
              autoComplete="one-time-code"
              inputMode="numeric"
              className={`w-full h-12 px-4 text-center bg-white/5 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 text-xl font-bold tracking-[0.4em] text-white placeholder:text-slate-500 placeholder:tracking-normal placeholder:font-normal placeholder:text-base transition-all duration-300 ${
                error
                  ? "border-red-400/50"
                  : otpCode
                    ? "border-violet-500/50 bg-violet-500/10"
                    : "border-white/10"
              }`}
            />
            {error && (
              <p className="text-sm text-red-400 text-center mt-2">{error}</p>
            )}
          </div>

          <Button
            variant="gradient"
            className="space-x-3 py-4 px-6 w-full"
            type="submit"
            disabled={isLoading || !otpCode}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <span>Verify</span>
            )}
          </Button>
        </form>

        {/* Resend Code & Back Button */}
        <div className="text-center space-y-3">
          <p className="text-sm text-slate-400">Didn't receive the code?</p>
          {countdown > 0 ? (
            <p className="text-sm text-slate-500">
              Resend available in {countdown}s
            </p>
          ) : (
            <button
              onClick={handleResendCode}
              disabled={isResending}
              className="text-sm text-violet-400 hover:text-violet-300 font-medium flex items-center space-x-2 mx-auto disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isResending ? "animate-spin" : ""}`} />
              <span>{isResending ? "Sending..." : "Resend verification code"}</span>
            </button>
          )}

          <div className="pt-1">
            <Button
              variant="link"
              className="text-sm transition-colors text-slate-400 hover:text-white"
            >
              Use a different phone number
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpVerificationStep;
