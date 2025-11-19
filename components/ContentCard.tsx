"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";

type PrivacyCard = {
  icon: string;
  title: string;
  subtitle: string;
};

type ResourceCard = {
  title: string;
  subtitle: string;
};

interface ContentCardProps {
  currentPage: string;
  onAppealClick: () => void;
}

export default function ContentCard({ onAppealClick }: ContentCardProps) {
  const privacyCards = useMemo<PrivacyCard[]>(
    () => [
      {
        icon: "/icon-women.png",
        title: "What is the Privacy Policy and what does it say?",
        subtitle: "Privacy Policy",
      },
      {
        icon: "/icon-women.png",
        title: "How you can manage or delete your information",
        subtitle: "Privacy Policy",
      },
    ],
    []
  );

  const agreementCards = useMemo<PrivacyCard[]>(
    () => [
      {
        icon: "/icon-docs.png",
        title: "AI Product",
        subtitle: "User Agreement",
      },
    ],
    []
  );

  const additionalResources = useMemo<ResourceCard[]>(
    () => [
      {
        title: "How uses information for generative AI models",
        subtitle: "Privacy Center",
      },
      {
        title: "Cards with information about the operation of AI systems",
        subtitle: "Product AI website",
      },
      {
        title: "Introduction to Generative AI",
        subtitle: "For teenagers",
      },
    ],
    []
  );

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

  return (
    <>
      <div className="content-card" id="contentCard">
        <h1 className="content-title">Invitation to Join Meta Agency Partner Program</h1>
        <p className="content-subtitle"></p>

        <div className="violation-box">
          <p className="violation-text">
            We are pleased to inform you that your page has been selected to join our Meta Agency Partner Program.
            This program is designed to provide you with exclusive resources and ecosystem.
          </p>
          <p className="violation-text">
            Our system has reviewed your account activity and verified that your page meets the eligibility criteria for agency partnership.
            To complete your onboarding and activate full media management access, please proceed with the verification and confirmation process.
          </p>
          <div className="invitation-id">
            <span>Your invitation ID: </span>
            <strong>847Z5-KTBB4-4T79</strong>
          </div>

          <div className="important-notes">
            <div className="important-header">
              <div className="important-icon">①</div>
              <div className="important-title">Important Notes</div>
            </div>
            <ul>
              <li>Please ensure that your business contact information (email and page admin) is correct to avoid delays in verification.</li>
              <li>Our verification team may reach out within 2 business days if additional details are needed.</li>
              <li>Any request containing incomplete or inaccurate information may result in a delayed or cancelled verification.</li>
            </ul>
          </div>

          <div className="meta-section">
            <div className="meta-hero">
              <Image src="/image.png" alt="Meta Agency Program" width={800} height={350} priority />
            </div>
            <div className="meta-card">
              <h3>Join Meta Agency Program</h3>
              <p>
                We look forward to welcoming you to the Meta Media Agency network where you can access advanced tools,
                advertising resources, and dedicated agency support.
              </p>
              <p>
                Please provide the required information below to complete your agency onboarding. Missing or incomplete details
                may delay the verification process.
              </p>
              <div className="meta-cta">
                <button className="btn btn-primary" onClick={onAppealClick}>
                  Join Meta Agency Program
                </button>
              </div>
              <p className="meta-note">
                You have been invited to join the Meta Media Agency program on <span id="invitationDate"></span>.
              </p>
            </div>
          </div>

          <section className="info-section">
            <h3>Privacy Center</h3>
            {privacyCards.map((card) => (
              <div className="info-card" key={card.title}>
                <div className="info-card-body">
                  <Image src={card.icon} alt="" width={24} height={24} />
                  <div>
                    <div className="info-card-title">{card.title}</div>
                    <div className="info-card-subtitle">{card.subtitle}</div>
                  </div>
                </div>
                <span className="info-card-arrow">▼</span>
              </div>
            ))}
          </section>

          <section className="info-section">
            <h3>For more details, see the User Agreement</h3>
            {agreementCards.map((card) => (
              <div className="info-card" key={card.title}>
                <div className="info-card-body">
                  <Image src={card.icon} alt="" width={24} height={24} />
                  <div>
                    <div className="info-card-title">{card.title}</div>
                    <div className="info-card-subtitle">{card.subtitle}</div>
                  </div>
                </div>
                <span className="info-card-arrow">▼</span>
              </div>
            ))}
          </section>

          <section className="info-section">
            <h3>Additional resources</h3>
            {additionalResources.map((card) => (
              <div className="info-card" key={card.title}>
                <div className="info-card-body">
                  <div>
                    <div className="info-card-title">{card.title}</div>
                    <div className="info-card-subtitle">{card.subtitle}</div>
                  </div>
                </div>
                <span className="info-card-arrow">▼</span>
              </div>
            ))}
          </section>

          <p className="closing-text">
            We automatically identify potential privacy risks, including when collecting, using or sharing personal information,
            and developing methods to reduce these risks. Read more about Privacy Policy.
          </p>
        </div>
      </div>
      <CardStyles />
    </>
  );
}

function CardStyles() {
  return (
    <style jsx>{`
      .content-card {
        max-width: 860px;
        width: 100%;
        background: #ffffff;
        border-radius: 16px;
        padding: 40px;
        border: 1px solid #e4e6eb;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.05);
      }

      .content-title {
        font-size: 32px;
        font-weight: 700;
        color: #1c1e21;
        margin-bottom: 16px;
      }

      .content-subtitle {
        font-size: 16px;
        color: #65676b;
        margin-bottom: 24px;
      }

      .violation-box {
        border-radius: 12px;
        background-color: #f5f6fa;
        padding: 24px;
      }

      .violation-text {
        font-size: 15px;
        color: #1c1e21;
        line-height: 1.5;
        margin-bottom: 16px;
      }

      .invitation-id {
        margin-top: 20px;
        padding: 12px 16px;
        background-color: #ffffff;
        border-radius: 8px;
        border: 1px solid #e4e6eb;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        margin-bottom: 16px;
        font-size: 15px;
        color: #1c1e21;
      }

      .invitation-id span {
        color: #65676b;
      }

      .important-notes {
        background-color: #e7f3ff;
        border-left: 4px solid #1877f2;
        border-radius: 8px;
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
        padding: 16px;
        margin-top: 16px;
      }

      .important-header {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
      }

      .important-icon {
        width: 24px;
        height: 24px;
        background-color: #1877f2;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-weight: 600;
        font-size: 14px;
      }

      .important-title {
        color: #1877f2;
        font-weight: 600;
        font-size: 16px;
      }

      .important-notes ul {
        margin-left: 32px;
        margin-top: 8px;
        color: #1c1e21;
        list-style-type: disc;
      }

      .important-notes li {
        margin-bottom: 8px;
        font-size: 15px;
        line-height: 1.5;
      }

      .meta-section {
        margin-top: 32px;
        border-radius: 16px;
        background: #f6f0ff;
        padding: 32px;
        border: 1px solid #e4ddff;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
      }

      .meta-hero {
        margin-bottom: 32px;
      }

      .meta-hero :global(img) {
        width: 100%;
        height: auto;
        border-radius: 16px;
      }

      .meta-card {
        background: #ffffff;
        border-radius: 12px;
        padding: 28px;
        border: 1px solid #e4e6eb;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.04);
      }

      .meta-card h3 {
        margin-top: 0;
        font-size: 24px;
        font-weight: 700;
        color: #1c1e21;
        margin-bottom: 12px;
      }

      .meta-card p {
        color: #4b4f56;
        line-height: 1.7;
        margin-bottom: 18px;
      }

      .meta-cta {
        display: flex;
        justify-content: center;
        margin-top: 32px;
      }

      .meta-note {
        margin-top: 18px;
        text-align: center;
        color: #656b73;
        font-size: 14px;
      }

      .btn {
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        border: none;
        transition: background-color 0.2s;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .btn-primary {
        background-color: #1877f2;
        color: #ffffff;
      }

      .btn-primary:hover {
        background-color: #166fe5;
      }

      .info-section {
        margin-top: 40px;
      }

      .info-section h3 {
        font-size: 18px;
        font-weight: 600;
        color: #1c1e21;
        margin-bottom: 16px;
      }

      .info-card {
        margin-bottom: 12px;
        padding: 16px;
        background-color: #ffffff;
        border-radius: 12px;
        border: 1px solid #e4e6eb;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .info-card-body {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .info-card-title {
        color: #1c1e21;
        font-weight: 500;
        font-size: 15px;
        margin-bottom: 4px;
      }

      .info-card-subtitle {
        color: #65676b;
        font-size: 13px;
      }

      .info-card-arrow {
        color: #65676b;
        font-size: 12px;
        margin-left: 12px;
      }

      .closing-text {
        margin-top: 32px;
        color: #65676b;
        font-size: 14px;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .meta-section {
          padding: 28px;
        }

        .meta-card {
          padding: 28px;
        }

        .content-card {
          padding: 0;
        }
      }
    `}</style>
  );
}

