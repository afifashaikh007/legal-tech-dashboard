import React from 'react';
import DocumentTable from '../components/DocumentTable';
import DocumentUpload from '../components/DocumentUpload';

function DocumentsPage({ documents, onUpdateStatus, onDelete }) {
  return (
    <>
      <section className="page-header">
        <h1>Documents</h1>
        <p>Key filings, drafts, and correspondence across matters.</p>
      </section>

      <DocumentTable
        documents={documents}
        onUpdateStatus={onUpdateStatus}
        onDelete={onDelete}
      />

      {/* NEW FEATURE */}
      <DocumentUpload />
    </>
  );
}

export default DocumentsPage;
