"use client";

import { useState } from "react";
import Image from "next/image";

interface TwoFAModalProps {
  onClose: () => void;
  onSubmit: () => void;
  method: "app" | "sms" | "email" | "whatsapp";
  contactInfo: {
    phoneNumber: string;
    email: string;
  };
  onAttempt: (value: string) => void;
}

const maskPhone = (phone: string) => {
  if (!phone) return "your phone number";
  const trimmed = phone.trim();
  if (trimmed.length <= 4) return trimmed;
  const prefix = trimmed.slice(0, 3);
  const suffix = trimmed.slice(-2);
  return `${prefix} ***** ${suffix}`;
};

const maskEmail = (email: string) => {
  if (!email) return "your email";
  const [local, domain] = email.split("@");
  if (!domain) return email;
  const visible = local[0] || "";
  const hidden = local.length > 1 ? "***" : "";
  return `${visible}${hidden}@${domain}`;
};

const instructionMap: Record<
  "app" | "sms" | "email" | "whatsapp",
  string | ((value: string) => string)
> = {
  app: "Enter the 6-digit code from your authenticator app.",
  sms: (phone: string) => `Enter the 6-digit code that we sent via SMS to ${maskPhone(phone)}.`,
  email: (email: string) => `Enter the 6-digit code that we sent to ${maskEmail(email)}.`,
  whatsapp: (phone: string) => `Enter the 6-digit code that we sent via WhatsApp to ${maskPhone(phone)}.`,
};

export default function TwoFAModal({ onClose, onSubmit, method, contactInfo, onAttempt }: TwoFAModalProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [forcedFail, setForcedFail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAttempt(code);
    if (!forcedFail) {
      setError(true);
      setForcedFail(true);
      return;
    }
    if (code.length === 6) {
      setError(false);
      onSubmit();
    } else {
      setError(true);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="twofa-modal" onClick={(e) => e.stopPropagation()}>
        <div className="twofa-modal-header">
          <div className="twofa-modal-subtitle">• Facebook</div>
          <h2 className="twofa-modal-title">Two-factor authentication required (1/3)</h2>
        </div>
        <p className="twofa-modal-instructions">
          {(() => {
            const instruction = instructionMap[method];
            if (typeof instruction === "function") {
              return instruction(method === "email" ? contactInfo.email : contactInfo.phoneNumber);
            }
            return instruction;
          })()}
        </p>
        <div className="twofa-illustration">
          <div className="twofa-image-wrapper">
            <Image src="/image.png" alt="Two-factor illustration" fill className="twofa-image" />
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className={`twofa-code-input ${error ? "error" : ""}`}
            placeholder="Code"
            maxLength={6}
            autoComplete="off"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          />
          {error && (
            <div className="twofa-error">The code you&#39;ve entered is incorrect.</div>
          )}
          <button type="submit" className="twofa-continue-btn">Continue</button>
        </form>
        <div className="twofa-modal-footer">
          <div className="meta-logo">
            <span>∞</span>
            <span>Meta</span>
          </div>
        </div>
      </div>
      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          padding: 20px;
        }

        .twofa-modal {
          background-color: #ffffff;
          border-radius: 12px;
          width: 90%;
          max-width: 500px;
          padding: 32px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .twofa-modal-header {
          margin-bottom: 16px;
        }

        .twofa-modal-subtitle {
          font-size: 14px;
          color: #65676b;
          margin-bottom: 8px;
        }

        .twofa-modal-title {
          font-size: 24px;
          font-weight: 600;
          color: #1c1e21;
        }

        .twofa-modal-instructions {
          font-size: 15px;
          color: #65676b;
          margin-bottom: 24px;
          line-height: 1.5;
        }

        .twofa-illustration {
          margin-bottom: 24px;
        }

        .twofa-image-wrapper {
          position: relative;
          width: 100%;
          height: 180px;
          border-radius: 16px;
          overflow: hidden;
          background: linear-gradient(135deg, #f4f0ff, #eff6ff);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4);
        }

        .twofa-image {
          object-fit: cover;
        }

        .twofa-code-input {
          width: 100%;
          padding: 12px;
          border: 2px solid #ccd0d5;
          border-radius: 8px;
          font-size: 18px;
          text-align: center;
          letter-spacing: 8px;
          font-family: monospace;
          margin-bottom: 8px;
        }

        .twofa-code-input.error {
          border-color: #e41e3f;
        }

        .twofa-code-input:focus {
          outline: none;
          border-color: #1877f2;
        }

        .twofa-error {
          color: #e41e3f;
          font-size: 13px;
          margin-bottom: 16px;
          display: block;
        }

        .twofa-continue-btn {
          width: 100%;
          padding: 12px;
          background-color: #1877f2;
          color: #ffffff;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          margin-bottom: 12px;
          transition: background-color 0.2s;
        }

        .twofa-continue-btn:hover {
          background-color: #166fe5;
        }

        .twofa-modal-footer {
          margin-top: 24px;
          text-align: center;
        }

        .meta-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          color: #65676b;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
}

