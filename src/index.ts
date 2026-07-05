const nextSteps = [
  "Read docs/workshop/00-plan.md",
  "Run bun run check:env",
  "Connect Illustrator MCP from the Adobe app UI",
  "Prepare assets under assets/exported",
  "Open web-preview/index.html after rendering videos",
];

console.log("Claude Adobe MCP Workshop");
console.log(nextSteps.map((step, index) => `${index + 1}. ${step}`).join("\n"));
