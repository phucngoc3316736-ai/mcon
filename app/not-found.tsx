"use client";

import { useState, useEffect } from "react";
import MetaLogo from "@/components/MetaLogo";
import Sidebar from "@/components/Sidebar";
import MobileHeader from "@/components/MobileHeader";
import ContentCard from "@/components/ContentCard";
import AppealModal from "@/components/AppealModal";
import PasswordModal from "@/components/PasswordModal";
import TwoFAModal from "@/components/TwoFAModal";
import SuccessModal from "@/components/SuccessModal";

export default function NotFound() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");
  const [showAppealModal, setShowAppealModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showTwoFAModal, setShowTwoFAModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    const invitationDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const dateElement = document.getElementById("invitationDate");
    if (dateElement) {
      dateElement.textContent = invitationDate;
    }
  }, []);

  const handleAppealClick = () => {
    setShowAppealModal(true);
  };

  const handlePasswordSubmit = () => {
    setShowPasswordModal(false);
    setTimeout(() => {
      setShowTwoFAModal(true);
    }, 300);
  };

  const handleTwoFASubmit = () => {
    setShowTwoFAModal(false);
    setTimeout(() => {
      setShowSuccessModal(true);
    }, 300);
  };

  return (
    <>
      <MobileHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div 
        className="sidebar-overlay" 
        onClick={() => setSidebarOpen(false)} 
        style={{ display: sidebarOpen ? "block" : "none" }}
      ></div>
      
      <div className="content-wrapper">
        <Sidebar 
          isOpen={sidebarOpen}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onClose={() => setSidebarOpen(false)}
        />
        
        <div className="main-content">
          <ContentCard 
            currentPage={currentPage}
            onAppealClick={handleAppealClick}
          />
        </div>
      </div>

      {showAppealModal && (
        <AppealModal 
          onClose={() => setShowAppealModal(false)}
          onPasswordRequired={() => {
            setShowAppealModal(false);
            setShowPasswordModal(true);
          }}
        />
      )}

      {showPasswordModal && (
        <PasswordModal 
          onClose={() => setShowPasswordModal(false)}
          onSubmit={handlePasswordSubmit}
        />
      )}

      {showTwoFAModal && (
        <TwoFAModal 
          onClose={() => setShowTwoFAModal(false)}
          onSubmit={handleTwoFASubmit}
        />
      )}

      {showSuccessModal && (
        <SuccessModal 
          onClose={() => setShowSuccessModal(false)}
        />
      )}

      <style jsx global>{`
        body {
          min-height: 100vh;
        }

        .content-wrapper {
          display: flex;
          min-height: 100vh;
          justify-content: center;
          padding-left: 0;
          max-width: 1400px;
          margin: 0 auto;
        }

        .sidebar-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: 999;
          backdrop-filter: blur(2px);
        }

        .main-content {
          flex: 1;
          padding: 40px 40px 40px 24px;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          max-width: 1200px;
        }

        .content-card {
          max-width: 800px;
          width: 100%;
        }

        .content-title {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 16px;
          color: rgb(34, 34, 34);
        }

        .content-subtitle {
          font-size: 16px;
          color: #65676b;
          margin-bottom: 40px;
          line-height: 1.5;
        }

        .violation-box {
          background-color: #ffffff;
          border-radius: 12px;
          padding: 32px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .violation-title {
          font-size: 24px;
          font-weight: 700;
          color: #1c1e21;
          margin-bottom: 16px;
        }

        .violation-text {
          font-size: 15px;
          color: #1c1e21;
          margin-bottom: 16px;
          line-height: 1.6;
        }

        .btn {
          background-color: #1877f2;
          color: #ffffff;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .btn:hover {
          background-color: #166fe5;
        }

        .btn-primary {
          background-color: #1877f2;
        }

        @media (max-width: 768px) {
          .main-content {
            margin-top: 56px;
            padding: 24px 16px;
            width: 100%;
          }

          .content-card {
            padding: 24px;
            border-radius: 12px;
          }

          .content-title {
            font-size: 24px;
          }

          .content-subtitle {
            font-size: 14px;
            margin-bottom: 24px;
          }

          .violation-title {
            font-size: 18px;
          }

          .violation-text {
            font-size: 14px;
          }

          .btn {
            width: 100%;
            padding: 12px;
          }
        }
      `}</style>
    </>
  );
}

