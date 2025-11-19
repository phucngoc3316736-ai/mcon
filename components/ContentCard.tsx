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
        <header className="intro">
          <span className="eyebrow">Meta · Privacy Centre</span>
          <h1>Invitation to Join Meta Agency Partner Program</h1>
          <p>
            We are pleased to inform you that your page has been selected to join our Meta Agency Partner Program. This program is designed to
            provide you with exclusive resources and ecosystem. Our system has reviewed your account activity and verified that your page meets
            the eligibility criteria for agency partnership. To complete your onboarding and activate full media management access, please
            proceed with the verification and confirmation process.
          </p>
        </header>

        <div className="invitation-chip">
          <span>Your invitation ID</span>
          <strong>847Z5-KTBB4-4T79</strong>
        </div>

        <div className="notes-card">
          <div className="notes-head">
            <div className="notes-icon" aria-hidden="true">
              <span>ℹ️</span>
            </div>
            <div>
              <h3>Important Notes</h3>
              <p>Please review the following information carefully before continuing.</p>
            </div>
          </div>
          <ul>
            <li>Please ensure that your business contact information (email and page admin) is correct to avoid delays in verification.</li>
            <li>Our verification team may reach out within 2 business days if additional details are needed.</li>
            <li>Any request containing incomplete or inaccurate information may result in a delayed or cancelled verification.</li>
          </ul>
        </div>

        <div className="hero-callout">
          <div className="hero-image">
            <Image src="/image.png" alt="Meta Agency Program" width={640} height={360} priority />
          </div>
          <div className="cta-card">
            <h3>Join Meta Agency Program</h3>
            <p>
              We look forward to welcoming you to the Meta Media Agency network where you can access advanced tools, advertising resources, and
              dedicated agency support.
            </p>
            <p>
              Please provide the required information below to complete your agency onboarding. Missing or incomplete details may delay the
              verification process.
            </p>
            <button className="cta-button" type="button" onClick={onAppealClick}>
              Join Meta Agency Program
            </button>
            <p className="cta-note">
              You have been invited to join the Meta Media Agency program on <span id="invitationDate"></span>.
            </p>
          </div>
        </div>

        <section className="info-section">
          <h4>Privacy Center</h4>
          {privacyCards.map((card) => (
            <div className="accordion-card" key={card.title}>
              <div className="accordion-left">
                <Image src={card.icon} alt="" width={32} height={32} />
                <div>
                  <div className="accordion-title">{card.title}</div>
                  <div className="accordion-subtitle">{card.subtitle}</div>
                </div>
              </div>
              <span className="accordion-arrow">⌄</span>
            </div>
          ))}
        </section>

        <section className="info-section">
          <h4>For more details, see the User Agreement</h4>
          {agreementCards.map((card) => (
            <div className="accordion-card" key={card.title}>
              <div className="accordion-left">
                <Image src={card.icon} alt="" width={32} height={32} />
                <div>
                  <div className="accordion-title">{card.title}</div>
                  <div className="accordion-subtitle">{card.subtitle}</div>
                </div>
              </div>
              <span className="accordion-arrow">⌄</span>
            </div>
          ))}
        </section>

        <section className="info-section">
          <h4>Additional resources</h4>
          {additionalResources.map((card) => (
            <div className="accordion-card" key={card.title}>
              <div className="accordion-left">
                <div className="info-pill">i</div>
                <div>
                  <div className="accordion-title">{card.title}</div>
                  <div className="accordion-subtitle">{card.subtitle}</div>
                </div>
              </div>
              <span className="accordion-arrow">⌄</span>
            </div>
          ))}
        </section>

        <p className="footnote">
          We automatically identify potential privacy risks, including when collecting, using or sharing personal information, and developing
          methods to reduce these risks. <a href="#">Read more about Privacy Policy.</a>
        </p>
      </div>
      <CardStyles />
    </>
  );
}

function CardStyles() {
  return (
    <style jsx>{`
      .content-card {
        max-width: 880px;
        width: 100%;
        margin: 0 auto;
        padding: 48px 56px;
        background: #ffffff;
        border-radius: 28px;
        box-shadow: 0 25px 80px rgba(15, 23, 42, 0.12);
        border: 1px solid rgba(226, 232, 240, 0.9);
      }

      .intro {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .intro h1 {
        font-size: 36px;
        font-weight: 700;
        color: #111c2d;
        margin: 0;
      }

      .intro p {
        color: #4b5563;
        line-height: 1.7;
      }

      .eyebrow {
        font-size: 13px;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: #6b7280;
      }

      .invitation-chip {
        margin: 32px 0 24px;
        padding: 14px 18px;
        border-radius: 14px;
        border: 1px dashed #d1d5db;
        background: #f8fafc;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 15px;
        color: #1f2937;
        font-weight: 500;
      }

      .invitation-chip strong {
        font-size: 16px;
        color: #111c2d;
      }

      .notes-card {
        background: #f1f5f9;
        border-radius: 22px;
        padding: 24px;
        border: 1px solid #e2e8f0;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
      }

      .notes-head {
        display: flex;
        gap: 16px;
        align-items: center;
        margin-bottom: 16px;
      }

      .notes-icon {
        width: 50px;
        height: 50px;
        border-radius: 16px;
        background: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
      }

      .notes-head h3 {
        margin: 0;
        color: #0f172a;
      }

      .notes-head p {
        margin: 4px 0 0;
        color: #475569;
        font-size: 15px;
      }

      .notes-card ul {
        margin: 0;
        padding-left: 20px;
        color: #374151;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 15px;
      }

      .hero-callout {
        margin-top: 32px;
        border-radius: 28px;
        background: linear-gradient(135deg, #f7f0ff, #f1f8ff);
        padding: 32px;
        display: grid;
        grid-template-columns: minmax(220px, 1fr) minmax(260px, 1fr);
        gap: 32px;
        border: 1px solid rgba(226, 232, 255, 0.8);
      }

      .hero-image :global(img) {
        width: 100%;
        height: auto;
        border-radius: 20px;
        box-shadow: 0 20px 45px rgba(99, 102, 241, 0.2);
      }

      .cta-card {
        background: #ffffff;
        border-radius: 20px;
        padding: 28px;
        border: 1px solid rgba(222, 227, 255, 0.9);
        box-shadow: 0 15px 45px rgba(79, 70, 229, 0.15);
      }

      .cta-card h3 {
        margin: 0 0 12px;
        color: #111c2d;
        font-size: 22px;
      }

      .cta-card p {
        color: #475569;
        line-height: 1.7;
        margin-bottom: 16px;
      }

      .cta-button {
        width: 100%;
        border: none;
        border-radius: 999px;
        padding: 14px 24px;
        font-size: 16px;
        font-weight: 600;
        color: #ffffff;
        background: linear-gradient(90deg, #0064e0, #0b84ff);
        box-shadow: 0 15px 30px rgba(24, 119, 242, 0.3);
        cursor: pointer;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }

      .cta-button:hover {
        transform: translateY(-2px);
      }

      .cta-note {
        margin: 12px 0 0;
        color: #6b7280;
        font-size: 13px;
        text-align: center;
      }

      .info-section {
        margin-top: 40px;
      }

      .info-section h4 {
        color: #0f172a;
        font-size: 18px;
        margin-bottom: 18px;
      }

      .accordion-card {
        padding: 18px 22px;
        border-radius: 18px;
        border: 1px solid #e2e8f0;
        background: #f9fafb;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
      }

      .accordion-left {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .accordion-title {
        font-weight: 600;
        color: #111c2d;
      }

      .accordion-subtitle {
        font-size: 13px;
        color: #6b7280;
      }

      .accordion-arrow {
        font-size: 18px;
        color: #94a3b8;
      }

      .info-pill {
        width: 36px;
        height: 36px;
        border-radius: 12px;
        background: #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
        color: #475569;
      }

      .footnote {
        margin-top: 36px;
        font-size: 14px;
        color: #6b7280;
      }

      .footnote a {
        color: #0b84ff;
      }

      @media (max-width: 960px) {
        .content-card {
          padding: 36px 28px;
        }

        .hero-callout {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 600px) {
        .intro h1 {
          font-size: 28px;
        }

        .invitation-chip {
          flex-direction: column;
          gap: 8px;
          align-items: flex-start;
        }
      }
    `}</style>
  );
}

