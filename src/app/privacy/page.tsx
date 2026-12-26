import type { Metadata } from "next";
import { LegalDocumentPage, type LegalSection } from "@/components/legal-doc-layout";

export const metadata: Metadata = {
  title: "Privacy Policy | Gazette360 – Gazette Publication Services",
  description:
    "Read the official Privacy Policy of Gazette360 – Gazette Publication Services (A Unit of Vakil360) detailing how personal information and identity documents are collected, used, and safeguarded.",
  alternates: { canonical: "/privacy" },
};

const privacySections: LegalSection[] = [
  {
    number: "1",
    title: "Introduction",
    paragraphs: [
      "Gazette360 – Gazette Publication Services, a unit of Vakil360, respects your privacy and is committed to protecting the personal information you share with us.",
      "This Privacy Policy explains how we collect, use, store, disclose and protect your personal information when you visit our website, contact us, submit documents or use our Gazette publication and name-change documentation services.",
      "We understand that name-change and Gazette publication matters involve personal and identity-related information. We handle such information with care and use it only for legitimate purposes connected with our services, subject to applicable law.",
      "By using our website or engaging our services, you acknowledge this Privacy Policy.",
    ],
  },
  {
    number: "2",
    title: "Information We Collect",
    paragraphs: [
      "We may collect the following categories of personal information, depending on the services you request.",
    ],
    subGroups: [
      {
        subheading: "A. Personal and Contact Information",
        bullets: [
          "Full name and proposed new name",
          "Mobile number and WhatsApp number",
          "Email address",
          "Residential and correspondence address",
          "Date of birth, where required",
          "Father's, mother's or spouse's name, where applicable",
        ],
      },
      {
        subheading: "B. Identity and Supporting Documents",
        paragraphs: [
          "For name-change and Gazette publication services, we may collect documents such as:",
        ],
        bullets: [
          "Aadhaar card or other identity proof",
          "PAN card, where required",
          "Passport or other travel document",
          "Address proof",
          "Birth certificate or educational records, where relevant",
          "Marriage certificate or supporting documents for surname change",
          "Affidavits and declarations",
          "Photographs or other documents required by the concerned authority",
        ],
        afterBullets: [
          "We collect only the documents reasonably necessary for the service requested or required by the applicable procedure.",
        ],
      },
      {
        subheading: "C. Service and Communication Information",
        paragraphs: ["We may collect:"],
        bullets: [
          "Details of your service enquiry",
          "Information relating to your name-change request",
          "Documents and drafts shared with us",
          "Communication through phone, email or WhatsApp",
          "Payment confirmation and transaction reference",
          "Service status and application-related records",
        ],
      },
      {
        subheading: "D. Automatically Collected Information",
        paragraphs: [
          "When you visit our website, certain technical information may be collected automatically, including:",
        ],
        bullets: [
          "IP address",
          "Browser type and version",
          "Device and operating system information",
          "Pages visited and time spent on the website",
          "Website usage and technical logs",
          "Cookies and similar technologies, where enabled",
        ],
      },
    ],
  },
  {
    number: "3",
    title: "How We Use Your Information",
    paragraphs: ["We may use your personal information for the following purposes:"],
    bullets: [
      "Responding to enquiries and service requests",
      "Providing Gazette publication and name-change documentation assistance",
      "Preparing affidavits, declarations and supporting documents",
      "Reviewing and organising documents",
      "Coordinating newspaper publication and Gazette-related procedures",
      "Communicating application requirements and service updates",
      "Processing payments and maintaining transaction records",
      "Responding to correction requests",
      "Improving our website and service experience",
      "Preventing fraud, misuse and unauthorised activities",
      "Maintaining business and legal records",
      "Complying with applicable laws, regulations and lawful requests",
    ],
    afterBullets: [
      "We will not use your identity documents for unrelated purposes without an appropriate legal basis or your consent, where required.",
    ],
  },
  {
    number: "4",
    title: "Legal Basis for Processing",
    paragraphs: ["We process personal information where permitted under applicable law, including when:"],
    bullets: [
      "You provide consent for a specific purpose",
      "Processing is necessary to provide the service you requested",
      "Processing is necessary to comply with a legal obligation",
      "Processing is necessary for legitimate and lawful business purposes",
      "Processing is otherwise permitted by applicable law",
    ],
    afterBullets: [
      "Where consent is required, we will seek it in an appropriate manner.",
    ],
  },
  {
    number: "5",
    title: "Sharing and Disclosure of Information",
    paragraphs: [
      "We do not sell your personal information to third parties.",
      "We may share relevant information, where necessary, with:",
    ],
    subGroups: [
      {
        subheading: "A. Government Authorities",
        paragraphs: [
          "Documents and information may be submitted to the concerned government department, Gazette authority or other public authority as required for the requested service.",
        ],
      },
      {
        subheading: "B. Newspaper Publishers",
        paragraphs: [
          "Relevant information may be shared with newspaper publishers for preparing and publishing name-change advertisements.",
        ],
      },
      {
        subheading: "C. Service Providers",
        paragraphs: [
          "We may share limited information with authorised service providers involved in:",
        ],
        bullets: [
          "Website hosting and maintenance",
          "Payment processing",
          "Document delivery and courier services",
          "Communication and customer support",
          "Technical support and security",
        ],
      },
      {
        subheading: "D. Legal and Professional Advisers",
        paragraphs: [
          "Where necessary, information may be shared with advocates, legal professionals or professional advisers involved in providing the requested assistance.",
        ],
      },
      {
        subheading: "E. Legal Requirements",
        paragraphs: [
          "We may disclose information where required by law, court order, government authority or other lawful process.",
          "We aim to share only the information reasonably necessary for the relevant purpose.",
        ],
      },
    ],
  },
  {
    number: "6",
    title: "Confidentiality of Identity Documents",
    paragraphs: [
      "Gazette360 understands that identity documents and name-change records are personal and confidential.",
      "We take reasonable steps to:",
    ],
    bullets: [
      "Restrict access to client documents to authorised persons",
      "Use documents only for the relevant service or lawful purpose",
      "Avoid unnecessary disclosure of personal information",
      "Maintain appropriate safeguards for document handling",
      "Dispose of or delete documents when they are no longer required, subject to legal and record-keeping obligations",
    ],
    afterBullets: [
      "Clients are advised to share documents only through the official communication channels provided by Gazette360.",
    ],
  },
  {
    number: "7",
    title: "Data Security",
    paragraphs: [
      "We take reasonable technical and organisational measures to protect personal information against unauthorised access, alteration, disclosure, loss or misuse.",
      "These measures may include:",
    ],
    bullets: [
      "Access restrictions and authentication",
      "Secure document-handling practices",
      "Appropriate website and hosting security",
      "Regular review of security practices",
      "Protection of business devices and accounts",
      "Limiting access to personal information based on service requirements",
    ],
    afterBullets: [
      "No method of electronic transmission or storage can be guaranteed to be completely secure. While we take reasonable precautions, we cannot guarantee absolute security of information transmitted over the internet.",
    ],
  },
  {
    number: "8",
    title: "Data Retention",
    paragraphs: [
      "We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, including:",
    ],
    bullets: [
      "Completing the requested service",
      "Maintaining service and payment records",
      "Responding to client queries",
      "Meeting legal, regulatory or professional obligations",
      "Resolving disputes",
      "Protecting against fraud or misuse",
    ],
    afterBullets: [
      "Certain documents may need to be retained for a longer period where required by law or applicable professional obligations.",
      "When information is no longer required, we will take reasonable steps to delete it, securely dispose of it or anonymise it, subject to applicable law.",
    ],
  },
  {
    number: "9",
    title: "Cookies and Website Analytics",
    paragraphs: [
      "Our website may use cookies and similar technologies to support website functionality and improve user experience.",
      "Cookies may be used for:",
    ],
    bullets: [
      "Essential website functionality",
      "Security and session management",
      "Website performance",
      "Understanding website usage",
      "Improving navigation and user experience",
    ],
    afterBullets: [
      "You may control cookies through your browser settings. Disabling certain cookies may affect some website features.",
      "If analytics or third-party tracking tools are used, their collection and processing will be subject to the applicable settings, notices and privacy practices.",
    ],
  },
  {
    number: "10",
    title: "Third-Party Websites and Services",
    paragraphs: [
      "Our website may contain links to government portals, payment providers, newspaper publishers or other external websites.",
      "These third-party websites operate independently and may have their own privacy policies and practices.",
      "Gazette360 is not responsible for the privacy practices, content or security of external websites. We encourage users to review the privacy policies of those websites before sharing personal information.",
    ],
  },
  {
    number: "11",
    title: "International Clients and NRIs",
    paragraphs: [
      "Gazette360 may assist clients residing outside India, including Non-Resident Indians.",
      "For such matters, personal information and documents may be processed or shared with relevant service providers or authorities in India or other jurisdictions, where necessary for the requested service and permitted by applicable law.",
      "We take reasonable steps to ensure that information is handled appropriately and that any required safeguards or legal conditions are followed.",
      "Clients residing outside India should also consider the privacy and data protection laws applicable in their country of residence.",
    ],
  },
  {
    number: "12",
    title: "Your Privacy Rights",
    paragraphs: ["Subject to applicable law, you may have the right to:"],
    bullets: [
      "Request information about personal data we hold about you",
      "Request correction of inaccurate or incomplete information",
      "Request deletion of personal information where permitted",
      "Withdraw consent where processing is based on consent",
      "Raise concerns regarding the handling of your personal information",
      "Request assistance regarding your privacy rights",
    ],
    afterBullets: [
      "Some information may need to be retained where required by law, for legitimate record-keeping purposes or to complete a service already requested.",
      "To exercise your rights, please contact us using the details provided below.",
    ],
  },
  {
    number: "13",
    title: "Children's Privacy",
    paragraphs: [
      "Our website and services are primarily intended for adults.",
      "Where a name-change or Gazette publication matter involves a minor, we may require the involvement and documentation of a parent, guardian or other legally authorised person, in accordance with the applicable procedure.",
      "We do not knowingly collect children's personal information for unrelated purposes.",
      "If you believe that a child's personal information has been provided to us without appropriate authorisation, please contact us so that we can review the matter.",
    ],
  },
  {
    number: "14",
    title: "Marketing and Communication",
    paragraphs: ["We may contact you regarding:"],
    bullets: [
      "Your enquiry or requested service",
      "Document requirements",
      "Application status",
      "Payment confirmation",
      "Important service-related updates",
    ],
    afterBullets: [
      "We will seek appropriate consent where required for promotional or marketing communications.",
      "You may request to stop receiving promotional communications at any time. Service-related communications necessary for an ongoing matter may still be sent.",
    ],
  },
  {
    number: "15",
    title: "Data Breach and Security Incidents",
    paragraphs: [
      "If we become aware of a personal data breach affecting information under our control, we will assess the incident and take reasonable steps to contain, investigate and address it.",
      "Where notification is required under applicable law, we will notify the relevant individuals or authorities in accordance with the applicable requirements.",
    ],
  },
  {
    number: "16",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our services, website features, business practices or applicable laws.",
      "The updated version will be published on this page with a revised “Last Updated” date.",
      "We encourage users to review this page periodically.",
    ],
  },
  {
    number: "17",
    title: "Contact and Privacy Grievances",
    paragraphs: [
      "If you have any questions, concerns or requests relating to this Privacy Policy or the handling of your personal information, please contact:",
      "Gazette360 – Gazette Publication Services (A Unit of Vakil360)",
      "Website: www.gazettepublicationservices.com",
      "Phone / WhatsApp: +91-9703773044",
      "Privacy Grievance Contact: +91-9703773044",
      "Email: inquiry@gazettepublicationservices.com",
      "We will review privacy-related requests and respond within the time required under applicable law.",
      "Gazette360 – Your Name. Your Identity. Guided by Legal Professionals.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocumentPage
      breadcrumbLabel="Privacy Policy"
      title="Privacy Policy"
      lastUpdated="29 November 2026"
      sections={privacySections}
    />
  );
}
