// generate-projects.js
const fs = require('fs');

const domains = ["Data Processing", "Web Scraping", "Algorithmic", "System Design", "Automation", "Game Logic", "Financial", "Text Analysis"];
const levels = ["Beginner project", "Intermediate project", "Advanced project"];
const verbs = ["Build", "Implement", "Create", "Design", "Develop"];

const projects = [];

for (let i = 31; i <= 250; i++) {
  const domain = domains[i % domains.length];
  const level = levels[i % 3 === 0 ? 0 : (i % 3 === 1 ? 1 : 2)];
  
  projects.push({
    id: `project-${i.toString().padStart(3, '0')}`,
    title: `${domain} Task ${i}`,
    level: level,
    brief: `${verbs[i % 5]} a robust ${domain.toLowerCase()} solution that handles edge cases and optimizes for performance.`,
    requirements: [
      `Implement core_${domain.toLowerCase().replace(' ', '_')}_logic() meeting all specifications.`,
      "Include comprehensive error handling and type hints.",
      "Ensure O(n) or better time complexity where applicable."
    ],
    starter: `def core_${domain.toLowerCase().replace(' ', '_')}_logic(data):\n    # TODO: Implement logic\n    pass`,
    tests: [
      `assert core_${domain.toLowerCase().replace(' ', '_')}_logic([]) is not None`,
      `assert isinstance(core_${domain.toLowerCase().replace(' ', '_')}_logic([1,2,3]), (list, dict, int, str))`
    ]
  });
}

fs.writeFileSync('generated-projects.json', JSON.stringify(projects, null, 2));
console.log("✅ Generated 220 additional projects successfully!");