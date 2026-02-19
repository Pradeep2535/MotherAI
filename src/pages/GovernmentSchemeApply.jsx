import React, { useMemo, useState } from "react";
import axios from "axios";
import "../cssonly/government-scheme.css";

const schemeOptions = [
  "Janani Suraksha Yojana",
  "Pradhan Mantri Matru Vandana Yojana",
  "Ayushman Bharat - PMJAY",
  "State Maternity Benefit",
  "Other"
];

const pregnancyStages = [
  "First Trimester",
  "Second Trimester",
  "Third Trimester",
  "Postpartum"
];

const GovernmentSchemeApply = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    dob: "",
    phone: "",
    address: "",
    pregnancy_stage: "",
    income: "",
    scheme_name: "",
    other_scheme: "",
    id_type: "Aadhaar"
  });
  const [idDocument, setIdDocument] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const schemeName = useMemo(() => {
    if (formData.scheme_name === "Other") {
      return formData.other_scheme.trim();
    }
    return formData.scheme_name;
  }, [formData.other_scheme, formData.scheme_name]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files && event.target.files[0];
    setIdDocument(file || null);
  };

  const validate = () => {
    if (!formData.full_name.trim()) return "Full name is required.";
    if (!formData.dob) return "Date of birth is required.";
    if (!formData.phone.trim()) return "Phone number is required.";
    if (!formData.address.trim()) return "Address is required.";
    if (!formData.pregnancy_stage) return "Pregnancy stage is required.";
    if (!formData.income) return "Household income is required.";
    if (!schemeName) return "Scheme name is required.";
    if (!formData.id_type) return "ID type is required.";
    if (!idDocument) return "ID document is required.";
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    const payload = new FormData();
    payload.append("full_name", formData.full_name);
    payload.append("dob", formData.dob);
    payload.append("phone", formData.phone);
    payload.append("address", formData.address);
    payload.append("pregnancy_stage", formData.pregnancy_stage);
    payload.append("income", formData.income);
    payload.append("scheme_name", schemeName);
    payload.append("id_type", formData.id_type);
    payload.append("id_document", idDocument);

    setSubmitting(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/api/scheme-applications",
        payload,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setSuccess(response.data?.message || "Application submitted.");
      setFormData({
        full_name: "",
        dob: "",
        phone: "",
        address: "",
        pregnancy_stage: "",
        income: "",
        scheme_name: "",
        other_scheme: "",
        id_type: "Aadhaar"
      });
      setIdDocument(null);
    } catch (err) {
      const message = err.response?.data?.error || "Submission failed. Try again.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="scheme-page">
      <div className="scheme-backdrop" />
      <div className="scheme-layout">
        <header className="scheme-header">
          <p className="scheme-kicker">Maternal Health Support</p>
          <h1>Government Scheme Application</h1>
          <p className="scheme-subtitle">
            Upload your ID and apply for a maternal health scheme in minutes.
          </p>
        </header>

        <section className="scheme-grid">
          <div className="scheme-card scheme-info">
            <h2>What you need</h2>
            <ul>
              <li>Government ID (Aadhaar or PAN)</li>
              <li>Basic personal and pregnancy details</li>
              <li>Household income estimate</li>
            </ul>
            <div className="scheme-highlight">
              <p>Make sure the document is clear and readable.</p>
            </div>
          </div>

          <form className="scheme-card scheme-form" onSubmit={handleSubmit}>
            <h2>Applicant details</h2>
            {error && <div className="scheme-alert scheme-alert-error">{error}</div>}
            {success && (
              <div className="scheme-alert scheme-alert-success">{success}</div>
            )}

            <div className="scheme-field">
              <label htmlFor="full_name">Full name</label>
              <input
                id="full_name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Enter your name"
                type="text"
                autoComplete="name"
              />
            </div>

            <div className="scheme-field-group">
              <div className="scheme-field">
                <label htmlFor="dob">Date of birth</label>
                <input
                  id="dob"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  type="date"
                />
              </div>
              <div className="scheme-field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  type="tel"
                  autoComplete="tel"
                />
              </div>
            </div>

            <div className="scheme-field">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street, city, state"
                rows="3"
              />
            </div>

            <div className="scheme-field-group">
              <div className="scheme-field">
                <label htmlFor="pregnancy_stage">Pregnancy stage</label>
                <select
                  id="pregnancy_stage"
                  name="pregnancy_stage"
                  value={formData.pregnancy_stage}
                  onChange={handleChange}
                >
                  <option value="">Select stage</option>
                  {pregnancyStages.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </div>
              <div className="scheme-field">
                <label htmlFor="income">Household income</label>
                <input
                  id="income"
                  name="income"
                  value={formData.income}
                  onChange={handleChange}
                  placeholder="Annual income"
                  type="number"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="scheme-field">
              <label htmlFor="scheme_name">Scheme</label>
              <select
                id="scheme_name"
                name="scheme_name"
                value={formData.scheme_name}
                onChange={handleChange}
              >
                <option value="">Select scheme</option>
                {schemeOptions.map((scheme) => (
                  <option key={scheme} value={scheme}>
                    {scheme}
                  </option>
                ))}
              </select>
            </div>

            {formData.scheme_name === "Other" && (
              <div className="scheme-field">
                <label htmlFor="other_scheme">Other scheme name</label>
                <input
                  id="other_scheme"
                  name="other_scheme"
                  value={formData.other_scheme}
                  onChange={handleChange}
                  placeholder="Enter scheme name"
                  type="text"
                />
              </div>
            )}

            <div className="scheme-field-group">
              <div className="scheme-field">
                <label htmlFor="id_type">ID type</label>
                <select
                  id="id_type"
                  name="id_type"
                  value={formData.id_type}
                  onChange={handleChange}
                >
                  <option value="Aadhaar">Aadhaar</option>
                  <option value="PAN">PAN</option>
                </select>
              </div>
              <div className="scheme-field">
                <label htmlFor="id_document">Upload ID document</label>
                <input
                  id="id_document"
                  name="id_document"
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                />
                {idDocument && (
                  <span className="scheme-file-name">{idDocument.name}</span>
                )}
              </div>
            </div>

            <button className="scheme-submit" type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit application"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default GovernmentSchemeApply;
