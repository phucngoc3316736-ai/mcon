"use client";

import { useEffect } from "react";
import Image from "next/image";

interface ContentCardProps {
  currentPage: string;
  onAppealClick: () => void;
}

export default function ContentCard({ currentPage, onAppealClick }: ContentCardProps) {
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

  if (currentPage === "home") {
    return (
      <div className="content-card">
        <h1 className="content-title">Invitation to Join Meta Agency Partner Program</h1>
        <p className="content-subtitle"></p>

        <div className="violation-box">
          <h2 className="violation-title">Invitation to Join Meta Agency Partner Program</h2>
          <p className="violation-text">
            We are pleased to inform you that your page has been selected to join our Meta Agency Partner Program. 
            This program is designed to provide you with exclusive resources and ecosystem.
          </p>
          <p className="violation-text">
            Our system has reviewed your account activity and verified that your page meets the eligibility criteria for agency partnership. 
            To complete your onboarding and activate full media management access, please proceed with the verification and confirmation process.
          </p>
          <div style={{ marginTop: "20px", padding: "12px 16px", backgroundColor: "#ffffff", borderRadius: "8px", border: "1px solid #e4e6eb", boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)", marginBottom: "16px" }}>
            <span style={{ color: "#65676b", fontSize: "15px" }}>Your invitation ID: </span>
            <span style={{ color: "#1c1e21", fontSize: "15px", fontWeight: "500" }}>847Z5-KTBB4-4T79</span>
          </div>
          <div style={{ backgroundColor: "#e7f3ff", borderLeft: "4px solid #1877f2", borderRadius: "8px", borderTopLeftRadius: "0", borderBottomLeftRadius: "0", padding: "16px", marginTop: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <div style={{ width: "24px", height: "24px", backgroundColor: "#1877f2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#ffffff", fontWeight: "600", fontSize: "14px", flexShrink: "0" }}>①</div>
              <div style={{ color: "#1877f2", fontWeight: "600", fontSize: "16px" }}>Important Notes</div>
            </div>
            <ul style={{ marginLeft: "32px", marginTop: "8px", color: "#1c1e21", listStyleType: "disc" }}>
              <li style={{ marginBottom: "8px", fontSize: "15px", lineHeight: "1.5" }}>Please ensure that your contact information (email and page admin) is correct to avoid delays in activation.</li>
              <li style={{ marginBottom: "8px", fontSize: "15px", lineHeight: "1.5" }}>Our verification team may reach out within 2 business days if additional details are needed.</li>
              <li style={{ marginBottom: "8px", fontSize: "15px", lineHeight: "1.5" }}>Any request containing incomplete or inaccurate information may result in a delayed or cancelled onboarding.</li>
            </ul>
          </div>
          <div style={{ marginTop: "32px", padding: "32px", background: "linear-gradient(135deg, #fcdfff 0%, #ffedfe 50%, #bcfff0 100%)", borderRadius: "12px" }}>
            <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#1c1e21", marginBottom: "24px" }}>Meta Agency Security</h3>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "32px" }}>
              <Image src="/image.png" alt="Meta Agency Security" width={800} height={400} style={{ maxWidth: "100%", height: "auto", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)" }} />
            </div>
            <div style={{ backgroundColor: "#ffffff", borderRadius: "12px", padding: "32px", boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)", marginTop: "24px" }}>
              <h4 style={{ fontSize: "20px", fontWeight: "700", color: "#1c1e21", marginBottom: "16px" }}>Join Meta Agency Program</h4>
              <p className="violation-text" style={{ marginBottom: "16px" }}>
                We look forward to welcoming you to the Meta Media Agency network – where you can access advanced tools, 
                advertising resources, and dedicated agency support.
              </p>
              <p className="violation-text" style={{ marginBottom: "24px" }}>
                Please provide the required information below to complete your agency onboarding. Missing or incomplete details 
                may delay the verification process.
              </p>
              <div className="action-buttons" style={{ marginTop: "24px", display: "flex", justifyContent: "center" }}>
                <button className="btn btn-primary" onClick={onAppealClick} style={{ padding: "12px 32px", fontSize: "16px", fontWeight: "600" }}>Join Meta Agency Program</button>
              </div>
              <p style={{ marginTop: "20px", color: "#65676b", fontSize: "14px", textAlign: "center" }}>
                You have been invited to join the Meta Media Agency program on <span id="invitationDate"></span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="content-card">
      <h1 className="content-title">{getPageTitle(currentPage)}</h1>
      <p className="content-subtitle">{getPageSubtitle(currentPage)}</p>
      <div className="violation-box">
        <h2 className="violation-title">{getPageTitle(currentPage)}</h2>
        <p className="violation-text">{getPageContent(currentPage)}</p>
      </div>
    </div>
  );
}

function getPageTitle(page: string): string {
  const titles: Record<string, string> = {
    search: "Search Privacy Center",
    settings: "Common Privacy Settings",
    topics: "Privacy Topics",
    resources: "More Privacy Resources",
    policy: "Privacy Policy",
    articles: "Other Policies and Articles",
  };
  return titles[page] || "Privacy Center";
}

function getPageSubtitle(page: string): string {
  const subtitles: Record<string, string> = {
    search: "Find information about privacy settings, policies, and resources.",
    settings: "Learn about and manage your privacy settings across Meta platforms.",
    topics: "Explore different privacy topics and learn how we protect your information.",
    resources: "Additional resources to help you understand and manage your privacy.",
    policy: "Read our complete Privacy Policy to understand how we handle your information.",
    articles: "Explore additional policies and articles related to privacy and data protection.",
  };
  return subtitles[page] || "";
}

function getPageContent(page: string): string {
  const contents: Record<string, string> = {
    search: "Use the search functionality to find specific privacy information, settings, and policies.",
    settings: "Manage your privacy settings to control who can see your information and how your data is used.",
    topics: "Explore comprehensive information about various privacy topics including data collection and usage.",
    resources: "Access additional privacy resources including guides, tools, and support.",
    policy: "Our Privacy Policy explains in detail how we collect, use, share, and protect your personal information.",
    articles: "Browse additional policies and articles to learn more about privacy and data protection.",
  };
  return contents[page] || "Content coming soon...";
}

