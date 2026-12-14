export const projects = [
  {
    title: "Integrator",
    subtitle: "Dynamic API gateway and routing platform",
    points: [
      "Designed and built a Spring Boot and Spring Cloud Gateway-based API gateway supporting dynamic request routing with path/header/body matching, authentication, route configuration, and traffic control.",
      "Implemented JWT authentication, refresh tokens, route CRUD APIs, PostgreSQL persistence with Flyway migrations, and Kafka-based route refresh events.",
      "Added Redis-backed rate limiting, Docker Compose setup, CI/CD quality checks, OpenTelemetry-based observability, and Spring AI MCP tools for inspecting configured and runtime gateway routes.",
    ],
    tags: [
      "Java 21",
      "Spring Boot",
      "Spring Cloud Gateway",
      "Spring Security",
      "Kafka",
      "Redis",
      "JWT",
      "OpenTelemetry",
      "PostgreSQL",
    ],
    repository: "https://github.com/sreesankar711/integrator",
  },
  {
    title: "Table Detection and Data Extraction",
    subtitle: "Document analysis with transformers",
    points: [
      "Trained a DETR-based model and built an end-to-end table detection pipeline to identify table regions, detect spanning cells, and extract row-column structure from document images.",
      "Achieved over 98% table detection accuracy on diverse datasets and generated structured outputs for downstream OCR and Excel/CSV export.",
    ],
    tags: ["Python", "DETR", "Transformers", "Computer vision", "OCR"],
  },
];
