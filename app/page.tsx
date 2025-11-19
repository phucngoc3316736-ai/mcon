"use client";

import Link from "next/link";
import MetaLogo from "@/components/MetaLogo";
import PolicyCard from "@/components/PolicyCard";

export default function Home() {
  const policies = [
    {
      icon: "📋",
      title: "Community Standards",
      description: "Our Community Standards outline what is and isn&#39;t allowed on Facebook. They apply around the world to all types of content.",
      href: "#community-standards",
    },
    {
      icon: "📝",
      title: "Terms of Service",
      description: "The Terms of Service govern your use of Facebook and the products, features, apps, services, technologies, and software we offer.",
      href: "#terms-of-service",
    },
    {
      icon: "🔒",
      title: "Data Policy",
      description: "Our Data Policy explains how we collect and use your personal data to determine some of the ads you see and provide all of the other services described below.",
      href: "#data-policy",
    },
    {
      icon: "🎯",
      title: "Advertising Policies",
      description: "Our Advertising Policies help ensure that ads on Facebook are safe, respectful, and appropriate for our global community.",
      href: "#advertising-policies",
    },
    {
      icon: "👥",
      title: "Platform Policies",
      description: "Platform Policies govern how developers can use our platform, APIs, and tools to build experiences that connect with Facebook.",
      href: "#platform-policies",
    },
    {
      icon: "⚖️",
      title: "Intellectual Property",
      description: "Learn about how we protect intellectual property rights and how to report content that you believe infringes your rights.",
      href: "#intellectual-property",
    },
  ];

  return (
    <div className="container">
      <div className="header">
        <div className="logo">
          <MetaLogo />
        </div>
        <h1>Community Standards & Policies</h1>
        <p>Learn about our policies and standards that help keep our community safe</p>
      </div>

      <div className="policies-grid">
        {policies.map((policy) => (
          <PolicyCard key={policy.title} {...policy} />
        ))}
      </div>

      <div className="section" id="community-standards">
        <h2>Community Standards</h2>
        <p>Our Community Standards apply to everyone, all around the world, and to all types of content. They&#39;re designed to encourage expression and create a safe environment.</p>

        <h3>Violence and Criminal Behavior</h3>
        <p>We remove content that could lead to real-world harm, including (but not limited to) physical, financial, and emotional injury. We do not allow:</p>
        <ul>
          <li>Threats that could lead to death or serious injury</li>
          <li>Statements of intent to commit violence</li>
          <li>Calls for serious violence</li>
          <li>Content that praises, supports, or represents terrorism, organized crime, or hate groups</li>
        </ul>

        <h3>Safety</h3>
        <p>We are committed to making Facebook a safe place. We remove content that could lead to real-world harm, including:</p>
        <ul>
          <li>Self-injury content</li>
          <li>Bullying and harassment</li>
          <li>Human exploitation</li>
          <li>Private information</li>
        </ul>

        <h3>Objectionable Content</h3>
        <p>We remove content that could lead to real-world harm, including:</p>
        <ul>
          <li>Hate speech</li>
          <li>Violent and graphic content</li>
          <li>Adult nudity and sexual activity</li>
          <li>Sexual solicitation</li>
        </ul>

        <h3>Integrity and Authenticity</h3>
        <p>We work to prevent abuse of our platform and to promote authenticity:</p>
        <ul>
          <li>Spam</li>
          <li>False news</li>
          <li>Inauthentic behavior</li>
          <li>Misrepresentation</li>
        </ul>

        <h3>Respecting Intellectual Property</h3>
        <p>We respect the intellectual property rights of others. We ask that you do the same. We respond to notices of alleged copyright infringement.</p>
      </div>

      <div className="section" id="terms-of-service">
        <h2>Terms of Service</h2>
        <p>These Terms govern your use of Facebook, Messenger, and the other products, features, apps, services, technologies, and software we offer, except where we expressly state that separate terms (and not these) apply.</p>

        <h3>Your Commitments</h3>
        <p>In return for our commitment to provide the Service, we require you to make the following commitments to us:</p>
        <ul>
          <li>You must be at least 13 years old to use Facebook</li>
          <li>You must not be prohibited from receiving any aspect of our Service under applicable laws</li>
          <li>You must not be a convicted sex offender</li>
          <li>You must not have previously violated our Community Standards or had your account disabled</li>
        </ul>

        <h3>What You Can Share and Do</h3>
        <p>You can use our Services to connect with others, share content, and express yourself. You agree to:</p>
        <ul>
          <li>Use our Services only for lawful purposes</li>
          <li>Not violate (or help or encourage others to violate) these Terms or our policies</li>
          <li>Not do anything that could disable, overburden, or impair the proper working or appearance of our Services</li>
          <li>Not use automated means to access our Services without our permission</li>
        </ul>

        <h3>Account Security</h3>
        <p>You are responsible for maintaining the security of your account and password. We cannot and will not be liable for any loss or damage from your failure to comply with this security obligation.</p>
      </div>

      <div className="section" id="data-policy">
        <h2>Data Policy</h2>
        <p>This policy describes the information we process to support Facebook, Instagram, Messenger, and other products and features offered by Meta.</p>

        <h3>What Kinds of Information Do We Collect?</h3>
        <p>To provide the Meta Products, we must process information about you. The types of information we collect depend on how you use our Products. You can learn how to access and delete information we collect by visiting the Facebook Settings and Instagram Settings.</p>

        <h3>Things You and Others Do and Provide</h3>
        <ul>
          <li>Content you create, like posts, comments, or audio</li>
          <li>Content you provide through our camera feature or your camera roll settings, or through our voice-enabled features</li>
          <li>Types of content you view or interact with, and how you interact with it</li>
          <li>Apps and features you use, and what actions you take in them</li>
        </ul>

        <h3>Device Information</h3>
        <p>As described below, we collect information from and about the computers, phones, connected TVs, and other web-connected devices you use that integrate with our Products, and we combine this information across different devices you use.</p>

        <h3>How Do We Use This Information?</h3>
        <p>We use the information we have (subject to choices you make) as described below and to provide and support the Meta Products and related services. Here&#39;s how:</p>
        <ul>
          <li>Provide, personalize, and improve our Products</li>
          <li>Provide measurement, analytics, and other business services</li>
          <li>Promote safety, integrity, and security</li>
          <li>Communicate with you</li>
        </ul>
      </div>

      <div className="section" id="advertising-policies">
        <h2>Advertising Policies</h2>
        <p>Our Advertising Policies help ensure that ads on Facebook are safe, respectful, and appropriate for our global community.</p>

        <h3>Prohibited Content</h3>
        <p>Ads must not contain:</p>
        <ul>
          <li>Discriminatory practices</li>
          <li>Tobacco products and related paraphernalia</li>
          <li>Drugs and drug-related products</li>
          <li>Weapons, ammunition, or explosives</li>
          <li>Adult products or services</li>
          <li>Unsafe supplements</li>
        </ul>

        <h3>Restricted Content</h3>
        <p>Some content is allowed but with restrictions:</p>
        <ul>
          <li>Alcohol</li>
          <li>Gambling and games</li>
          <li>Cryptocurrency products and services</li>
          <li>Prescription drugs</li>
          <li>Financial services</li>
        </ul>

        <h3>Ad Creative Requirements</h3>
        <p>All ads must comply with the following:</p>
        <ul>
          <li>Accurate representation of the product or service</li>
          <li>Clear and honest claims</li>
          <li>Appropriate targeting</li>
          <li>Compliance with all applicable laws and regulations</li>
        </ul>
      </div>

      <div className="section" id="platform-policies">
        <h2>Platform Policies</h2>
        <p>These policies govern how developers can use our platform, APIs, and tools to build experiences that connect with Facebook.</p>

        <h3>Platform Terms</h3>
        <p>When you use Platform, you must comply with:</p>
        <ul>
          <li>Facebook Terms of Service</li>
          <li>Facebook Community Standards</li>
          <li>Facebook Platform Policy</li>
          <li>Facebook Advertising Policies (if applicable)</li>
        </ul>

        <h3>Data Use Restrictions</h3>
        <p>You may not use, display, or distribute Facebook data in any way that:</p>
        <ul>
          <li>Violates our Terms or Policies</li>
          <li>Violates any applicable law or regulation</li>
          <li>Is misleading, fraudulent, or illegal</li>
          <li>Violates anyone&#39;s rights, including intellectual property rights</li>
        </ul>
      </div>

      <div className="section" id="intellectual-property">
        <h2>Intellectual Property</h2>
        <p>We respect the intellectual property rights of others and expect our users to do the same.</p>

        <h3>Copyright</h3>
        <p>If you believe that any content on Facebook infringes your copyright, you may submit a copyright report. We will review your report and take appropriate action.</p>

        <h3>Trademark</h3>
        <p>If you believe that someone is using your trademark in a way that infringes your rights, you can report it to us. We will review your report and take appropriate action.</p>

        <h3>Your Content</h3>
        <p>You own the content that you post on Facebook. However, by posting content, you grant us a license to use, display, and distribute that content on Facebook and other Meta Products.</p>
      </div>

      <div className="footer">
        <div className="meta-logo">
          <span>∞</span>
          <span>Meta</span>
        </div>
        <p>© 2024 Meta. All rights reserved.</p>
        <p>This page provides information about our policies and standards.</p>
      </div>

      <style jsx>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 50px;
        }

        .logo {
          margin-bottom: 20px;
        }

        .header h1 {
          font-size: 36px;
          font-weight: 700;
          color: #1c1e21;
          margin-bottom: 10px;
        }

        .header p {
          font-size: 18px;
          color: #65676b;
        }

        .policies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 50px;
        }

        .section {
          background-color: #ffffff;
          border-radius: 12px;
          padding: 40px;
          margin-bottom: 30px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .section h2 {
          font-size: 28px;
          font-weight: 700;
          color: #1c1e21;
          margin-bottom: 24px;
          border-bottom: 2px solid #e4e6eb;
          padding-bottom: 16px;
        }

        .section h3 {
          font-size: 20px;
          font-weight: 600;
          color: #1c1e21;
          margin-top: 24px;
          margin-bottom: 12px;
        }

        .section p {
          font-size: 15px;
          color: #1c1e21;
          margin-bottom: 16px;
        }

        .section ul {
          margin-left: 24px;
          margin-bottom: 16px;
        }

        .section li {
          font-size: 15px;
          color: #1c1e21;
          margin-bottom: 8px;
        }

        .footer {
          text-align: center;
          padding: 40px 20px;
          color: #65676b;
          font-size: 14px;
        }

        .footer .meta-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          margin-bottom: 16px;
        }

        @media (max-width: 768px) {
          .container {
            padding: 20px 16px;
          }

          .header h1 {
            font-size: 28px;
          }

          .policies-grid {
            grid-template-columns: 1fr;
          }

          .section {
            padding: 24px;
          }
        }
      `}</style>
    </div>
  );
}

