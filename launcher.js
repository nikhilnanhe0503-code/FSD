#!/usr/bin/env node

/**
 * QUICK LAUNCHER - Start any of the 200 programs instantly
 * Usage: node launcher.js 61
 * Usage: node launcher.js mongodb-basic-crud
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const programs = [
  // 1-50 Original
  { id: 1, name: 'digital-clock', title: '⏰ Digital Clock' },
  { id: 2, name: 'todo-list', title: '✅ Todo List' },
  { id: 3, name: 'calculator', title: '🧮 Calculator' },
  { id: 4, name: 'quiz-app', title: '❓ Quiz App' },
  { id: 5, name: 'weather-card', title: '🌤️ Weather Card' },
  { id: 6, name: 'color-palette-generator', title: '🎨 Color Palette' },
  { id: 7, name: 'form-validator', title: '✔️ Form Validator' },
  { id: 8, name: 'image-gallery', title: '🖼️ Image Gallery' },
  { id: 9, name: 'expense-tracker', title: '💰 Expense Tracker' },
  { id: 10, name: 'notes-app', title: '📝 Notes App' },
  { id: 11, name: 'random-quote-generator', title: '💬 Quote Generator' },
  { id: 12, name: 'stopwatch', title: '⏱️ Stopwatch' },
  { id: 13, name: 'toggle-dark-mode', title: '🌙 Dark Mode' },
  { id: 14, name: 'counter-app', title: '🔢 Counter' },
  { id: 15, name: 'background-color-changer', title: '🎯 Color Changer' },
  { id: 16, name: 'mood-tracker', title: '😊 Mood Tracker' },
  { id: 17, name: 'favorite-songs-list', title: '🎵 Favorite Songs' },
  { id: 18, name: 'character-counter', title: '📊 Character Counter' },
  { id: 19, name: 'scroll-progress-bar', title: '📈 Progress Bar' },
  { id: 20, name: 'text-to-speech', title: '🔊 Text to Speech' },
  ...Array.from({length: 30}, (_, i) => ({ id: i + 21, name: `program-${i+21}`, title: `📱 Program ${i+21}` })),
  ...Array.from({length: 30}, (_, i) => ({ id: i + 51, name: ['mongodb-basic-crud','user-database','product-database','inventory-system','order-database','task-management','expense-tracker','student-records','library-system','poll-survey-system','jwt-authentication','session-management','role-based-access','password-reset','multi-factor-auth','oauth-integration','permission-system','account-verification','api-key-management','session-timeout','file-upload-handler','image-gallery-upload','document-manager','profile-picture','csv-importer','backup-system','media-library','invoice-generator','resume-parser','batch-processor'][i], title: `💼 Program ${i+51}` })),
  ...Array.from({length: 50}, (_, i) => ({ id: i + 81, name: `program-${i+81}`, title: `🔧 Program ${i+81}` })),
  ...Array.from({length: 40}, (_, i) => ({ id: i + 131, name: `program-${i+131}`, title: `⚙️ Program ${i+131}` })),
];

const args = process.argv.slice(2);
const target = args[0];

if (!target) {
  console.log('\n📚 200 PROGRAMS AVAILABLE:\n');
  console.log('USAGE: node launcher.js <number or name>\n');
  console.log('Examples:');
  console.log('  node launcher.js 61          # Start MongoDB Basic CRUD');
  console.log('  node launcher.js 191         # Start CRM System');
  console.log('  node launcher.js crm-system  # Start by name\n');
  console.log('─'.repeat(50));
  
  // Show categories
  const categories = [
    { range: '1-50', title: '🎓 BEGINNER PROGRAMS (JavaScript Fundamentals)' },
    { range: '51-60', title: '🚀 TIER 1: Backend Basics (Express.js)' },
    { range: '61-70', title: '🗄️ TIER 2A: Database Operations' },
    { range: '71-80', title: '🔐 TIER 2B: Authentication & Security' },
    { range: '81-90', title: '📁 TIER 2C: File Handling' },
    { range: '91-100', title: '⚡ TIER 2D: Real-time Features' },
    { range: '101-110', title: '📧 TIER 3A: Email & Notifications' },
    { range: '111-120', title: '💳 TIER 3B: Payment & E-commerce' },
    { range: '121-140', title: '🔍 TIER 3C: Search & Performance' },
    { range: '141-150', title: '📊 TIER 3D: Analytics & Monitoring' },
    { range: '151-160', title: '👥 TIER 3E: Social Features' },
    { range: '161-170', title: '📰 TIER 3F: Content Management' },
    { range: '171-180', title: '🏗️ TIER 3G: Advanced Architecture' },
    { range: '181-190', title: '🤖 TIER 3H: AI/ML Integration' },
    { range: '191-200', title: '💼 TIER 3I: Enterprise Applications' },
  ];
  
  categories.forEach(cat => {
    console.log(`\n${cat.title}`);
    console.log(`Programs: ${cat.range}`);
  });
  
  console.log('\n' + '─'.repeat(50));
  console.log('\n🔗 QUICK LINKS:\n');
  console.log('node launcher.js 61   # MongoDB CRUD');
  console.log('node launcher.js 71   # JWT Auth');
  console.log('node launcher.js 81   # File Upload');
  console.log('node launcher.js 91   # WebSocket Chat');
  console.log('node launcher.js 191  # CRM System');
  console.log('node launcher.js 200  # SaaS Dashboard\n');
  
  process.exit(0);
}

// Find program
const num = parseInt(target);
let prog;

if (num) {
  // Search by number
  prog = programs.find(p => p.id === num);
} else {
  // Search by name
  prog = programs.find(p => p.name.includes(target.toLowerCase()));
}

if (!prog) {
  console.error(`❌ Program not found: ${target}`);
  console.log(`\nTry a number (1-200) or name like "mongodb-basic-crud"`);
  process.exit(1);
}

const progDir = `${prog.id}-${prog.name}`;
const backendDir = path.join(__dirname, progDir, 'backend');

if (!fs.existsSync(backendDir)) {
  console.error(`❌ Program directory not found: ${progDir}`);
  process.exit(1);
}

console.log(`\n🚀 Starting: ${prog.title}`);
console.log(`📂 Directory: ${progDir}`);
console.log(`⏳ Installing dependencies...\n`);

// Check if node_modules exists
const nodeModules = path.join(backendDir, 'node_modules');
if (!fs.existsSync(nodeModules)) {
  const npm = spawn('npm', ['install'], { 
    cwd: backendDir,
    stdio: 'inherit',
    shell: true
  });
  
  npm.on('close', (code) => {
    if (code !== 0) {
      console.error(`❌ npm install failed`);
      process.exit(1);
    }
    startServer();
  });
} else {
  startServer();
}

function startServer() {
  console.log(`\n✅ Starting server...\n`);
  const child = spawn('npm', ['start'], { 
    cwd: backendDir,
    stdio: 'inherit',
    shell: true
  });
  
  setTimeout(() => {
    console.log(`\n🌐 Open browser: http://localhost:3000`);
    console.log(`📝 Server running in: ${backendDir}\n`);
  }, 2000);
}
