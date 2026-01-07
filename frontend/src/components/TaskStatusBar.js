import React from 'react';

function TaskStatusBar({ tasks }) {
  const counts = tasks.reduce(
    (acc, t) => {
      const key = t.status || 'Unknown';
      acc[key] = (acc[key] || 0) + 1;
      acc.total += 1;
      return acc;
    },
    { total: 0 }
  );

  const order = ['Pending', 'In Progress', 'Completed', 'Unknown'];
  const colors = {
    Pending: '#fbbf24',
    'In Progress': '#60a5fa',
    Completed: '#22c55e',
    Unknown: '#9ca3af',
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>Task Progress</h2>
        <span className="card-meta">Bar by status</span>
      </div>
      <div className="bar-chart">
        {counts.total === 0 ? (
          <div className="legend-empty">No tasks yet</div>
        ) : (
          order.map((status) => {
            const value = counts[status] || 0;
            const width = counts.total ? (value / counts.total) * 100 : 0;
            return (
              <div key={status} className="bar-row">
                <span className="bar-label">{status}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${width}%`,
                      backgroundColor: colors[status],
                    }}
                  />
                </div>
                <span className="bar-value">
                  {value} ({Math.round(width)}%)
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default TaskStatusBar;


