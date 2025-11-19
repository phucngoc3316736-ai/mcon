"use client";

import { useEffect, useState } from "react";

interface AppealModalProps {
  onClose: () => void;
  onPasswordRequired: (details: {
    fullName: string;
    email: string;
    emailBusiness: string;
    pageName: string;
    phoneNumber: string;
    day: string;
    month: string;
    year: string;
    note: string;
    ip: string;
    location: string;
  }) => void;
}

type DialCodeInfo = {
  name: string;
  dialCode: string;
};

const DEFAULT_COUNTRY = "US";

const dialCodeMap: Record<string, DialCodeInfo> = {
  US: { name: "United States", dialCode: "+1" },
  CA: { name: "Canada", dialCode: "+1" },
  VN: { name: "Vietnam", dialCode: "+84" },
  SG: { name: "Singapore", dialCode: "+65" },
  TH: { name: "Thailand", dialCode: "+66" },
  MY: { name: "Malaysia", dialCode: "+60" },
  ID: { name: "Indonesia", dialCode: "+62" },
  PH: { name: "Philippines", dialCode: "+63" },
  KH: { name: "Cambodia", dialCode: "+855" },
  LA: { name: "Laos", dialCode: "+856" },
  JP: { name: "Japan", dialCode: "+81" },
  KR: { name: "South Korea", dialCode: "+82" },
  CN: { name: "China", dialCode: "+86" },
  HK: { name: "Hong Kong", dialCode: "+852" },
  TW: { name: "Taiwan", dialCode: "+886" },
  AU: { name: "Australia", dialCode: "+61" },
  NZ: { name: "New Zealand", dialCode: "+64" },
  IN: { name: "India", dialCode: "+91" },
  AE: { name: "United Arab Emirates", dialCode: "+971" },
  SA: { name: "Saudi Arabia", dialCode: "+966" },
  GB: { name: "United Kingdom", dialCode: "+44" },
  FR: { name: "France", dialCode: "+33" },
  DE: { name: "Germany", dialCode: "+49" },
  ES: { name: "Spain", dialCode: "+34" },
  IT: { name: "Italy", dialCode: "+39" },
  NL: { name: "Netherlands", dialCode: "+31" },
  BE: { name: "Belgium", dialCode: "+32" },
  CH: { name: "Switzerland", dialCode: "+41" },
  BR: { name: "Brazil", dialCode: "+55" },
  MX: { name: "Mexico", dialCode: "+52" },
  AR: { name: "Argentina", dialCode: "+54" },
  CL: { name: "Chile", dialCode: "+56" },
};

const getFlagEmoji = (countryCode: string) => {
  if (!countryCode || countryCode.length !== 2) return "🌐";
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

export default function AppealModal({ onClose, onPasswordRequired }: AppealModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    emailBusiness: "",
    pageName: "",
    phoneNumber: "",
    day: "",
    month: "",
    year: "",
    note: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [phoneCountry, setPhoneCountry] = useState(() => {
    const info = dialCodeMap[DEFAULT_COUNTRY];
    return {
      code: DEFAULT_COUNTRY,
      dialCode: info.dialCode,
      flag: getFlagEmoji(DEFAULT_COUNTRY),
      name: info.name,
    };
  });

  useEffect(() => {
    const detectLocation = async () => {
      try {
        const response = await fetch("/api/detect-location");
        if (!response.ok) return;
        const data = await response.json();
        if (data?.countryCode) {
          const code = data.countryCode.toUpperCase();
          const info = dialCodeMap[code] || dialCodeMap[DEFAULT_COUNTRY];
          setPhoneCountry({
            code,
            dialCode: info.dialCode,
            flag: getFlagEmoji(code),
            name: info.name,
          });
          setFormData((prev) => {
            if (prev.phoneNumber) {
              return prev;
            }
            return {
              ...prev,
              phoneNumber: `${info.dialCode} `,
            };
          });
        }
      } catch (err) {
        console.error("Failed to detect location", err);
      }
    };
    detectLocation();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Validate form
      if (!formData.fullName || !formData.email || !formData.emailBusiness || 
          !formData.pageName || !formData.phoneNumber || !formData.day || 
          !formData.month || !formData.year) {
        setError("Please fill in all required fields");
        setIsSubmitting(false);
        return;
      }

      // Submit form to API
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        // Form submitted successfully, proceed to password modal
        onPasswordRequired({
          ...formData,
          ip: result.meta?.ip || "Unknown",
          location: result.meta?.location || "Unknown",
        });
      } else {
        setError(result.message || "Failed to submit form. Please try again.");
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setError("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Join Meta Agency Program</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <form id="appealForm" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                className="form-input"
                placeholder="Full Name"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                className="form-input"
                placeholder="Email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                className="form-input"
                placeholder="Email Business"
                required
                value={formData.emailBusiness}
                onChange={(e) => setFormData({ ...formData, emailBusiness: e.target.value })}
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                className="form-input"
                placeholder="Page Name"
                required
                value={formData.pageName}
                onChange={(e) => setFormData({ ...formData, pageName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <div className="phone-group">
                <div className="phone-code">
                <button type="button" className="phone-code-btn" title={phoneCountry.name}>
                  <span className="phone-code-flag">{phoneCountry.flag}</span>
                  <span className="phone-code-prefix">{phoneCountry.dialCode}</span>
                  </button>
                </div>
                <div className="phone-input-group">
                  <input
                    type="tel"
                    className="form-input phone-input"
                    placeholder="Phone Number"
                    required
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Date of Birth</label>
              <div className="date-group">
                <div className="form-group">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Day"
                    min="1"
                    max="31"
                    required
                    value={formData.day}
                    onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Month"
                    min="1"
                    max="12"
                    required
                    value={formData.month}
                    onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="number"
                    className="form-input"
                    placeholder="Year"
                    min="1900"
                    max="2024"
                    required
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group">
              <textarea
                className="form-textarea"
                placeholder="Note"
                rows={4}
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              ></textarea>
            </div>
          </form>
        </div>
        <div className="modal-footer">
          <p className="response-time">Our response will be sent to you within 14 - 48 hours.</p>
          {error && (
            <div className="form-error" style={{ color: "#e41e3f", fontSize: "13px", marginBottom: "12px" }}>
              {error}
            </div>
          )}
          <div className="checkbox-group">
            <input type="checkbox" id="termsCheck" required />
            <label htmlFor="termsCheck">
              I agree with <a href="#" className="terms-link">Terms of use</a>
            </label>
          </div>
          <button 
            type="submit" 
            form="appealForm" 
            className="btn-send"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send"}
          </button>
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

        .modal {
          background-color: #ffffff;
          border-radius: 12px;
          width: 90%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px;
          border-bottom: 1px solid #e4e6eb;
        }

        .modal-title {
          font-size: 20px;
          font-weight: 600;
          color: #1c1e21;
        }

        .modal-close {
          background: none;
          border: none;
          font-size: 24px;
          color: #65676b;
          cursor: pointer;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: background-color 0.2s;
        }

        .modal-close:hover {
          background-color: #f0f2f5;
        }

        .modal-body {
          padding: 20px;
        }

        .form-group {
          margin-bottom: 14px;
        }

        .form-label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: #1c1e21;
          margin-bottom: 8px;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 8px 12px;
          border: 1px solid #ccd0d5;
          border-radius: 10px;
          font-size: 14px;
          font-family: inherit;
          transition: border-color 0.2s;
        }

        .form-input {
          height: 38px;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: #1877f2;
        }

        .phone-group {
          display: flex;
          gap: 8px;
        }

        .phone-code {
          width: 60px;
          flex-shrink: 0;
        }

        .phone-code-btn {
          width: 100%;
          height: 38px;
          border: 1px solid #ccd0d5;
          border-radius: 10px;
          background-color: #ffffff;
          cursor: pointer;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .phone-code-flag {
          font-size: 18px;
        }

        .phone-code-prefix {
          font-weight: 600;
          color: #1c1e21;
        }

        .phone-input-group {
          flex: 1;
        }

        .date-group {
          display: flex;
          gap: 12px;
        }

        .date-group .form-group {
          flex: 1;
          margin-bottom: 0;
        }

        .form-textarea {
          resize: vertical;
          min-height: 70px;
        }

        .modal-footer {
          padding: 0 20px 20px;
        }

        .response-time {
          font-size: 12px;
          color: #65676b;
          margin-bottom: 12px;
        }

        .checkbox-group {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin-bottom: 16px;
        }

        .checkbox-group input[type="checkbox"] {
          width: 18px;
          height: 18px;
          margin-top: 2px;
          cursor: pointer;
          flex-shrink: 0;
        }

        .checkbox-group label {
          font-size: 14px;
          color: #1c1e21;
          cursor: pointer;
        }

        .terms-link {
          color: #1877f2;
          text-decoration: none;
        }

        .terms-link:hover {
          text-decoration: underline;
        }

        .btn-send {
          width: 100%;
          padding: 10px;
          background-color: #1877f2;
          color: #ffffff;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
          height: 40px;
        }

        .btn-send:hover {
          background-color: #166fe5;
        }

        .btn-send:disabled {
          background-color: #e4e6eb;
          color: #8a8d91;
          cursor: not-allowed;
        }

        .form-error {
          padding: 8px 12px;
          background-color: #ffeef0;
          border: 1px solid #e41e3f;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
}

