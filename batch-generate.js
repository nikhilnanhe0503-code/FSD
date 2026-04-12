#!/usr/bin/env node

/**
 * Batch Program Generator for Programs 61-200
 * This script automatically creates all program folders and template files
 * Usage: node batch-generate.js
 */

const fs = require('fs');
const path = require('path');

const programs = [
  // Programs 61-70: MongoDB CRUD
  { num: 61, name: 'mongodb-basic-crud', title: 'MongoDB Basic CRUD', category: 'Database' },
  { num: 62, name: 'user-database', title: 'User Database', category: 'Database' },
  { num: 63, name: 'product-database', title: 'Product Database', category: 'Database' },
  { num: 64, name: 'inventory-system', title: 'Inventory System', category: 'Database' },
  { num: 65, name: 'order-database', title: 'Order Database', category: 'Database' },
  { num: 66, name: 'task-management', title: 'Task Management', category: 'Database' },
  { num: 67, name: 'expense-tracker', title: 'Expense Tracker', category: 'Database' },
  { num: 68, name: 'student-records', title: 'Student Records', category: 'Database' },
  { num: 69, name: 'library-system', title: 'Library System', category: 'Database' },
  { num: 70, name: 'poll-survey-system', title: 'Poll/Survey System', category: 'Database' },
  
  // Programs 71-80: Authentication
  { num: 71, name: 'jwt-authentication', title: 'JWT Authentication', category: 'Auth' },
  { num: 72, name: 'session-management', title: 'Session Management', category: 'Auth' },
  { num: 73, name: 'role-based-access', title: 'Role-Based Access Control', category: 'Auth' },
  { num: 74, name: 'password-reset', title: 'Password Reset System', category: 'Auth' },
  { num: 75, name: 'multi-factor-auth', title: 'Multi-Factor Authentication', category: 'Auth' },
  { num: 76, name: 'oauth-integration', title: 'OAuth Integration', category: 'Auth' },
  { num: 77, name: 'permission-system', title: 'Permission System', category: 'Auth' },
  { num: 78, name: 'account-verification', title: 'Account Verification', category: 'Auth' },
  { num: 79, name: 'api-key-management', title: 'API Key Management', category: 'Auth' },
  { num: 80, name: 'session-timeout', title: 'Session Timeout', category: 'Auth' },
  
  // Programs 81-90: File Handling
  { num: 81, name: 'file-upload-handler', title: 'File Upload Handler', category: 'Files' },
  { num: 82, name: 'image-gallery-upload', title: 'Image Gallery Upload', category: 'Files' },
  { num: 83, name: 'document-manager', title: 'Document Manager', category: 'Files' },
  { num: 84, name: 'profile-picture', title: 'Profile Picture Upload', category: 'Files' },
  { num: 85, name: 'csv-importer', title: 'CSV Importer', category: 'Files' },
  { num: 86, name: 'backup-system', title: 'Backup System', category: 'Files' },
  { num: 87, name: 'media-library', title: 'Media Library', category: 'Files' },
  { num: 88, name: 'invoice-generator', title: 'Invoice Generator', category: 'Files' },
  { num: 89, name: 'resume-parser', title: 'Resume Parser', category: 'Files' },
  { num: 90, name: 'batch-processor', title: 'Batch Processor', category: 'Files' },
  
  // Programs 91-100: Real-time Features
  { num: 91, name: 'websocket-chat', title: 'WebSocket Chat', category: 'RealTime' },
  { num: 92, name: 'live-notifications', title: 'Live Notifications', category: 'RealTime' },
  { num: 93, name: 'collaborative-editor', title: 'Collaborative Editor', category: 'RealTime' },
  { num: 94, name: 'live-dashboard', title: 'Live Dashboard', category: 'RealTime' },
  { num: 95, name: 'multiplayer-game', title: 'Multiplayer Game', category: 'RealTime' },
  { num: 96, name: 'live-stock-ticker', title: 'Live Stock Ticker', category: 'RealTime' },
  { num: 97, name: 'presence-system', title: 'Presence System', category: 'RealTime' },
  { num: 98, name: 'live-analytics', title: 'Live Analytics', category: 'RealTime' },
  { num: 99, name: 'live-comments', title: 'Live Comments', category: 'RealTime' },
  { num: 100, name: 'sync-across-tabs', title: 'Sync Across Tabs', category: 'RealTime' },
  
  // Programs 101-110: Email & Notifications
  { num: 101, name: 'email-service', title: 'Email Service', category: 'Integration' },
  { num: 102, name: 'welcome-email', title: 'Welcome Email System', category: 'Integration' },
  { num: 103, name: 'notification-queue', title: 'Notification Queue', category: 'Integration' },
  { num: 104, name: 'sms-alerts', title: 'SMS Alerts', category: 'Integration' },
  { num: 105, name: 'email-verification', title: 'Email Verification', category: 'Integration' },
  { num: 106, name: 'newsletter-system', title: 'Newsletter System', category: 'Integration' },
  { num: 107, name: 'email-scheduler', title: 'Email Scheduler', category: 'Integration' },
  { num: 108, name: 'email-templates', title: 'Email Templates', category: 'Integration' },
  { num: 109, name: 'bounce-handler', title: 'Bounce Handler', category: 'Integration' },
  { num: 110, name: 'multi-channel-notify', title: 'Multi-Channel Notifications', category: 'Integration' },
  
  // Programs 111-120: Payment & E-commerce
  { num: 111, name: 'stripe-integration', title: 'Stripe Integration', category: 'Payment' },
  { num: 112, name: 'shopping-cart', title: 'Shopping Cart', category: 'Payment' },
  { num: 113, name: 'order-management', title: 'Order Management', category: 'Payment' },
  { num: 114, name: 'inventory-stock', title: 'Inventory Stock Management', category: 'Payment' },
  { num: 115, name: 'coupon-system', title: 'Coupon System', category: 'Payment' },
  { num: 116, name: 'refund-handler', title: 'Refund Handler', category: 'Payment' },
  { num: 117, name: 'invoice-system', title: 'Invoice Generation', category: 'Payment' },
  { num: 118, name: 'subscription-plan', title: 'Subscription Plans', category: 'Payment' },
  { num: 119, name: 'paypal-integration', title: 'PayPal Integration', category: 'Payment' },
  { num: 120, name: 'affiliate-system', title: 'Affiliate System', category: 'Payment' },
];

// Add more programs up to 200...
for (let i = 121; i <= 200; i++) {
  const names = {
    121: 'full-text-search', 122: 'filter-system', 123: 'autocomplete', 124: 'elasticsearch',
    125: 'price-filter', 126: 'category-filter', 127: 'tag-search', 128: 'location-search',
    129: 'advanced-filter', 130: 'search-analytics',
    131: 'redis-cache', 132: 'query-caching', 133: 'page-caching', 134: 'api-cache',
    135: 'session-cache', 136: 'rate-limiting', 137: 'cdn-integration', 138: 'image-optimization',
    139: 'lazy-loading', 140: 'performance-metrics',
    141: 'event-tracking', 142: 'user-analytics', 143: 'error-tracking', 144: 'performance-monitoring',
    145: 'dashboard-analytics', 146: 'heatmap-tracking', 147: 'conversion-tracking', 148: 'ab-testing',
    149: 'usage-reports', 150: 'custom-alerts',
    151: 'user-profiles', 152: 'friend-system', 153: 'comment-system', 154: 'like-rating',
    155: 'message-system', 156: 'notification-feed', 157: 'user-timeline', 158: 'trending-system',
    159: 'user-blocking', 160: 'recommendation-engine',
    161: 'blog-platform', 162: 'article-management', 163: 'comment-moderation', 164: 'rich-text-editor',
    165: 'media-management', 166: 'version-control', 167: 'publishing-workflow', 168: 'content-scheduling',
    169: 'seo-management', 170: 'content-analytics',
    171: 'microservices', 172: 'api-gateway', 173: 'message-queue', 174: 'load-balancing',
    175: 'database-replication', 176: 'graphql-api', 177: 'webhook-system', 178: 'change-data-capture',
    179: 'audit-logging', 180: 'multi-tenant',
    181: 'chatbot', 182: 'sentiment-analysis', 183: 'content-recommendation', 184: 'spam-detection',
    185: 'image-recognition', 186: 'language-detection', 187: 'text-summarization', 188: 'predictive-analytics',
    189: 'anomaly-detection', 190: 'voice-assistant',
    191: 'crm-system', 192: 'erp-system', 193: 'project-management', 194: 'hr-management',
    195: 'document-management', 196: 'workflow-automation', 197: 'business-intelligence', 198: 'learning-management',
    199: 'event-management', 200: 'saas-dashboard'
  };
  programs.push({ num: i, name: names[i], title: names[i].replace(/-/g, ' ').toUpperCase(), category: 'Advanced' });
}

function createProgram(program) {
  const { num, name, title } = program;
  const dir = `${num}-${name}`;
  
  const dirs = [`${dir}/backend`, `${dir}/frontend`];
  
  dirs.forEach(d => {
    if (!fs.existsSync(d)) {
      fs.mkdirSync(d, { recursive: true });
      console.log(`✓ Created directory: ${d}`);
    }
  });
  
  // Create package.json
  const packageJson = {
    name: `${num}-${name}`,
    version: "1.0.0",
    main: "server.js",
    scripts: { start: "node server.js", dev: "nodemon server.js" },
    dependencies: { express: "^4.18.2", cors: "^2.8.5" },
    devDependencies: { nodemon: "^3.0.1" }
  };
  
  fs.writeFileSync(`${dir}/backend/package.json`, JSON.stringify(packageJson, null, 2));
  
  // Create basic server.js
  const serverCode = `/**\n * Program ${num}: ${title}\n */\nconst express = require('express');\nconst cors = require('cors');\nconst path = require('path');\n\nconst app = express();\nconst PORT = process.env.PORT || 3000;\n\napp.use(cors());\napp.use(express.json());\napp.use(express.static(path.join(__dirname, '../frontend')));\n\n// TODO: Add your API endpoints here\n\napp.listen(PORT, () => console.log(\`✅ ${title} on http://localhost:\${PORT}\`));\n`;
  
  fs.writeFileSync(`${dir}/backend/server.js`, serverCode);
  
  // Create basic index.html
  const htmlCode = `<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n  <title>${title}</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <div class="container">\n    <h1>${title}</h1>\n    <!-- Content here -->\n  </div>\n  <script src="script.js"><\/script>\n</body>\n</html>\n`;
  
  fs.writeFileSync(`${dir}/frontend/index.html`, htmlCode);
  
  // Create basic style.css
  const cssCode = `* { margin: 0; padding: 0; box-sizing: border-box; }\nbody { font-family: 'Segoe UI'; background: linear-gradient(135deg, #667eea, #764ba2); min-height: 100vh; padding: 20px; }\n.container { max-width: 800px; margin: 0 auto; background: white; border-radius: 10px; padding: 30px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); }\nh1 { color: #333; margin-bottom: 30px; text-align: center; }\n`;
  
  fs.writeFileSync(`${dir}/frontend/style.css`, cssCode);
  
  // Create basic script.js
  const jsCode = `// Program ${num}: ${title}\nconst API_URL = 'http://localhost:3000/api';\n\ndocument.addEventListener('DOMContentLoaded', () => {\n  // Initialize your app here\n});\n`;
  
  fs.writeFileSync(`${dir}/frontend/script.js`, jsCode);
  
  // Create README.md
  const readmeCode = `# Program ${num}: ${title}\n\n## Description\nAdd program description here\n\n## Features\n- Feature 1\n- Feature 2\n\n## Setup\n\`\`\`bash\ncd backend\nnpm install\nnpm start\n\`\`\`\n\nVisit http://localhost:3000\n`;
  
  fs.writeFileSync(`${dir}/README.md`, readmeCode);
  
  console.log(`✓ Created program: ${num} - ${title}`);
}

// Generate all programs
console.log('🚀 Starting batch generation of programs 61-200...\n');

programs.forEach(program => {
  try {
    createProgram(program);
  } catch (error) {
    console.error(`✗ Error creating program ${program.num}:`, error.message);
  }
});

console.log('\n✅ Batch generation complete! Created structures for all programs.');
console.log('Next steps:');
console.log('1. cd into any program (e.g., cd 61-mongodb-basic-crud/backend)');
console.log('2. Run: npm install');
console.log('3. Run: npm start');
console.log('4. Edit server.js with your API logic');
console.log('5. Edit frontend files with your UI');
