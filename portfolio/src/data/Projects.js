
export const projects = [
  {
    id: 1,
    name: "MerchMate AI",
    subtitle: "Multi-Tenant E-Commerce Automation SaaS",
    description:
      "An AI-powered e-commerce automation platform that helps store owners manage products, monitor store activity, and automate business workflows.",
    features: [
      "Multi-tenant data isolation",
      "JWT authentication and role-based access",
      "Background jobs using Redis and BullMQ",
      "AI-powered product descriptions and review analysis",
    ],
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Groq AI",
      "React",
    ],
    liveUrl: "https://merch-mate-ai.vercel.app/",
    githubUrl: null,
  },
  {
    id: 2,
    name: "TubeMind AI",
    subtitle: "YouTube RAG Assistant",
    description:
      "An AI-powered YouTube assistant that uses video transcripts and semantic search to answer questions with relevant source context.",
    features: [
      "YouTube transcript extraction and processing",
      "Gemini embeddings and Qdrant vector search",
      "Context-aware answers using Groq",
      "PostgreSQL chat history and authentication",
    ],
    technologies: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Qdrant",
      "Gemini",
      "Groq",
      "React",
    ],
    liveUrl: "https://tube-mind-ai-five.vercel.app/",
    githubUrl: null,
  },
  {
    id: 3,
    name: "ShopMind AI",
    subtitle: "AI-Powered E-Commerce Platform",
    description:
      "A full-stack e-commerce application featuring AI-powered product discovery through text, images, and natural language.",
    features: [
      "Multimodal product search",
      "AI shopping assistant with streaming responses",
      "Cart, orders, and product reviews",
      "Razorpay payment integration",
    ],
    technologies: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "Cloudinary",
      "Razorpay",
    ],
    liveUrl: "https://shop-mind-ai-psi.vercel.app/",
    githubUrl: null,
  },
];
