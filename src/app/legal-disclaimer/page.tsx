import type { Metadata } from "next";
import { LegalDocumentPage, type LegalSection } from "@/components/legal-doc-layout";

export const metadata: Metadata = {
  title: "Legal Disclaimer | Gazette360 – Gazette Publication Services",
  description:
    "Read the official Legal Disclaimer for Gazette360 – Gazette Publication Services (A Unit of Vakil360). Understand our role as a private documentation assistance service.",
  alternates: { canonical: "/legal-disclaimer" },
};

const disclaimerSections: LegalSection[] = [
  {
    number: "1",
    title: "General Disclaimer",
    paragraphs: [
      "The information provided on the Gazette360 website is intended for general informational, educational and service-related purposes only.",
      "Gazette360 is a private documentation assistance service operating as a unit of Vakil360. We provide assistance with Gazette publication, name change, surname change, name correction, affidavit drafting and related documentation procedures.",
      "Although we make reasonable efforts to maintain accurate and useful information, we do not warrant that all information on this website is complete, current, accurate or applicable to every individual circumstance.",
      "Users are advised to independently verify the applicable requirements with the concerned government authority or qualified legal professional before acting upon any information.",
    ],
  },
  {
    number: "2",
    title: "No Automatic Legal Advice",
    paragraphs: [
      "The information available on this website does not, by itself, constitute legal advice, a legal opinion or a recommendation regarding any particular legal matter.",
      "Every name-change or Gazette publication matter may involve different facts, documentation requirements and legal considerations.",
      "Users should not rely solely on website content, articles, advertisements, social media posts or general procedural information when making legal decisions.",
      "Where legal advice is required, users should obtain appropriate advice from a qualified advocate or legal professional after providing the relevant facts and documents.",
    ],
  },
  {
    number: "3",
    title: "No Automatic Advocate-Client Relationship",
    paragraphs: [
      "Visiting this website, submitting an enquiry, communicating through WhatsApp, email or telephone, or purchasing a documentation service does not automatically establish an advocate-client relationship.",
      "An advocate-client relationship may arise only where professional legal services are specifically engaged and accepted, subject to the applicable professional rules and engagement terms.",
      "Where advocate-guided assistance is provided, the scope of such assistance will depend on the service agreed upon with the client.",
    ],
  },
  {
    number: "4",
    title: "Nature of Gazette360 Services",
    paragraphs: [
      "Gazette360 provides documentation assistance and procedural coordination relating to Gazette publication and name-change matters.",
      "Our services may include:",
    ],
    bullets: [
      "Name change and surname change documentation",
      "Name correction and spelling correction",
      "Affidavit drafting assistance",
      "Newspaper publication coordination",
      "Preparation of supporting documents",
      "Gazette publication application assistance",
      "Guidance regarding documentation for NRIs",
    ],
    afterBullets: [
      "Gazette360 is not a government department, government agency or official Gazette publication authority.",
      "We do not exercise any government power or authority and cannot independently approve, issue or guarantee an official Gazette notification.",
    ],
  },
  {
    number: "5",
    title: "Government Approval and Publication",
    paragraphs: [
      "All Gazette publication applications are subject to the applicable rules, procedures, eligibility requirements and decisions of the concerned government authority.",
      "Gazette360 does not control the acceptance, verification, approval, rejection or publication of any application.",
      "We do not guarantee:",
    ],
    bullets: [
      "Acceptance of an application",
      "Approval of a proposed name or surname change",
      "Publication of a Gazette notification",
      "A specific processing or publication timeline",
      "Acceptance of a Gazette notification by another institution",
    ],
    afterBullets: [
      "Any processing time communicated by us is an estimate only.",
      "The final decision rests with the concerned government authority.",
    ],
  },
  {
    number: "6",
    title: "Professional Services and Judgment",
    paragraphs: [
      "Gazette360 aims to provide documentation assistance with care, professionalism and attention to applicable procedures.",
      "However, the selection of a legal or documentation service provider is an important decision.",
      "Users should consider their individual circumstances, the nature of the service required and the qualifications of the professional engaged.",
      "Any information or guidance provided by our professionals should be considered within the scope of the service agreed upon.",
      "Clients are encouraged to seek independent legal advice where their matter involves complex legal issues, disputes, criminal proceedings, court orders or other special circumstances.",
    ],
  },
  {
    number: "7",
    title: "Accuracy of Client Information",
    paragraphs: [
      "Gazette360 relies on the information and documents provided by clients.",
      "Clients are responsible for ensuring that all information submitted is true, complete, accurate and genuine.",
      "We shall not be responsible for consequences arising from incorrect or incomplete information supplied by the client, including errors in:",
    ],
    bullets: [
      "Existing name or proposed new name",
      "Surname or spelling",
      "Date of birth",
      "Parent's or spouse's name",
      "Residential address",
      "Identity or supporting documents",
    ],
    afterBullets: [
      "Clients must carefully review all documents and drafts before signing, approving or submitting them.",
    ],
  },
  {
    number: "8",
    title: "Gazette Publication and Identity Records",
    paragraphs: [
      "A Gazette notification may be required for certain name-change or identity-related procedures.",
      "However, publication of a name change does not automatically update all personal or official records.",
      "Additional procedures may be required with passport authorities, Aadhaar authorities, banks, educational institutions, employers, government departments or other organisations.",
      "Gazette360 does not guarantee that a Gazette notification alone will be sufficient for every purpose.",
      "Users are responsible for verifying the requirements of the institution where they intend to use the notification.",
    ],
  },
  {
    number: "9",
    title: "No Guarantee of Results",
    paragraphs: [
      "Gazette360 provides assistance based on the information, documents and requirements available at the time of service.",
      "We do not guarantee any particular result, approval, publication, acceptance or legal outcome.",
      "Any statements regarding convenience, assistance or estimated processing times should not be interpreted as a promise of government approval or a guaranteed result.",
    ],
  },
  {
    number: "10",
    title: "Disclaimer of Warranties",
    paragraphs: [
      "To the extent permitted by applicable law, the website and its content are provided on an “as is” and “as available” basis.",
      "We do not make warranties, express or implied, regarding:",
    ],
    bullets: [
      "Accuracy or completeness of website information",
      "Suitability of information for a particular purpose",
      "Continuous availability of the website",
      "Error-free operation of the website",
      "Uninterrupted access to online services",
      "Acceptance or approval of any application",
    ],
    afterBullets: [
      "Nothing in this section excludes any warranty or obligation that cannot legally be excluded under applicable law.",
    ],
  },
  {
    number: "11",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Gazette360, Vakil360 and their authorised representatives shall not be liable for losses arising from:",
    ],
    bullets: [
      "Reliance on general website information",
      "Government rejection or delay of an application",
      "Failure of another institution to accept a Gazette notification",
      "Incorrect information supplied by the client",
      "Delays caused by third-party service providers",
      "Website interruptions or technical issues",
      "Circumstances beyond our reasonable control",
    ],
    afterBullets: [
      "This limitation does not exclude liability for fraud, wilful misconduct, negligence or any other liability that cannot legally be excluded or limited.",
    ],
  },
  {
    number: "12",
    title: "External Links and Third-Party Content",
    paragraphs: [
      "Our website may contain links to government portals, newspaper publishers, payment providers or other external websites.",
      "Such links are provided for convenience or informational purposes only.",
      "Gazette360 does not control or guarantee the accuracy, security, availability or content of third-party websites.",
      "Users should review the applicable terms and privacy policies of external websites before using their services.",
    ],
  },
  {
    number: "13",
    title: "Jurisdictional and Legal Limitations",
    paragraphs: [
      "The information on this website is primarily intended for matters relating to Gazette publication and name-change documentation under applicable Indian procedures.",
      "Legal requirements may differ depending on the applicant's location, citizenship, residence, personal circumstances and the authority concerned.",
      "Users residing outside India, including NRIs, should verify the applicable requirements before proceeding.",
      "Nothing on this website should be interpreted as legal advice applicable to every jurisdiction.",
    ],
  },
  {
    number: "14",
    title: "User Responsibility",
    paragraphs: ["By using this website or engaging our services, users acknowledge that:"],
    bullets: [
      "They are responsible for verifying the information relevant to their matter.",
      "They must provide genuine and accurate documents.",
      "They should carefully review documents before approval or submission.",
      "They should obtain individual legal advice where necessary.",
      "They must comply with applicable laws and government procedures.",
      "They should act promptly where a matter involves a legal deadline.",
    ],
    afterBullets: [
      "Users must not use our website or services for fraud, impersonation, identity misuse or any unlawful purpose.",
    ],
  },
  {
    number: "15",
    title: "Emergency and Time-Sensitive Matters",
    paragraphs: [
      "This website is not intended to provide emergency legal assistance.",
      "If your matter involves an urgent court deadline, police matter, legal notice, criminal proceedings or any other time-sensitive legal issue, you should promptly contact a qualified advocate or the appropriate authority.",
      "Do not rely solely on website information or online communication where immediate legal action is required.",
    ],
  },
  {
    number: "16",
    title: "Website Availability and Technical Issues",
    paragraphs: [
      "We make reasonable efforts to maintain the availability and functionality of our website.",
      "However, we do not guarantee uninterrupted access or that the website will always be free from errors, viruses or technical interruptions.",
      "Users are responsible for taking appropriate precautions when accessing websites and transmitting documents electronically.",
    ],
  },
  {
    number: "17",
    title: "Updates and Changes",
    paragraphs: [
      "Gazette360 reserves the right to modify, update, remove or discontinue website content or services at any time.",
      "This Legal Disclaimer may be revised from time to time to reflect changes in our services, website practices or applicable laws.",
      "The updated version will be published on this page with a revised “Last Updated” date.",
    ],
  },
  {
    number: "18",
    title: "Governing Law",
    paragraphs: [
      "This Legal Disclaimer shall be governed by the laws of India.",
      "Any dispute relating to this Disclaimer shall be subject to the jurisdiction of the competent courts in accordance with applicable law and the jurisdiction clause contained in our Terms and Conditions.",
    ],
  },
  {
    number: "19",
    title: "Severability",
    paragraphs: [
      "If any provision of this Legal Disclaimer is found to be invalid, unlawful or unenforceable, the remaining provisions shall continue to remain in effect to the extent permitted by law.",
      "The invalid provision shall be interpreted or modified to the extent necessary to make it enforceable, where legally permissible.",
    ],
  },
  {
    number: "20",
    title: "User Acknowledgment",
    paragraphs: [
      "By accessing or using the Gazette360 website, users acknowledge that they have read and understood this Legal Disclaimer.",
      "Users understand that website information is general in nature, that government publication is subject to the concerned authority's decision, and that individual legal advice may be necessary depending on their circumstances.",
    ],
  },
  {
    number: "21",
    title: "Contact Information",
    paragraphs: [
      "For questions or clarification regarding this Legal Disclaimer, please contact:",
      "Gazette360 – Gazette Publication Services (A Unit of Vakil360)",
      "Website: www.gazettepublicationservices.com",
      "Email: inquiry@gazettepublicationservices.com",
      "Phone / WhatsApp: +91-9703773044",
      "Gazette360 – Your Name. Your Identity. Guided by Legal Professionals.",
    ],
  },
];

export default function LegalDisclaimerPage() {
  return (
    <LegalDocumentPage
      breadcrumbLabel="Legal Disclaimer"
      title="Legal Disclaimer"
      lastUpdated="29 November 2026"
      sections={disclaimerSections}
      showContactAddresses
    />
  );
}
