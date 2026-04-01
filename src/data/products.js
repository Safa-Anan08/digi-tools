import designImg from "../assets/icons/design-tool.png";
import operationImg from "../assets/icons/operation.png";
import portfolioImg from "../assets/icons/portfolio.png";
import socialImg from "../assets/icons/social-media.png";
import writingImg from "../assets/icons/writing.png";
export const products = [
  {
    id: 1,
    name: "AI Writing Pro",
    description: "Generate blogs & content with AI",
    price: 29,
    period: "monthly",
    tag: "Popular",
    tagType: "popular",
    features: ["Unlimited AI generations", "Grammar checker", "50+ templates"],
    icon: designImg,
  
  },
  {
    id: 2,
    name: "Design Templates Pack",
    description: "Social media templates",
    price: 49,
    period: "one-time",
    tag: "Best Seller",
    tagType: "best seller",
    features: ["2000+ templates", "Commercial license", "Monthly updates"],
    icon: operationImg,
  },
  {
    id: 3,
    name: "Stock Assets",
    description: "Premium images & videos",
    price: 19,
    period: "monthly",
    tag: "New",
    tagType: "new",
    features: ["1M+ assets", "No attribution", "Commercial use"],
    icon: portfolioImg,
  },
  {
    id: 4,
    name: "Automation Toolkit",
    description: "Automate workflows",
    price: 79,
    period: "yearly",
    tag: "Popular",
    tagType: "popular",
    features: ["50+ automations", "API access", "Integrations"],
    icon: socialImg,
  },
  {
    id: 5,
    name: "Resume Builder",
    description: "Create ATS-friendly resumes",
    price: 15,
    period: "one-time",
    tag: "New",
    tagType: "new",
    features: ["100+ templates", "PDF export", "ATS optimization"],
    icon: writingImg,
  },
  {
    id: 6,
    name: "Social Media Kit",
    description: "Content creation toolkit",
    price: 25,
    period: "monthly",
    tag: "Best Seller",
    tagType: "best seller",
    features: ["Post scheduler", "Analytics", "Templates"],
    icon: designImg,
  }
];