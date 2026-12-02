import {
  siDotnet,
  siDocker,
  siFastapi,
  siGit,
  siGnubash,
  siLinux,
  siNeo4j,
  siPodman,
  siPydantic,
  siPython,
  siPytorch,
  siQt,
  siReact,
  siSpringboot,
  siTailwindcss,
  siTerraform,
  siTypescript,
} from "simple-icons";
import azure from "../assets/logos/azure.svg";
import azureDevops from "../assets/logos/azuredevops.svg";
import csharp from "../assets/logos/csharp.svg";
import java from "../assets/logos/java.svg";

const fromSimple = (icon) => ({ kind: "path", title: icon.title, path: icon.path, hex: `#${icon.hex}` });
const fromFile = (title, src) => ({ kind: "img", title, src });

const LOGOS = {
  python: fromSimple(siPython),
  typescript: fromSimple(siTypescript),
  bash: fromSimple(siGnubash),
  react: fromSimple(siReact),
  tailwind: fromSimple(siTailwindcss),
  fastapi: fromSimple(siFastapi),
  pydantic: fromSimple(siPydantic),
  neo4j: fromSimple(siNeo4j),
  terraform: fromSimple(siTerraform),
  docker: fromSimple(siDocker),
  podman: fromSimple(siPodman),
  git: fromSimple(siGit),
  linux: fromSimple(siLinux),
  pytorch: fromSimple(siPytorch),
  spring: fromSimple(siSpringboot),
  qt: fromSimple(siQt),
  dotnet: fromSimple(siDotnet),
  azure: fromFile("Azure", azure),
  azureDevops: fromFile("Azure DevOps", azureDevops),
  csharp: fromFile("C#", csharp),
  java: fromFile("Java", java),
};

const RULES = [
  [/^azure devops/i, "azureDevops"],
  [/^azure/i, "azure"],
  [/^bicep/i, "azure"],
  [/^c#$/i, "csharp"],
  [/^java$/i, "java"],
  [/python/i, "python"],
  [/^pyqt/i, "qt"],
  [/typescript/i, "typescript"],
  [/^bash$/i, "bash"],
  [/^react$/i, "react"],
  [/tailwind/i, "tailwind"],
  [/fastapi/i, "fastapi"],
  [/pydantic/i, "pydantic"],
  [/^neo4j$|^cypher$/i, "neo4j"],
  [/^pytorch$/i, "pytorch"],
  [/spring boot/i, "spring"],
  [/\.net/i, "dotnet"],
  [/terraform/i, "terraform"],
  [/docker/i, "docker"],
  [/podman/i, "podman"],
  [/^git$/i, "git"],
  [/linux/i, "linux"],
];

export function getTechLogo(name) {
  if (typeof name !== "string") return null;
  const rule = RULES.find(([pattern]) => pattern.test(name.trim()));
  return rule ? LOGOS[rule[1]] : null;
}

export const FEATURED_TECH = [
  "Python",
  "TypeScript",
  "C#",
  "Java",
  "React",
  "Tailwind CSS",
  "FastAPI",
  ".NET / ASP.NET Core",
  "Spring Boot",
  "Neo4j",
  "PyTorch",
  "Azure",
  "Azure DevOps CI/CD",
  "Terraform",
  "Docker",
  "Podman",
  "Git",
  "Linux",
];
