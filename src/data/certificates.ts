export interface Certificate {
  id: string;
  name: string;
  code?: string;
  issuer: string;
  /** public credential page, when one exists */
  url?: string;
  date?: string;
}

/**
 * Every linked entry below was verified against the live certificate page —
 * title, recipient and issue date read directly from the credential.
 */
export const certificates: Certificate[] = [
  {
    id: "aws-cloud-foundations",
    name: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
  },
  {
    id: "deep-learning-tensorflow",
    name: "Deep Learning with TensorFlow",
    code: "ML0120EN",
    issuer: "IBM · Etrain Education",
    url: "https://courses.etrain.skillsnetwork.site/certificates/25f038cdba66418a9b515340be811fa1",
    date: "April 2026",
  },
  {
    id: "watson-services",
    name: "Watson Services — Rapid Development for AI",
    code: "CERDAI1IN",
    issuer: "IBM Career Education Program",
    url: "https://courses.ibmcep.cognitiveclass.ai/certificates/95e152f2240743c1bc374d373ff81301",
    date: "October 2025",
  },
  {
    id: "watson-studio",
    name: "IBM Watson Studio",
    code: "CEWAST1IN",
    issuer: "IBM Career Education Program",
    url: "https://courses.ibmcep.cognitiveclass.ai/certificates/7897877e162749f8b032496c04643856",
    date: "April 2026",
  },
  {
    id: "data-visualisation",
    name: "Data Visualisation",
    code: "CEDV1IN",
    issuer: "IBM Career Education Program",
    url: "https://courses.ibmcep.cognitiveclass.ai/certificates/afd9aa37a4264131894a2c1e1ec4b0a7",
    date: "July 2024",
  },
  {
    id: "rdbms",
    name: "RDBMS",
    code: "CEDBMSQ1IN",
    issuer: "IBM Career Education Program",
    url: "https://courses.ibmcep.cognitiveclass.ai/certificates/5eaa1afb9bc04385a0ccc00c5379ab1f",
    date: "February 2024",
  },
];
