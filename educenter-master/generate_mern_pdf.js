const PDFDocument = require('pdfkit');
const fs = require('fs');

const instituteName = 'Elite Next';
const websiteUrl = 'www.elitenext.com';
const contactInfo = 'Phone: +44 300 303 0266 | Email: contact@elitenext.com';
const logoPath = './images/logo.png';

const doc = new PDFDocument({ 
  margins: { top: 120, bottom: 80, left: 50, right: 50 },
  bufferPages: true 
});
doc.pipe(fs.createWriteStream('mern-stack-syllabus.pdf'));

// Basic font setup
doc.fontSize(20).font('Helvetica-Bold').text('MERN Stack Course Curriculum (Production-Oriented)', { align: 'center' });
doc.moveDown(2);

const sections = [
  {
    title: 'Module 1: Web Fundamentals (Foundation Layer)',
    lines: [
      'Objective: Build strong base before touching frameworks',
      'HTML5 (Semantic tags, forms, media)',
      'CSS3 (Flexbox, Grid, responsive design)',
      'JavaScript (Core concepts)',
      'Variables, closures, promises, async/await',
      'DOM manipulation',
      'ES6+ features',
      'Outcome: Student can build static responsive websites'
    ]
  },
  {
    title: 'Module 2: Version Control & Tooling',
    lines: [
      'Objective: Industry workflow alignment',
      'Git basics',
      'GitHub workflow',
      'Branching strategy (feature, dev, main)',
      'Package managers (npm/yarn)',
      'VS Code setup + extensions',
      'Outcome: Students follow real dev workflow'
    ]
  },
  {
    title: 'Module 3: Frontend Development (React)',
    lines: [
      'Using React',
      'Components & JSX',
      'Props & State',
      'Event handling',
      'Hooks: useState, useEffect, useContext',
      'Forms handling',
      'Routing using React Router',
      'API integration (fetch / axios)',
      'Mini Project: To-Do App with API'
    ]
  },
  {
    title: 'Module 4: Advanced React (Production Level)',
    lines: [
      'Context API / basic state management',
      'Performance optimization',
      'Reusable components',
      'Folder structure (industry standard)',
      'UI frameworks (Bootstrap / Tailwind)',
      'Mini Project: Dashboard UI'
    ]
  },
  {
    title: 'Module 5: Backend Development (Node.js + Express)',
    lines: [
      'Using Node.js + Express.js',
      'REST API design',
      'Middleware & Routing',
      'MVC architecture',
      'Error handling',
      'Environment variables',
      'Outcome: Build scalable APIs'
    ]
  },
  {
    title: 'Module 6: Database (MongoDB)',
    lines: [
      'Using MongoDB',
      'CRUD operations',
      'Schema design with Mongoose',
      'Relationships (ref, populate)',
      'Indexing basics',
      'Mini Project: CRUD API'
    ]
  },
  {
    title: 'Module 7: Authentication & Security',
    lines: [
      'JWT Authentication using JSON Web Token',
      'Password hashing (bcrypt)',
      'Role-based access control',
      'API security best practices',
      'Project: Login + Role-based dashboard'
    ]
  },
  {
    title: 'Module 8: Full Stack Integration',
    lines: [
      'Connect React + Node + MongoDB',
      'API consumption',
      'Error handling frontend/backend',
      'Environment configuration',
      'Major Project Start'
    ]
  },
  {
    title: 'Module 9: Deployment & DevOps Basics',
    lines: [
      'Frontend deployment (Netlify / Vercel)',
      'Backend deployment (Render / Railway)',
      'Database hosting (MongoDB Atlas)',
      'Environment configs (prod vs dev)'
    ]
  },
  {
    title: 'Module 10: Testing & Optimization',
    lines: [
      'Basic testing concepts',
      'API testing (Postman)',
      'Performance optimization',
      'Code cleanup & best practices'
    ]
  },
  {
    title: 'Capstone Projects (Mandatory)',
    lines: [
      'Project 1: Job Portal (User login/signup, Apply for jobs, Admin dashboard)',
      'Project 2: E-Commerce App (Product listing, Cart + checkout, Payment integration)',
      'Project 3: Institute Management System (Student registration, Course management, Admin panel)'
    ]
  },
  {
    title: 'Duration Structure (Institute Ready)',
    lines: [
      'Total Duration: 12-16 Weeks',
      'Daily: 2-3 hours',
      'Projects: 30% of time'
    ]
  },
  {
    title: 'Interview Preparation Add-on',
    lines: [
      'Resume building',
      'GitHub portfolio',
      'Mock interviews',
      'Real-world coding questions'
    ]
  },
  {
    title: 'What Makes This Curriculum Strong',
    lines: [
      'Covers end-to-end development',
      'Focus on real-world projects',
      'Includes authentication (very important for interviews)',
      'Aligns with 2-3 years experience expectations'
    ]
  }
];

sections.forEach(sec => {
  // Page break logic (naive, just let pdfkit handle it mostly but try to keep sections together)
  doc.fontSize(14).font('Helvetica-Bold').text(sec.title);
  doc.moveDown(0.5);
  sec.lines.forEach(line => {
    doc.fontSize(11).font('Helvetica').text(`• ${line}`, { indent: 10 });
    doc.moveDown(0.2);
  });
  doc.moveDown(1);
});

function addHeaderAndFooter(doc, title) {
  let pages = doc.bufferedPageRange();
  for (let i = 0; i < pages.count; i++) {
    doc.switchToPage(i);

    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 50, 40, { width: 50 });
    }
    
    doc.fontSize(16).font('Helvetica-Bold').text(instituteName, 110, 45);
    doc.fontSize(12).font('Helvetica').text(title, 110, 65);
    
    doc.moveTo(50, 95).lineTo(562, 95).strokeColor('#cccccc').stroke();

    doc.moveTo(50, 725).lineTo(562, 725).strokeColor('#cccccc').stroke();
    
    doc.fillColor('black').fontSize(10).font('Helvetica');
    
    doc.text(`Page ${i + 1} of ${pages.count}`, 50, 740, { align: 'left', width: 100 });
    doc.text(websiteUrl, 50, 740, { align: 'center', width: 512 });
    doc.text(contactInfo, 50, 740, { align: 'right', width: 512 });
  }
}

addHeaderAndFooter(doc, 'MERN Stack Course Curriculum');

doc.end();
