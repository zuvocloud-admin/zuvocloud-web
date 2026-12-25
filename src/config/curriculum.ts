import type { CurriculumData } from "@/types/content";

export const curriculumConfig: CurriculumData = {
  sectionLabel: "What Will You Learn? • 8 Industry Modules",
  heading:
    "Master the Technologies Powering the Next Generation of AI Applications",
  description:
    "From Transformer fundamentals and RAG to Agentic AI, MCP, Vision Language Models, Voice AI, open-source model deployment and production architecture.",
  modules: [
    {
      number: 1,
      title: "Generative AI & LLM Fundamentals",
      tag: "Core Foundations",
      topics: [
        "Understanding Generative AI and LLM architecture.",
        "How Transformers and attention mechanisms work.",
        "Tokens, embeddings and context windows.",
        "Prompt engineering and structured outputs.",
        "Working with OpenAI, Gemini and open-source models.",
      ],
    },
    {
      number: 2,
      title: "Retrieval-Augmented Generation (RAG)",
      tag: "Data & Retrieval",
      topics: [
        "Understanding RAG architecture.",
        "Document ingestion and processing.",
        "Embeddings and vector databases.",
        "Semantic search and similarity search.",
        "FAISS, ChromaDB and PostgreSQL with pgvector.",
        "Advanced RAG techniques.",
      ],
    },
    {
      number: 3,
      title: "Agentic AI & MCP",
      tag: "Agents & Tools",
      topics: [
        "AI agents and agentic workflows.",
        "Function calling and tool integration.",
        "Multi-agent architectures.",
        "Model Context Protocol (MCP).",
        "Agent memory and orchestration.",
        "Human-in-the-loop and guardrails.",
      ],
    },
    {
      number: 4,
      title: "Vision Language Models (VLM)",
      tag: "Multimodal AI",
      topics: [
        "Understanding multimodal AI.",
        "Image understanding and visual reasoning.",
        "Video analysis and frame extraction.",
        "OCR and visual question answering.",
        "Integrating computer vision with LLMs.",
        "YOLO and VLM integration.",
      ],
    },
    {
      number: 5,
      title: "Voice AI Applications",
      tag: "Audio & Speech",
      topics: [
        "Automatic Speech Recognition (ASR).",
        "Speech-to-text using Whisper.",
        "Text-to-speech integration.",
        "Building voice-enabled AI assistants.",
        "Real-time audio pipelines.",
        "Voice AI performance optimization.",
      ],
    },
    {
      number: 6,
      title: "Open-Source LLMs & Model Deployment",
      tag: "Local & Self-Hosted",
      topics: [
        "Working with open-source LLMs.",
        "Hugging Face ecosystem.",
        "Local model deployment.",
        "Ollama and vLLM.",
        "Model quantization: INT4, INT8 and FP16.",
        "GPU and CPU inference.",
        "OpenVINO fundamentals.",
      ],
    },
    {
      number: 7,
      title: "Production AI Application Architecture",
      tag: "Production Ops",
      topics: [
        "Building AI-powered microservices.",
        "FastAPI and Spring Boot integration.",
        "Database and vector database integration.",
        "Docker containerization.",
        "Kubernetes deployment.",
        "Monitoring, logging and performance optimization.",
        "Security and scalability.",
      ],
    },
    {
      number: 8,
      title: "AI System Design & Capstone Project",
      tag: "Architecture",
      topics: [
        "Designing end-to-end AI applications.",
        "AI application HLD and LLD.",
        "Model selection and architecture trade-offs.",
        "Cost and performance optimization.",
        "Building and presenting a complete AI application.",
      ],
    },
  ],
};
