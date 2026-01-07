import React from 'react';
import CaseTable from '../components/CaseTable';

function CasesPage({ cases }) {
  return (
    <>
      <section className="page-header">
        <h1>Cases</h1>
        <p>All active, pending, and closed matters.</p>
      </section>
      <CaseTable cases={cases} />
    </>
  );
}

export default CasesPage;


