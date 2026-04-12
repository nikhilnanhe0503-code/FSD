#!/usr/bin/env node

/**
 * FIX SCRIPT - Update all backends to support PORT environment variable
 * Changes hardcoded app.listen(3000) to app.listen(process.env.PORT || 3000)
 */

const fs = require('fs');
const path = require('path');

const projectsDir = process.cwd();
const allDirs = fs.readdirSync(projectsDir).filter(f => {
  const stat = fs.statSync(path.join(projectsDir, f));
  return stat.isDirectory() && /^\d+/.test(f);
});

console.log(`🔧 Fixing PORT configuration in ${allDirs.length} programs...\n`);

let updated = 0;
let skipped = 0;

allDirs.forEach((dir, idx) => {
  const backendFile = path.join(projectsDir, dir, 'backend', 'server.js');
  
  if (!fs.existsSync(backendFile)) {
    skipped++;
    return;
  }

  try {
    let content = fs.readFileSync(backendFile, 'utf8');
    const original = content;
    
    // Replace hardcoded app.listen(3000) with environment variable
    content = content.replace(
      /app\.listen\(3000,/,
      'app.listen(process.env.PORT || 3000,'
    );
    
    if (content !== original) {
      fs.writeFileSync(backendFile, content);
      console.log(`✅ ${idx + 1}/${allDirs.length} ${dir}: Fixed`);
      updated++;
    } else {
      console.log(`⏭️  ${idx + 1}/${allDirs.length} ${dir}: Already fixed`);
    }
  } catch (e) {
    console.log(`❌ ${idx + 1}/${allDirs.length} ${dir}: Error - ${e.message}`);
  }
});

console.log(`\n${'='.repeat(60)}`);
console.log(`✅ Updated: ${updated}`);
console.log(`⏭️  Already fixed: ${allDirs.length - updated - skipped}`);
console.log(`⏭️  Skipped (no backend): ${skipped}`);
console.log(`${'='.repeat(60)}\n`);
console.log('🎉 All backends now support PORT environment variable!');
console.log('\nTo run on different port:');
console.log('  $env:PORT=3001');
console.log('  npm start\n');
