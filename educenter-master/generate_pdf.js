const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument();
doc.pipe(fs.createWriteStream('python-with-ai-syllabus.pdf'));

doc.fontSize(24).font('Helvetica-Bold').text('Python With AI - Course Content', { align: 'center' });
doc.moveDown();

const items = ['AI', 'Langraph', 'RAG', 'SLM', 'LLM', 'Vector DB', 'Cloud Computing', 'Kubernetes', 'CI/CD', 'AWS(EC2, RDS)', 'Infrac & Architecture'];
items.forEach((item, index) => {
    doc.fontSize(14).font('Helvetica').text(`${index + 1}. ${item}`);
    doc.moveDown(0.5);
});

doc.end();
