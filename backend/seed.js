require('dotenv').config();
const mongoose = require('mongoose');
const Case = require('./models/Case');
const Document = require('./models/Document');
const Task = require('./models/Task');

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/legal-tech-dashboard';

async function seed() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected. Clearing existing data...');

    await Promise.all([
      Case.deleteMany({}),
      Document.deleteMany({}),
      Task.deleteMany({}),
    ]);

    console.log('Inserting sample cases...');
    const cases = await Case.insertMany([
      {
        title: 'Contract Dispute - Acme Corp v. Beta LLC',
        clientName: 'Acme Corporation',
        status: 'Open',
        description: 'Breach of supply contract regarding late deliveries.',
      },
      {
        title: 'Employment Matter - Smith v. Contoso',
        clientName: 'John Smith',
        status: 'Pending',
        description: 'Wrongful termination and unpaid bonus claim.',
      },
      {
        title: 'IP Filing - Trademark Application for LexiTech',
        clientName: 'LexiTech Ltd',
        status: 'Closed',
        description: 'Trademark registration for new product line.',
      },
    ]);

    console.log('Inserting sample documents...');
    await Document.insertMany([
      {
        title: 'Statement of Claim',
        caseId: cases[0]._id,
        status: 'Filed',
        documentType: 'Pleading',
      },
      {
        title: 'Witness Statement - Operations Manager',
        caseId: cases[0]._id,
        status: 'Review',
        documentType: 'Evidence',
      },
      {
        title: 'Settlement Proposal Draft',
        caseId: cases[1]._id,
        status: 'Draft',
        documentType: 'Correspondence',
      },
      {
        title: 'Termination Letter Analysis',
        caseId: cases[1]._id,
        status: 'Approved',
        documentType: 'Internal Memo',
      },
      {
        title: 'Trademark Filing Receipt',
        caseId: cases[2]._id,
        status: 'Filed',
        documentType: 'Registry Filing',
      },
    ]);

    console.log('Inserting sample tasks...');
    await Task.insertMany([
      {
        title: 'Review supply agreement and highlight breach clauses',
        caseId: cases[0]._id,
        status: 'In Progress',
        priority: 'High',
      },
      {
        title: 'Prepare bundle of email correspondence',
        caseId: cases[0]._id,
        status: 'Pending',
        priority: 'Medium',
      },
      {
        title: 'Draft settlement offer email to employer',
        caseId: cases[1]._id,
        status: 'Pending',
        priority: 'High',
      },
      {
        title: 'Schedule client call to go through options',
        caseId: cases[1]._id,
        status: 'Completed',
        priority: 'Low',
      },
      {
        title: 'Monitor registry correspondence for objections',
        caseId: cases[2]._id,
        status: 'In Progress',
        priority: 'Medium',
      },
    ]);

    console.log('✅ Seeding complete.');
  } catch (err) {
    console.error('❌ Seeding failed:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
