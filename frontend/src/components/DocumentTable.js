import React from 'react';

function DocumentTable({ documents, onUpdateStatus, onDelete }) {
  return (
    <div className="card">
      <div className="card-header">
        <h2>Documents</h2>
        <span className="card-meta">{documents.length} total</span>
      </div>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Case</th>
              <th>Type</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.length === 0 ? (
              <tr>
                <td colSpan="5" className="table-empty">
                  No documents found. Create some via the API.
                </td>
              </tr>
            ) : (
              documents.map((doc) => (
                <tr key={doc._id}>
                  <td>{doc.title}</td>
                  <td>{doc.caseId?.title || '—'}</td>
                  <td>{doc.documentType}</td>
                  <td>
                    <div className="status-cell">
                      <span className={`status-pill status-${doc.status?.toLowerCase() || 'unknown'}`}>
                        {doc.status}
                      </span>
                      <select
                        className="status-select"
                        value={doc.status}
                        onChange={(e) => onUpdateStatus(doc._id, e.target.value)}
                      >
                        <option>Draft</option>
                        <option>Review</option>
                        <option>Approved</option>
                        <option>Filed</option>
                      </select>
                    </div>
                  </td>
                  <td>
                    {doc.createdAt
                      ? new Date(doc.createdAt).toLocaleDateString()
                      : '—'}
                  </td>
                  <td>
                    <button
                      className="ghost-button danger"
                      onClick={() => onDelete(doc._id)}
                    >
                      Delete
                    </button>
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

export default DocumentTable;


