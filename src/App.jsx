import React, { useState, useEffect } from "react";
import formsEn from "./forms.json";      // English
import formsHi from "./forms_hi.json";   // Hindi
import formsTe from "./forms_te.json";   // Telugu
import "./index.css";

import Header from "./components/Header";
import Search from "./components/Search";
import CategoryBar from "./components/CategoryBar";
import FormCard from "./components/FormCard";
import Pagination from "./components/Pagination";
import Footer from "./components/Footer";

function App() {
  const [forms, setForms] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [selectedForm, setSelectedForm] = useState(null);
  const [language, setLanguage] = useState("en"); // default English

  const formsPerPage = 6;

  // Update forms whenever language changes
  useEffect(() => {
    if (language === "en") setForms(formsEn);
    if (language === "hi") setForms(formsHi);
    if (language === "te") setForms(formsTe);
  }, [language]);

  // Filter
  // Utility: normalize strings for flexible search
const normalize = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-zA-Z0-9\u0C00-\u0C7F]+/g, ""); 
// Filter
const filtered = forms.filter(
  (form) =>
    normalize(form.name).includes(normalize(search)) &&
    (category === "All" || form.category === category)
);



  // Pagination
  const totalPages = Math.ceil(filtered.length / formsPerPage);
  const paginated = filtered.slice((page - 1) * formsPerPage, page * formsPerPage);

  const categories = ["All", ...new Set(forms.map((f) => f.category))];

  return (
    <div>
      <Header />

      {/* Language Selector */}
      <div style={{ margin: "10px" }}>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="en">English</option>
          {/* <option value="hi">Hindi</option> */}
          <option value="te">Telugu</option>
        </select>
      </div>

      {/* Pass language to Search */}
      <Search search={search} setSearch={setSearch} language={language} />

      <CategoryBar categories={categories} setCategory={setCategory} language={language} />

      {/* Forms */}
      <div className="forms">
        {paginated.map((form, index) => (
          <FormCard key={index} form={form} setSelectedForm={setSelectedForm} />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} setPage={setPage} language={language} />

      {/* Modal Preview */}
      {selectedForm && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{selectedForm.name}</h2>
              <button className="close-btn" onClick={() => setSelectedForm(null)}>
                ✖
              </button>
            </div>
            <iframe
              src={selectedForm.file}
              title="Form Preview"
              width="100%"
              height="500px"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;
