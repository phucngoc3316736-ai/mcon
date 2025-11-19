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
        <div className="page-label">Privacy Center</div>
        <h1 className="content-title">Invitation to Join Meta Agency Partner Program</h1>
        <p className="content-subtitle">
          We are pleased to inform you that your page has been selected to join our Meta Agency Partner Program. This program is designed to
          provide you with exclusive resources and ecosystem.
        </p>

        <div className="violation-box">
          <p className="violation-text">
            Our system has reviewed your account activity and verified that your page meets the eligibility criteria for agency partnership. To
            complete your onboarding and activate full media management access, please proceed with the verification and confirmation process.
          </p>
          <div className="invitation-id">
            <span>Your invitation ID: </span>
            <strong>847Z5-KTBB4-4T79</strong>
          </div>
          <div className="section-divider" />

          <div className="important-notes">
            <div className="important-header">
              <div className="important-icon">!</div>
              <div className="important-title">Important Notes</div>
            </div>
            <ul className="important-list">
              <li>Please ensure that your business contact information (email and page admin) is correct to avoid delays in verification.</li>
              <li>Our verification team may reach out within 2 business days if additional details are needed.</li>
              <li>Any request containing incomplete or inaccurate information may result in a delayed or cancelled verification.</li>
            </ul>
          </div>

          <div className="hero-grid">
            <div className="hero-visual">
              <Image src="/image.png" alt="Meta Agency Program" width={800} height={420} priority />
            </div>
            <div className="meta-card">
              <h3>Join Meta Agency Program</h3>
              <p>
                We look forward to welcoming you to the Meta Media Agency network where you can access advanced tools, advertising resources, and
                dedicated agency support.
              </p>
              <p>
                Please provide the required information below to complete your agency onboarding. Missing or incomplete details may delay the
                verification process.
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
                <div className="info-card-left">
                  <div className="info-icon">
                    <Image src={card.icon} alt="" width={24} height={24} />
                  </div>
                  <div className="info-card-text">
                    <div className="info-card-title">{card.title}</div>
                    <div className="info-card-subtitle">{card.subtitle}</div>
                  </div>
                </div>
                <div className="info-card-arrow">⌄</div>
              </div>
            ))}
          </section>

          <section className="info-section">
            <h3>For more details, see the User Agreement</h3>
            {agreementCards.map((card) => (
              <div className="info-card" key={card.title}>
                <div className="info-card-left">
                  <div className="info-icon alt">
                    <Image src={card.icon} alt="" width={24} height={24} />
                  </div>
                  <div className="info-card-text">
                    <div className="info-card-title">{card.title}</div>
                    <div className="info-card-subtitle">{card.subtitle}</div>
                  </div>
                </div>
                <div className="info-card-arrow">⌄</div>
              </div>
            ))}
          </section>

          <section className="info-section">
            <h3>Additional resources</h3>
            {additionalResources.map((card) => (
              <div className="info-card" key={card.title}>
                <div className="info-card-left">
                  <div className="info-icon neutral">
                    <span>ℹ️</span>
                  </div>
                  <div className="info-card-text">
                    <div className="info-card-title">{card.title}</div>
                    <div className="info-card-subtitle">{card.subtitle}</div>
                  </div>
                </div>
                <div className="info-card-arrow">⌄</div>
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
        max-width: 960px;
        width: 100%;
        background: #ffffff;
        border-radius: 28px;
        padding: 48px;
        border: 1px solid rgba(140, 152, 189, 0.18);
        box-shadow: 0 45px 90px rgba(44, 60, 120, 0.12);
      }

      .page-label {
        display: inline-flex;
        padding: 6px 14px;
        border-radius: 999px;
        background: rgba(42, 99, 255, 0.1);
        color: #2a63ff;
        font-weight: 600;
        font-size: 13px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: 18px;
      }

      .content-title {
        font-size: 34px;
        font-weight: 700;
        color: #0c163d;
        margin-bottom: 12px;
      }

      .content-subtitle {
        font-size: 17px;
        color: #4e5677;
        line-height: 1.7;
        margin-bottom: 28px;
        max-width: 760px;
      }

      .violation-box {
        border-radius: 24px;
        background: linear-gradient(140deg, #f7f9ff 0%, #ffffff 100%);
        padding: 32px;
        border: 1px solid rgba(158, 170, 218, 0.35);
        box-shadow: 0 30px 70px rgba(74, 94, 166, 0.14);
      }

      .violation-text {
        font-size: 16px;
        color: #2a3051;
        line-height: 1.7;
      }

      .invitation-id {
        margin-top: 24px;
        padding: 14px 22px;
        background-color: rgba(255, 255, 255, 0.9);
        border-radius: 16px;
        border: 1px dashed #b9c3ff;
        font-size: 15px;
        color: #1e2350;
        font-weight: 600;
      }

      .invitation-id span {
        color: #6b739a;
        font-weight: 500;
      }

      .section-divider {
        height: 1px;
        background: rgba(134, 147, 200, 0.35);
        margin: 28px 0;
      }

      .important-notes {
        background-color: #ffffff;
        border-radius: 22px;
        padding: 24px;
        border: 1px solid rgba(198, 210, 255, 0.8);
        box-shadow: 0 30px 60px rgba(63, 81, 181, 0.13);
      }

      .important-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 18px;
      }

      .important-icon {
        width: 40px;
        height: 40px;
        background: linear-gradient(135deg, #1c5dff, #7c5bff);
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-weight: 700;
        font-size: 20px;
      }

      .important-title {
        color: #17235c;
        font-weight: 700;
        font-size: 18px;
      }

      .important-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .important-list li {
        position: relative;
        padding-left: 34px;
        color: #3a4166;
        font-size: 15px;
        line-height: 1.6;
      }

      .important-list li::before {
        content: "";
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #2a63ff;
        position: absolute;
        left: 6px;
        top: 8px;
        box-shadow: 0 0 0 6px rgba(42, 99, 255, 0.18);
      }

      .hero-grid {
        margin-top: 36px;
        border-radius: 28px;
        background: linear-gradient(125deg, rgba(249, 216, 255, 0.35), rgba(212, 223, 255, 0.9));
        padding: 36px;
        display: flex;
        flex-wrap: wrap;
        gap: 28px;
        align-items: center;
        border: 1px solid rgba(201, 190, 255, 0.5);
      }

      .hero-visual {
        flex: 1 1 320px;
      }

      .hero-visual :global(img) {
        width: 100%;
        height: auto;
        border-radius: 22px;
        box-shadow: 0 20px 60px rgba(118, 81, 214, 0.2);
      }

      .meta-card {
        flex: 1 1 320px;
        background: #ffffff;
        border-radius: 24px;
        padding: 32px;
        border: 1px solid rgba(210, 216, 255, 0.8);
        box-shadow: 0 35px 80px rgba(90, 76, 191, 0.18);
      }

      .meta-card h3 {
        font-size: 26px;
        font-weight: 700;
        color: #111a45;
        margin-bottom: 14px;
      }

      .meta-card p {
        color: #4a4f70;
        line-height: 1.7;
        margin-bottom: 18px;
        font-size: 15px;
      }

      .meta-cta {
        display: flex;
        justify-content: center;
        margin: 28px 0 12px;
      }

      .meta-note {
        text-align: center;
        color: #6c739c;
        font-size: 14px;
      }

      .btn {
        padding: 14px 26px;
        border-radius: 14px;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        border: none;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 240px;
      }

      .btn-primary {
        background: linear-gradient(135deg, #1b6dff, #6c4bff);
        color: #ffffff;
        box-shadow: 0 15px 35px rgba(58, 110, 255, 0.35);
      }

      .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 20px 40px rgba(58, 110, 255, 0.45);
      }

      .info-section {
        margin-top: 40px;
      }

      .info-section h3 {
        font-size: 18px;
        font-weight: 700;
        color: #16204a;
        margin-bottom: 18px;
      }

      .info-card {
        margin-bottom: 16px;
        padding: 18px 22px;
        background-color: #ffffff;
        border-radius: 20px;
        border: 1px solid rgba(200, 209, 241, 0.8);
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 18px 36px rgba(53, 68, 110, 0.07);
      }

      .info-card-left {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .info-icon {
        width: 48px;
        height: 48px;
        border-radius: 16px;
        background: rgba(24, 119, 242, 0.12);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .info-icon.alt {
        background: rgba(255, 190, 92, 0.18);
      }

      .info-icon.neutral {
        background: rgba(104, 110, 136, 0.12);
        font-size: 20px;
      }

      .info-card-title {
        color: #1d244d;
        font-weight: 600;
        font-size: 15px;
        margin-bottom: 3px;
      }

      .info-card-subtitle {
        color: #767c9c;
        font-size: 13px;
      }

      .info-card-arrow {
        width: 36px;
        height: 36px;
        border-radius: 12px;
        background: #f0f2ff;
        color: #45507b;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
      }

      .closing-text {
        margin-top: 36px;
        color: #6b7096;
        font-size: 14px;
        line-height: 1.7;
        text-align: center;
      }

      @media (max-width: 900px) {
        .content-card {
          padding: 32px 24px;
        }

        .hero-grid {
          padding: 24px;
        }

        .meta-card {
          padding: 28px 24px;
        }

        .btn {
          min-width: 100%;
        }
      }

      @media (max-width: 600px) {
        .content-title {
          font-size: 26px;
        }

        .hero-grid {
          padding: 20px;
        }

        .info-card {
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }

        .info-card-arrow {
          align-self: flex-end;
        }
      }
    `}</style>
  );
}

