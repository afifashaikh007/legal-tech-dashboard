import React from 'react';

function CaseTable({ cases }) {
  return (
    <div className="card">
      <div className="card-header">
        <h2>Cases</h2>
        <span className="card-meta">{cases.length} total</span>
      </div>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Client</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {cases.length === 0 ? (
              <tr>
                <td colSpan="4" className="table-empty">
                  No cases found.
                </td>
              </tr>
            ) : (
              cases.map((c) => (
                <tr key={c._id}>
                  <td>{c.title}</td>
                  <td>{c.clientName}</td>
                  <td>
                    <span className={`status-pill status-${c.status?.toLowerCase() || 'unknown'}`}>
                      {c.status}
                    </span>
                  </td>
                  <td>
                    {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CaseTable;


