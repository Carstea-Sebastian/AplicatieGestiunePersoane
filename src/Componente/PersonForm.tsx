import React, { useState } from "react";
import { Person } from "../Interfaces/Interfaces";

interface PersonFormProps {
  person: Person | null;
  onClose: () => void;
  onSave: (p: Person) => void;
}

const PersonForm: React.FC<PersonFormProps> = ({ person, onClose, onSave }) => {
  const [form, setForm] = useState<Person>(
    person || {
      id: crypto.randomUUID(),
      nume: "",
      prenume: "",
      cnp: "",
      serieCI: "",
      numarCI: "",
      adresa: "",
      dataNasterii: "",
    }
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setForm((prev) => ({ ...prev, pozaCI: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.nume.trim()) newErrors.nume = "Numele este obligatoriu";
    if (!form.prenume.trim()) newErrors.prenume = "Prenumele este obligatoriu";
    if (form.cnp.length !== 13) newErrors.cnp = "CNP-ul trebuie sa aiba 13 cifre";
    if (!form.serieCI.trim()) newErrors.serieCI = "Seria CI este obligatorie";
    if (!form.numarCI.trim()) newErrors.numarCI = "Numarul CI este obligatoriu";
    if (!form.adresa.trim()) newErrors.adresa = "Adresa este obligatorie";
    if (!form.dataNasterii) newErrors.dataNasterii = "Data nasterii este obligatorie";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave(form);
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{person ? "Editati persoana" : "Adauga persoana"}</h2>

        <div className="form-group">
          <label>Nume *</label>
          <input
            name="nume"
            value={form.nume}
            onChange={handleChange}
            className={`input ${errors.nume ? "error" : ""}`}
          />
          {errors.nume && <div className="error-text">{errors.nume}</div>}
        </div>

        <div className="form-group">
          <label>Prenume *</label>
          <input
            name="prenume"
            value={form.prenume}
            onChange={handleChange}
            className={`input ${errors.prenume ? "error" : ""}`}
          />
          {errors.prenume && <div className="error-text">{errors.prenume}</div>}
        </div>

        <div className="form-group">
          <label>CNP (13 cifre) *</label>
          <input
            name="cnp"
            value={form.cnp}
            onChange={handleChange}
            maxLength={13}
            className={`input ${errors.cnp ? "error" : ""}`}
          />
          {errors.cnp && <div className="error-text">{errors.cnp}</div>}
        </div>

        <div className="form-group">
          <label>Serie CI *</label>
          <input
            name="serieCI"
            value={form.serieCI}
            onChange={handleChange}
            maxLength={2}
            className={`input ${errors.serieCI ? "error" : ""}`}
          />
          {errors.serieCI && <div className="error-text">{errors.serieCI}</div>}
        </div>

        <div className="form-group">
          <label>Număr CI *</label>
          <input
            name="numarCI"
            value={form.numarCI}
            onChange={handleChange}
            maxLength={6}
            className={`input ${errors.numarCI ? "error" : ""}`}
          />
          {errors.numarCI && <div className="error-text">{errors.numarCI}</div>}
        </div>

        <div className="form-group">
          <label>Adresă *</label>
          <input
            name="adresa"
            value={form.adresa}
            onChange={handleChange}
            className={`input ${errors.adresa ? "error" : ""}`}
          />
          {errors.adresa && <div className="error-text">{errors.adresa}</div>}
        </div>

        <div className="form-group">
          <label>Data nasterii *</label>
          <input
            type="date"
            name="dataNasterii"
            value={form.dataNasterii}
            onChange={handleChange}
            className={`input ${errors.dataNasterii ? "error" : ""}`}
          />
          {errors.dataNasterii && <div className="error-text">{errors.dataNasterii}</div>}
        </div>

        <div className="form-group">
          <label>Poza CI</label>
          <input type="file" accept="image/*" onChange={handlePhoto} />
          {form.pozaCI && <img src={form.pozaCI} alt="Preview" style={{ marginTop: "0.5rem", maxWidth: "150px", borderRadius: "8px" }} />}
        </div>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            Anuleaza
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Salveaza
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonForm;