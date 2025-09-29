import React from "react";

function FormCard({ form, setSelectedForm }) {
  return (
    <div className="form-card">
      <h3>{form.name}</h3>
      <p>{form.category}</p>
      <div className="form-actions">
        <a
          className="open-link"
          href={form.file}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open
        </a>
        <button
          className="download-btn"
          onClick={() => window.open(form.file)}
        >
          Download
        </button>
        <button className="print-btn" onClick={() => setSelectedForm(form)}>
          Preview
        </button>
      </div>
    </div>
  );
}

export default FormCard;
