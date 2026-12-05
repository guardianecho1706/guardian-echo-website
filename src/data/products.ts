import type { IconName } from "../components/Icon";

export type Product = {
  id: string;
  name: string;
  category: string;
  eyebrow: string;
  tagline: string;
  description: string;
  accent: "cyan" | "violet";
  icon: IconName;
  features: { title: string; description: string; icon: IconName }[];
  process: string[];
  processDescription: string[];
  audiencesTitle: string;
  audiences: string[];
  differentiators?: string[];
  vision: string;
};

export const products: Product[] = [
  {
    id: "guardianecho",
    name: "GUARDIANECHO",
    category: "For individuals",
    eyebrow: "Intelligent personal safety",
    tagline: "Every Scream Heard. Every Life Protected.",
    description:
      "GuardianEcho is an AI-powered personal safety application designed to recognize potential distress situations and help individuals reach emergency assistance when they cannot manually call for help.",
    accent: "cyan",
    icon: "shield",
    features: [
      {
        title: "AI-Powered Scream Detection",
        description:
          "Analyses audio to identify potential human distress screams, reducing dependence on manual emergency activation.",
        icon: "pulse",
      },
      {
        title: "Intelligent Voice Verification",
        description:
          "Uses customizable detection sensitivity and a prerecorded voice reference to help reduce false alerts.",
        icon: "mic",
      },
      {
        title: "Automatic Emergency Alerts",
        description:
          "Initiates configured emergency notifications when a potential emergency is confirmed and not cancelled.",
        icon: "send",
      },
      {
        title: "Location Sharing",
        description:
          "Shares relevant location information with configured emergency contacts during an emergency.",
        icon: "location",
      },
      {
        title: "Emergency Contact Management",
        description: "Allows users to configure primary and additional emergency contacts.",
        icon: "users",
      },
      {
        title: "Manual SOS Activation",
        description:
          "Provides an alternative way to send emergency alerts without relying on scream detection.",
        icon: "phone",
      },
      {
        title: "Alert Cancellation",
        description:
          "Allows users to cancel an incorrectly triggered detection during the warning period.",
        icon: "check",
      },
    ],
    process: ["Detection", "Verification", "Alert", "Response"],
    processDescription: [
      "Audio monitoring identifies a potential distress event.",
      "The detected audio is evaluated using the configured verification approach.",
      "After a cancellation window, the emergency notification workflow begins.",
      "Configured contacts receive relevant alert and location information.",
    ],
    audiencesTitle: "Designed for real life",
    audiences: [
      "Individuals travelling alone",
      "Women concerned about personal safety",
      "Students and commuters",
      "Anyone seeking an additional layer of emergency preparedness",
    ],
    vision:
      "To make personal safety more intelligent, accessible and responsive through technology designed around real-world emergency situations.",
  },
  {
    id: "axonrome",
    name: "AXONROME",
    category: "For enterprise",
    eyebrow: "Media integrity intelligence",
    tagline: "Detect. Explain. Trace. Review. Document.",
    description:
      "AXONROME is an AI-powered deepfake detection and media-integrity assessment system designed to evaluate whether video and audio content shows signs consistent with manipulation.",
    accent: "violet",
    icon: "scan",
    features: [
      {
        title: "Multi-Layer Forensic Analysis",
        description:
          "Seven complementary layers examine pixel integrity, synchrony, frequency, time, biometrics, voice and learned face forgery.",
        icon: "layers",
      },
      {
        title: "Evidence-Aware Validation",
        description:
          "Layers without sufficient usable evidence are excluded rather than incorrectly interpreted as clean.",
        icon: "check",
      },
      {
        title: "Bayesian Evidence Fusion",
        description:
          "Available forensic signals are combined according to reliability into a session-level probabilistic assessment.",
        icon: "database",
      },
      {
        title: "Timestamped Findings",
        description:
          "Suspicious findings connect to precise analysis windows, helping reviewers investigate relevant moments.",
        icon: "pulse",
      },
      {
        title: "Participant & Speech Analysis",
        description:
          "Provides participant identification, speaking observations and transcription where evidence allows.",
        icon: "users",
      },
      {
        title: "Explainable Forensic Reporting",
        description:
          "Generates structured reports with layer findings, timestamps, context and explicit limitations.",
        icon: "eye",
      },
      {
        title: "Human-Review Support",
        description:
          "Presents evidence behind an assessment instead of an unexplained real-or-fake classification.",
        icon: "fingerprint",
      },
    ],
    process: ["Capture", "Analyse", "Validate", "Fuse", "Report"],
    processDescription: [
      "Video, screen content and available system audio are collected.",
      "Analysis windows are examined through seven forensic layers.",
      "Evidence availability is evaluated independently for each layer.",
      "Available signals are combined through Bayesian evidence fusion.",
      "A traceable forensic-style report documents findings and limitations.",
    ],
    audiencesTitle: "Enterprise applications",
    audiences: [
      "Financial services and high-value communications",
      "KYC, remote identity and compliance workflows",
      "Recruitment and remote interview review",
      "Legal testimony and remote proceedings",
      "Government, defence and sensitive intelligence",
      "Media, journalism and viral-content triage",
      "Insurance claims and submitted video evidence",
    ],
    differentiators: [
      "Seven complementary forensic layers instead of a single detector",
      "Evidence-aware assessment that makes uncertainty visible",
      "Explainable findings rather than an opaque score",
      "Traceable timestamps and session context",
      "Explicit handling of insufficient evidence",
      "A human-review-oriented investigation workflow",
    ],
    vision:
      "To make digital media verification more transparent, explainable and evidence-driven, helping organizations make better-informed decisions when the authenticity of audio and video matters.",
  },
];

export function getProduct(id?: string) {
  return products.find((product) => product.id === id);
}
