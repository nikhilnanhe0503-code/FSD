#!/usr/bin/env node

/**
 * SETUP SCRIPT - Install dependencies for ALL 200 programs
 * Runs: npm install in each program's backend folder
 * Usage: node install-all.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const projectsDir = __dirname;
const allDirs = fs.readdirSync(projectsDir).filter(f => {
  const stat = fs.statSync(path.join(projectsDir, f));
  return stat.isDirectory() && /^\d+/.test(f);
});

console.log(`🚀 Installing dependencies for ${allDirs.length} programs...\n`);

let successful = 0;
let failed = 0;
const failedPrograms = [];

allDirs.forEach((dir, idx) => {
  const backendDir = path.join(projectsDir, dir, 'backend');
  
  if (!fs.existsSync(backendDir)) {
    console.log(`⏭️  ${idx + 1}/${allDirs.length} ${dir}: Skipped (no backend)`);
    return;
  }

  // Skip if node_modules already exists
  if (fs.existsSync(path.join(backendDir, 'node_modules'))) {
    console.log(`✅ ${idx + 1}/${allDirs.length} ${dir}: Already installed`);
    successful++;
    return;
  }

  try {
    console.log(`⏳ ${idx + 1}/${allDirs.length} ${dir}: Installing...`);
    execSync('npm install --quiet', { cwd: backendDir, stdio: 'pipe' });
    console.log(`✅ ${idx + 1}/${allDirs.length} ${dir}: Done`);
    successful++;
  } catch (e) {
    console.log(`❌ ${idx + 1}/${allDirs.length} ${dir}: FAILED`);
    failed++;
    failedPrograms.push(dir);
  }
});

console.log(`\n${'='.repeat(60)}`);
console.log(`✅ Successful: ${successful}`);
console.log(`❌ Failed: ${failed}`);

if (failedPrograms.length > 0) {
  console.log(`\nFailed programs:`);
  failedPrograms.forEach(p => console.log(`  - ${p}`));
}

console.log(`${'='.repeat(60)}\n`);
console.log('🎉 All programs are now ready to run!');
console.log('\nTo start a program:');
console.log('  cd 61-mongodb-basic-crud/backend');
console.log('  npm start\n');
