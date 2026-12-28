import type { Metadata } from "next";
import { LegalDocumentPage, type LegalSection } from "@/components/legal-doc-layout";

export const metadata: Metadata = {
  title: "Terms and Conditions | Gazette360 – Gazette Publication Services",
  description:
    "Read the complete Terms and Conditions governing access to and use of Gazette360 – Gazette Publication Services (A Unit of Vakil360).",
  alternates: { canonical: "/terms" },
};

const termsSections: LegalSection[] = [
  {
    number: "1",
    title: "Introduction and Acceptance of Terms",
    paragraphs: [
      "Welcome to Gazette360 – Gazette Publication Services, a unit of Vakil360.",
      "These Terms and Conditions govern your access to and use of our website, services, communications and documentation assistance relating to Gazette publication, name change, surname change, name correction and related services.",
      "By accessing our website, contacting us, submitting documents or engaging our services, you acknowledge that you have read, understood and agreed to these Terms and Conditions.",
      "If you do not agree with these Terms, please do not use our website or engage our services.",
    ],
  },
  {
    number: "2",
    title: "About Gazette360",
    paragraphs: [
      "Gazette360 is a private documentation assistance service operating as a unit of Vakil360.",
      "We provide professional assistance with Gazette publication and name-change documentation, including services guided by legal professionals and advocates.",
      "Gazette360 is not a government department, government agency or official Gazette publication authority.",
      "We assist clients in understanding applicable procedures, preparing documentation and coordinating the relevant publication formalities. The final decision regarding acceptance, processing and publication rests solely with the concerned government authority.",
    ],
  },
  {
    number: "3",
    title: "Nature and Scope of Services",
    paragraphs: ["Our services may include:"],
    bullets: [
      "Gazette publication assistance for name change",
      "Surname change documentation",
      "Name correction and spelling correction",
      "Affidavit drafting and documentation assistance",
      "Newspaper publication coordination",
      "Preparation and review of supporting documents",
      "Gazette publication assistance for NRIs",
      "Guidance regarding name-change documentation for personal and official records",
    ],
    afterBullets: [
      "The exact scope of services will depend on the client's requirements, the applicable procedure and the service package agreed upon.",
      "Any additional service not included in the agreed scope may be charged separately.",
    ],
  },
  {
    number: "4",
    title: "Advocate-Guided Professional Assistance",
    paragraphs: [
      "Gazette360 provides advocate-guided documentation assistance through legal professionals associated with or engaged by Vakil360, where applicable.",
      "The nature of professional involvement will depend on the service engaged by the client.",
      "The submission of an enquiry or use of this website alone does not automatically create an advocate-client relationship.",
      "Where legal consultation or representation is specifically agreed upon, the professional engagement will be subject to the applicable terms, scope of work and professional obligations.",
      "Nothing on this website shall be interpreted as a guarantee of legal advice, representation or a particular outcome unless expressly agreed in writing.",
    ],
  },
  {
    number: "5",
    title: "Government Procedures and Publication",
    paragraphs: [
      "Gazette publication is subject to the applicable rules, procedures, documentation requirements and approval of the concerned government authority.",
      "Gazette360 does not control the functioning, processing time, decisions or publication schedules of government departments.",
      "We do not guarantee:",
    ],
    bullets: [
      "Acceptance of any application by the government authority",
      "Approval or publication of a name change",
      "A specific publication date or processing timeline",
      "Acceptance of a Gazette notification by a passport office, bank, educational institution, employer or any other authority",
      "Approval of any application where documents or eligibility requirements are not satisfied",
    ],
    afterBullets: [
      "Clients are responsible for checking whether a Gazette publication is sufficient for their intended purpose and whether additional procedures are required by the relevant institution.",
    ],
  },
  {
    number: "6",
    title: "Client Responsibilities",
    paragraphs: ["Clients agree to:"],
    bullets: [
      "Provide accurate, complete and genuine information.",
      "Submit valid identity proof, address proof and other required documents.",
      "Ensure that the proposed name or surname change is lawful.",
      "Review all drafts, affidavits and application details before signing or submission.",
      "Sign documents personally wherever required by law.",
      "Cooperate with requests for additional documents or clarification.",
      "Inform Gazette360 of any relevant facts that may affect the application.",
      "Make payments according to the agreed service terms.",
    ],
    afterBullets: [
      "Clients shall not submit forged, altered, misleading or fraudulent documents or request assistance for any unlawful purpose.",
      "Gazette360 reserves the right to decline or discontinue a matter if false information, suspicious documents or unlawful intentions are identified.",
    ],
  },
  {
    number: "7",
    title: "Service Fees and Payments",
    paragraphs: [
      "The service fees will be communicated to the client before commencement of the relevant service.",
      "Depending on the matter, the total charges may include:",
    ],
    bullets: [
      "Professional documentation or drafting fees",
      "Newspaper publication charges",
      "Government or official fees",
      "Courier, printing or other administrative expenses",
      "Additional charges for special requirements or corrections",
    ],
    afterBullets: [
      "Government fees and third-party charges may vary depending on the applicable procedure and the requirements of the concerned authority.",
      "Payments must be made through the payment methods communicated by Gazette360.",
      "Any applicable taxes will be charged in accordance with law.",
      "The client is responsible for confirming the agreed service package and payment terms before making payment.",
    ],
  },
  {
    number: "8",
    title: "Cancellation and Refund Policy",
    paragraphs: [
      "Refunds, if applicable, will be governed by the separately published Refund Policy of Gazette360 and the service agreement communicated to the client.",
      "Generally:",
    ],
    bullets: [
      "Service fees for work already completed may not be refundable.",
      "Government fees, newspaper publication charges, courier charges and other third-party expenses already paid or committed may not be refundable.",
      "If a service has not commenced, a refund may be considered subject to applicable administrative charges and the agreed refund policy.",
      "If an application is rejected by a government authority, refund eligibility will depend on the reason for rejection, the work completed and the applicable refund terms.",
      "No refund will be available for delays or rejection caused by incorrect information, incomplete documents, client non-cooperation or circumstances beyond our control, subject to applicable law.",
    ],
    afterBullets: [
      "Clients are encouraged to review the Refund Policy before making payment.",
    ],
  },
  {
    number: "9",
    title: "Processing Time and Delays",
    paragraphs: [
      "Any processing time communicated by Gazette360 is an estimated timeframe only.",
      "Actual processing may depend on:",
    ],
    bullets: [
      "Government processing schedules",
      "Verification of documents",
      "Newspaper publication schedules",
      "Additional requirements imposed by authorities",
      "Public holidays or administrative delays",
      "Client response time",
      "Technical or procedural issues",
    ],
    afterBullets: [
      "Gazette360 shall not be responsible for delays caused by government authorities, third-party service providers or circumstances beyond our reasonable control.",
    ],
  },
  {
    number: "10",
    title: "Corrections and Revisions",
    paragraphs: ["Clients must carefully verify all personal details, including:"],
    bullets: [
      "Existing name",
      "Proposed new name",
      "Father's or mother's name, where applicable",
      "Address",
      "Date of birth, where applicable",
      "Spelling and other identifying particulars",
    ],
    afterBullets: [
      "Any correction requested after drafting, publication or submission may involve additional charges.",
      "Gazette360 shall not be responsible for errors arising from incorrect information supplied or approved by the client.",
      "Where an error is caused solely by our documentation process, we will review the matter and take reasonable corrective steps within the agreed scope of service.",
    ],
  },
  {
    number: "11",
    title: "Privacy and Confidentiality",
    paragraphs: [
      "Gazette360 understands the sensitive nature of identity-related documents.",
      "We take reasonable steps to protect personal information and documents shared with us.",
      "Client information may be used for:",
    ],
    bullets: [
      "Processing enquiries and service requests",
      "Preparing documentation",
      "Coordinating publication procedures",
      "Communicating with relevant service providers or authorities",
      "Maintaining service and payment records",
      "Complying with applicable legal obligations",
    ],
    afterBullets: [
      "Documents may be shared with government authorities, newspaper publishers, authorised service providers or other relevant parties only where reasonably necessary for the requested service or as required by law.",
      "Our collection, use and handling of personal information are further governed by our Privacy Policy.",
    ],
  },
  {
    number: "12",
    title: "Website Content and Intellectual Property",
    paragraphs: [
      "All website content, including text, graphics, logos, designs, layouts and branding, belongs to Gazette360, Vakil360 or their respective authorised owners, unless otherwise stated.",
      "No content may be copied, reproduced, modified, distributed or commercially used without prior written permission.",
      "Clients may use documents prepared specifically for their own application for the intended purpose, subject to applicable law and the agreed service terms.",
    ],
  },
  {
    number: "13",
    title: "Website Use and Prohibited Activities",
    paragraphs: ["Users agree not to:"],
    bullets: [
      "Provide false or misleading information",
      "Use the website for unlawful purposes",
      "Upload forged or fraudulent documents",
      "Impersonate another person",
      "Attempt unauthorised access to the website or its systems",
      "Interfere with website functionality",
      "Copy or misuse website content",
      "Use our services to facilitate fraud, identity misuse or other illegal activities",
    ],
    afterBullets: [
      "Gazette360 reserves the right to suspend or refuse service where misuse or unlawful activity is suspected.",
    ],
  },
  {
    number: "14",
    title: "Limitation of Liability",
    paragraphs: [
      "Gazette360 will make reasonable efforts to provide documentation assistance with care and professionalism.",
      "However, to the extent permitted by applicable law, Gazette360 shall not be liable for:",
    ],
    bullets: [
      "Decisions or actions of government authorities",
      "Rejection or delay of applications by third parties",
      "Consequential losses arising from publication delays",
      "Losses caused by incorrect information supplied by the client",
      "Failure of another institution to accept a Gazette notification",
      "Technical interruptions or website unavailability",
      "Circumstances beyond our reasonable control",
    ],
    afterBullets: [
      "Nothing in these Terms excludes or limits any liability that cannot legally be excluded or limited under applicable law.",
    ],
  },
  {
    number: "15",
    title: "Indemnification",
    paragraphs: [
      "Clients agree to be responsible for the accuracy and legality of the information and documents they provide.",
      "To the extent permitted by law, clients shall indemnify and hold Gazette360, Vakil360 and their authorised representatives harmless from claims, losses or expenses arising directly from:",
    ],
    bullets: [
      "False or fraudulent information provided by the client",
      "Misuse of our services",
      "Violation of these Terms",
      "Unlawful use of documents or publications",
      "Infringement of third-party rights by materials supplied by the client",
    ],
    afterBullets: [
      "This clause does not apply to losses caused by our own unlawful conduct or liability that cannot legally be transferred.",
    ],
  },
  {
    number: "16",
    title: "Third-Party Services and External Links",
    paragraphs: [
      "Our services may involve third-party publishers, government portals, courier services, payment providers or other service providers.",
      "We do not control the independent policies, systems, processing times or decisions of such third parties.",
      "External website links are provided for convenience. Gazette360 is not responsible for the content, availability or policies of external websites.",
    ],
  },
  {
    number: "17",
    title: "Modification or Discontinuation of Services",
    paragraphs: [
      "Gazette360 reserves the right to modify, update, suspend or discontinue any part of its website or services where necessary.",
      "We may also revise service fees, procedures or these Terms from time to time.",
      "Updated Terms will be published on our website with the revised date.",
      "Continued use of our website or services after an update constitutes acceptance of the revised Terms, to the extent permitted by law.",
    ],
  },
  {
    number: "18",
    title: "Termination of Services",
    paragraphs: ["Gazette360 may suspend or terminate a service engagement where:"],
    bullets: [
      "The client provides false or fraudulent information",
      "The client requests unlawful assistance",
      "Required documents or payments are not provided",
      "The client violates these Terms",
      "Continuation of the service becomes legally or procedurally inappropriate",
    ],
    afterBullets: [
      "Any outstanding payments, refund eligibility and obligations relating to work already completed will be handled in accordance with the agreed service terms and applicable law.",
    ],
  },
  {
    number: "19",
    title: "Governing Law and Jurisdiction",
    paragraphs: [
      "These Terms and Conditions shall be governed by the laws of India.",
      "Subject to applicable law, disputes arising out of or relating to these Terms or our services shall be subject to the jurisdiction of the competent courts at the location of the registered or principal office of Vakil360, as disclosed in our official business details.",
      "Nothing in this clause limits any statutory rights or jurisdiction that may apply under law.",
    ],
  },
  {
    number: "20",
    title: "Severability",
    paragraphs: [
      "If any provision of these Terms is held to be invalid, unlawful or unenforceable, the remaining provisions shall continue to remain in effect to the extent permitted by law.",
    ],
  },
  {
    number: "21",
    title: "Contact Information",
    paragraphs: [
      "For questions, service enquiries or clarification regarding these Terms, please contact:",
      "Gazette360 – Gazette Publication Services (A Unit of Vakil360)",
      "Website: www.gazettepublicationservices.com",
      "Email: inquiry@gazettepublicationservices.com",
      "Phone / WhatsApp: +91-9703773044",
      "Address: Chamber No. 619, Gate No. 7, Patiala House Court, New Delhi - 110001.",
      "Mobile: +91-9703773044",
      "Gazette360 – Your Name. Your Identity. Guided by Legal Professionals.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentPage
      breadcrumbLabel="Terms & Conditions"
      title="Terms and Conditions"
      lastUpdated="29 November 2026"
      sections={termsSections}
      showContactAddresses
    />
  );
}
