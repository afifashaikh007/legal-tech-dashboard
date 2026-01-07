import React from 'react';

function getStatusCounts(documents) {
  const counts = {};
  documents.forEach((doc) => {
    const status = doc.status || 'Unknown';
    counts[status] = (counts[status] || 0) + 1;
  });
  return counts;
}

function DocumentStatusPie({ documents }) {
  const counts = getStatusCounts(documents);
  const statuses = Object.keys(counts);
  const total = documents.length || 1;

  const colors = {
    Draft: '#60a5fa',
    Review: '#f97316',
    Approved: '#22c55e',
    Filed: '#6366f1',
    Unknown: '#9ca3af',
  };

  let cumulative = 0;
  const segments = statuses.map((status) => {
    const value = counts[status];
    const angle = (value / total) * 360;
    const startAngle = cumulative;
    const endAngle = cumulative + angle;
    cumulative += angle;

    const largeArcFlag = angle > 180 ? 1 : 0;

    const radius = 60;
    const center = 70;

    const startRadians = (Math.PI / 180) * (startAngle - 90);
    const endRadians = (Math.PI / 180) * (endAngle - 90);

    const x1 = center + radius * Math.cos(startRadians);
    const y1 = center + radius * Math.sin(startRadians);
    const x2 = center + radius * Math.cos(endRadians);
    const y2 = center + radius * Math.sin(endRadians);

    const d = [
      `M ${center} ${center}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      'Z',
    ].join(' ');

    return {
      status,
      value,
      color: colors[status] || colors.Unknown,
      d,
    };
  });

  return (
    <div className="card">
      <div className="card-header">
        <h2>Document Status</h2>
        <span className="card-meta">Pie chart by status</span>
      </div>
      <div className="pie-layout">
        <svg width="160" height="160" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="60" fill="#e5e7eb" />
          {documents.length > 0
            ? segments.map((seg) => (
                <path key={seg.status} d={seg.d} fill={seg.color} />
              ))
            : null}
        </svg>
        <div className="legend">
          {statuses.length === 0 ? (
            <div className="legend-empty">No data yet</div>
          ) : (
            statuses.map((status) => (
              <div key={status} className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ backgroundColor: colors[status] || colors.Unknown }}
                />
                <span className="legend-label">{status}</span>
                <span className="legend-value">
                  {counts[status]} ({Math.round((counts[status] / total) * 100)}%)
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default DocumentStatusPie;


