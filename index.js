#!/usr/bin/env node

const { execSync } = require('child_process');
const projectName = process.argv[2];

if (!projectName) {
  console.error("❌ Please provide a project name.");
  process.exit(1);
}

console.log(`🚀 Creating Angular project: ${projectName}...`);

execSync(`npx degit noelsebastian22/angular-starter-template ${projectName}`, { stdio: 'inherit' });

console.log("📦 Installing dependencies...");
execSync(`cd ${projectName} && npm install`, { stdio: 'inherit' });

console.log("🎉 Done! Now run:");
console.log(`cd ${projectName}`);
console.log(`npm start`);
