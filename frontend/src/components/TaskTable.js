import React from 'react';

function TaskTable({ tasks, onUpdateStatus, onDelete }) {
  return (
    <div className="card">
      <div className="card-header">
        <h2>Tasks</h2>
        <span className="card-meta">{tasks.length} total</span>
      </div>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Case</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Due</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="6" className="table-empty">
                  No tasks found.
                </td>
              </tr>
            ) : (
              tasks.map((t) => (
                <tr key={t._id}>
                  <td>{t.title}</td>
                  <td>{t.caseId?.title || '—'}</td>
                  <td>
                    <div className="status-cell">
                      <span className={`status-pill status-${t.status?.toLowerCase() || 'unknown'}`}>
                        {t.status}
                      </span>
                      <select
                        className="status-select"
                        value={t.status}
                        onChange={(e) => onUpdateStatus(t._id, e.target.value)}
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </div>
                  </td>
                  <td>{t.priority}</td>
                  <td>
                    {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}
                  </td>
                  <td>
                    <button
                      className="ghost-button danger"
                      onClick={() => onDelete(t._id)}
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

export default TaskTable;


