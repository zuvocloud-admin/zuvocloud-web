import type { ProjectsData } from "@/types/content";

export const projectsConfig: ProjectsData = {
  sectionLabel: "Hands-On Projects • 5 Real-World Builds",
  heading: "Learn by Building Real-World AI Applications",
  description:
    "Participants will work on practical projects throughout the program.",
  items: [
    {
      number: 1,
      title: "Enterprise Document AI Assistant",
      description:
        "Build a chatbot that understands documents and answers questions using RAG, embeddings and vector search.",
      stack: ["RAG", "Embeddings", "Vector Search", "LLMs"],
      icon: "file-text",
    },
    {
      number: 2,
      title: "Agentic AI Assistant",
      description:
        "Build an AI agent that interacts with external tools and APIs using function calling and MCP.",
      stack: ["Function Calling", "MCP", "Tool Integration", "Agent Workflows"],
      icon: "bot",
    },
    {
      number: 3,
      title: "Voice-Enabled AI Assistant",
      description:
        "Develop an AI assistant that can listen, understand and respond using speech recognition, LLMs and text-to-speech.",
      stack: ["ASR / Whisper", "LLMs", "Text-to-Speech", "Audio Pipelines"],
      icon: "mic",
    },
    {
      number: 4,
      title: "Vision AI Application",
      description:
        "Build an application that understands images and video using computer vision and Vision Language Models.",
      stack: ["Computer Vision", "VLMs", "YOLO", "Video Analysis"],
      icon: "eye",
    },
    {
      number: 5,
      title: "Production-Ready AI Application",
      description:
        "Design and deploy an AI-powered application using Python, FastAPI, databases, Docker and cloud-native architecture.",
      stack: ["Python", "FastAPI", "Databases", "Docker", "Cloud-Native"],
      icon: "rocket",
    },
  ],
};
