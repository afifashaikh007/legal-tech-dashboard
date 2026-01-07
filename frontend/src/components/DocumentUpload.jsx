import React, { useState } from "react";

function DocumentUpload() {
  const [form, setForm] = useState({
    number: "",
    expiryDate: "",
    email: "",
  });
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const data = new FormData();
    data.append("document", file);
    data.append("number", form.number);
    data.append("expiryDate", form.expiryDate);
    data.append("email", form.email);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: data,
      });

      const json = await res.json();
      setResult(json);
    } catch (err) {
      setResult({ status: "Error", details: ["Upload failed"] });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card upload-card">
      <header className="card-header">
        <h2>AI Document Verification</h2>
        <p className="muted-text">
          Upload a document and let AI automatically identify and verify it.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="upload-grid">
        <div className="form-group">
          <label>Document Number</label>
          <input
            required
            placeholder="Enter document number"
            value={form.number}
            onChange={(e) =>
              setForm({ ...form, number: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Expiry Date</label>
          <input
            type="date"
            required
            value={form.expiryDate}
            onChange={(e) =>
              setForm({ ...form, expiryDate: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Email for Notification</label>
          <input
            type="email"
            required
            placeholder="user@example.com"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        <div className="form-group full-width">
          <label>Upload Document</label>
          <input
            type="file"
            required
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        <div className="form-actions full-width">
          <button className="primary-button" disabled={loading}>
            {loading ? "AI Verifying..." : "Upload & Verify"}
          </button>
        </div>
      </form>

      {result && (
        <div
          className={`info-banner ${
            result.status === "Verified"
              ? "info-banner-success"
              : "info-banner-error"
          }`}
        >
          <p>
            <strong>Status:</strong> {result.status}
          </p>

          {result.documentType && (
            <p>
              <strong>Detected Type:</strong> {result.documentType}
            </p>
          )}

{result.details?.length > 0 && (
  <ul>
    {result.details.map((d, i) => (
      <li key={i}>
        {typeof d === "string" ? d : d.reason}
      </li>
    ))}
  </ul>
)}

        </div>
      )}
    </section>
  );
}

export default DocumentUpload;
