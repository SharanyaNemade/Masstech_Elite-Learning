const PDFDocument = require('pdfkit');
const fs = require('fs');

const instituteName = 'Elite Next';
const websiteUrl = 'www.elitenext.com';
const contactInfo = 'Phone: +44 300 303 0266 | Email: contact@elitenext.com';
const logoPath = './images/logo.png';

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

function createPdf(filename, title, modules) {
  const doc = new PDFDocument({ 
    margins: { top: 120, bottom: 80, left: 50, right: 50 },
    bufferPages: true 
  });
  doc.pipe(fs.createWriteStream(filename));

  doc.fontSize(20).font('Helvetica-Bold').text(title, { align: 'center' });
  doc.moveDown(2);

  modules.forEach(sec => {
    doc.fontSize(14).font('Helvetica-Bold').text(sec.title);
    doc.moveDown(0.5);
    sec.lines.forEach(line => {
      doc.fontSize(11).font('Helvetica').text(`• ${line}`, { indent: 10 });
      doc.moveDown(0.2);
    });
    doc.moveDown(1);
  });

  addHeaderAndFooter(doc, title);

  doc.end();
}

const pythonModules = [
  {
    title: 'Module 1: Python Fundamentals',
    lines: ['Variables, data types, loops, functions', 'OOP (classes, inheritance, polymorphism)', 'File handling', 'Outcome: Strong programming base']
  },
  {
    title: 'Module 2: Advanced Python',
    lines: ['Decorators, generators', 'Exception handling', 'Virtual environments']
  },
  {
    title: 'Module 3: Data Handling & Libraries',
    lines: ['NumPy', 'Pandas', 'Data cleaning & preprocessing']
  },
  {
    title: 'Module 4: Data Visualization',
    lines: ['Matplotlib', 'Seaborn']
  },
  {
    title: 'Module 5: Machine Learning',
    lines: ['Using Scikit-learn', 'Supervised vs Unsupervised learning', 'Regression, Classification', 'Model evaluation']
  },
  {
    title: 'Module 6: Deep Learning',
    lines: ['Basics of Neural Networks', 'Using TensorFlow / PyTorch']
  },
  {
    title: 'Module 7: AI Applications',
    lines: ['NLP basics', 'Chatbots', 'Image classification']
  },
  {
    title: 'Module 8: Deployment',
    lines: ['Flask / FastAPI APIs', 'Model deployment']
  },
  {
    title: 'Projects',
    lines: ['Chatbot', 'Recommendation system', 'AI-based prediction app']
  }
];

const mernModules = [
  {
    title: 'Frontend',
    lines: ['Using React', 'Components, hooks, routing', 'API integration']
  },
  {
    title: 'Backend',
    lines: ['Using Node.js + Express.js', 'REST APIs', 'Middleware']
  },
  {
    title: 'Database',
    lines: ['Using MongoDB', 'CRUD, schema design']
  },
  {
    title: 'Authentication',
    lines: ['JWT', 'Role-based access']
  },
  {
    title: 'Deployment',
    lines: ['Vercel / Render / Atlas']
  },
  {
    title: 'Projects',
    lines: ['Job portal', 'E-commerce app', 'Admin dashboard']
  }
];

const flutterModules = [
  {
    title: 'Module 1: Dart Programming',
    lines: ['Basics, OOP']
  },
  {
    title: 'Module 2: Flutter UI',
    lines: ['Using Flutter', 'Widgets, layouts', 'Navigation']
  },
  {
    title: 'Module 3: State Management',
    lines: ['Provider / Riverpod']
  },
  {
    title: 'Module 4: Backend Integration',
    lines: ['Connect Flutter with MERN APIs', 'HTTP requests']
  },
  {
    title: 'Module 5: Authentication',
    lines: ['Login/signup with JWT']
  },
  {
    title: 'Module 6: Advanced Features',
    lines: ['Push notifications', 'Local storage']
  },
  {
    title: 'Module 7: Deployment',
    lines: ['Play Store build', 'APK generation']
  },
  {
    title: 'Projects',
    lines: ['Mobile e-commerce app', 'Student app (login + dashboard)', 'Chat app']
  }
];

const javaModules = [
  {
    title: 'Module 1: Core Java',
    lines: ['OOP concepts', 'Collections', 'Exception handling']
  },
  {
    title: 'Module 2: Advanced Java',
    lines: ['JDBC', 'Servlets & JSP']
  },
  {
    title: 'Module 3: Spring Framework',
    lines: ['Using Spring Boot', 'REST APIs', 'Dependency Injection']
  },
  {
    title: 'Module 4: Database',
    lines: ['SQL (MySQL/PostgreSQL)', 'ORM with Hibernate']
  },
  {
    title: 'Module 5: Frontend',
    lines: ['HTML, CSS, JS', 'Angular / React']
  },
  {
    title: 'Module 6: Security',
    lines: ['Spring Security', 'JWT authentication']
  },
  {
    title: 'Module 7: Microservices (Intro)',
    lines: ['REST communication', 'Basic architecture']
  },
  {
    title: 'Module 8: Deployment',
    lines: ['Tomcat / Cloud deployment']
  },
  {
    title: 'Projects',
    lines: ['Employee management system', 'Banking system', 'Full-stack CRUD app']
  }
];

createPdf('python-with-ai-syllabus.pdf', 'Python with AI Course Curriculum', pythonModules);
createPdf('mern-stack-syllabus.pdf', 'MERN Stack (Refined Industry Version)', mernModules);
createPdf('flutter-with-mern-syllabus.pdf', 'Flutter with MERN (Hybrid Mobile + Web Stack)', flutterModules);
createPdf('java-full-stack-syllabus.pdf', 'Java Full Stack Course Curriculum', javaModules);
