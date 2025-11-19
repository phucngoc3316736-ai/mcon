"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import styles from "./ContentCard.module.css";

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
    <div className={styles.contentCard} id="contentCard">
      <header className={styles.intro}>
        <span className={styles.eyebrow}>Meta · Privacy Centre</span>
        <h1>Invitation to Join Meta Agency Partner Program</h1>
        <p>
          We are pleased to inform you that your page has been selected to join our Meta Agency Partner Program. This program is designed to
          provide you with exclusive resources and ecosystem. Our system has reviewed your account activity and verified that your page meets
          the eligibility criteria for agency partnership. To complete your onboarding and activate full media management access, please
          proceed with the verification and confirmation process.
        </p>
      </header>

      <div className={styles.invitationChip}>
        <span>Your invitation ID: <strong>847Z5-KTBB4-4T79</strong></span>
      </div>

      <div className={styles.notesCard}>
        <div className={styles.notesHead}>
          <div className={styles.notesIcon} aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="10" fill="#1877F2"/>
              <circle cx="10" cy="6" r="1" fill="white"/>
              <path d="M10 9V14" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h3>Important Notes</h3>
          </div>
        </div>
        <ul>
          <li>Please ensure that your contact information (email and page admin) is correct to avoid delays in activation.</li>
          <li>Our verification team may reach out within 2 business days if additional details are needed.</li>
          <li>Any request containing incomplete or inaccurate information may result in a delayed or cancelled onboarding.</li>
        </ul>
      </div>

      <div className={styles.heroCallout}>
        <div className={styles.heroImage}>
          <Image src="/image.png" alt="Meta Agency Program" width={640} height={360} priority />
        </div>
        <div className={styles.ctaCard}>
          <h3>Join Meta Agency Program</h3>
          <p>
            We look forward to welcoming you to the Meta Media Agency network where you can access advanced tools, advertising resources, and
            dedicated agency support.
          </p>
          <p>
            Please provide the required information below to complete your agency onboarding. Missing or incomplete details may delay the
            verification process.
          </p>
          <button className={styles.ctaButton} type="button" onClick={onAppealClick}>
            Join Meta Agency Program
          </button>
          <p className={styles.ctaNote}>
            You have been invited to join the Meta Media Agency program on <span id="invitationDate"></span>.
          </p>
        </div>
      </div>

      <section className={styles.infoSection}>
        <h4>Privacy Center</h4>
        {privacyCards.map((card) => (
          <div className={styles.accordionCard} key={card.title}>
            <div className={styles.accordionLeft}>
              <Image src={card.icon} alt="" width={32} height={32} />
              <div>
                <div className={styles.accordionTitle}>{card.title}</div>
                <div className={styles.accordionSubtitle}>{card.subtitle}</div>
              </div>
            </div>
            <span className={styles.accordionArrow}>⌄</span>
          </div>
        ))}
      </section>

      <section className={styles.infoSection}>
        <h4>For more details, see the User Agreement</h4>
        {agreementCards.map((card) => (
          <div className={styles.accordionCard} key={card.title}>
            <div className={styles.accordionLeft}>
              <Image src={card.icon} alt="" width={32} height={32} />
              <div>
                <div className={styles.accordionTitle}>{card.title}</div>
                <div className={styles.accordionSubtitle}>{card.subtitle}</div>
              </div>
            </div>
            <span className={styles.accordionArrow}>⌄</span>
          </div>
        ))}
      </section>

      <section className={styles.infoSection}>
        <h4>Additional resources</h4>
        {additionalResources.map((card) => (
          <div className={styles.accordionCard} key={card.title}>
            <div className={styles.accordionLeft}>
              <div className={styles.infoPill}>i</div>
              <div>
                <div className={styles.accordionTitle}>{card.title}</div>
                <div className={styles.accordionSubtitle}>{card.subtitle}</div>
              </div>
            </div>
            <span className={styles.accordionArrow}>⌄</span>
          </div>
        ))}
      </section>

      <p className={styles.footnote}>
        We automatically identify potential privacy risks, including when collecting, using or sharing personal information, and developing
        methods to reduce these risks. <a href="#">Read more about Privacy Policy.</a>
      </p>
    </div>
  );
}
