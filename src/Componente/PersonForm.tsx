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
      sex: "",
      cetatenie: "Romana",
      locNastere: "",
      judetNastere: "",
      dataNasterii: "",
      serieCI: "",
      numarCI: "",
      dataEmiterii: "",
      dataExpirareCI: "",
      emisDe: "",
      adresa: "",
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
  
  if (!form.nume?.trim()) newErrors.nume = "Numele este obligatoriu";
  if (!form.prenume?.trim()) newErrors.prenume = "Prenumele este obligatoriu";
  if (!form.cnp || form.cnp.length !== 13) newErrors.cnp = "CNP-ul trebuie sa aiba 13 cifre";
  if (!form.sex) newErrors.sex = "Sexul este obligatoriu";
  if (!form.cetatenie?.trim()) newErrors.cetatenie = "Cetatenia este obligatorie";
  if (!form.locNastere?.trim()) newErrors.locNastere = "Localitatea de nastere este obligatorie";
  if (!form.judetNastere?.trim()) newErrors.judetNastere = "Judetul de nastere este obligatoriu";
  if (!form.dataNasterii) newErrors.dataNasterii = "Data nasterii este obligatorie";
  if (!form.serieCI?.trim()) newErrors.serieCI = "Seria CI este obligatorie";
  if (!form.numarCI?.trim()) newErrors.numarCI = "Numarul CI este obligatoriu";
  if (!form.dataEmiterii) newErrors.dataEmiterii = "Data emiterii este obligatorie";
  if (!form.dataExpirareCI) newErrors.dataExpirareCI = "Data expirarii CI este obligatorie";
  if (!form.emisDe?.trim()) newErrors.emisDe = "Autoritatea emitenta este obligatorie";
  if (!form.adresa?.trim()) newErrors.adresa = "Adresa este obligatorie";
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  const handleSubmit = async () => {
    if (!validate()) return;

    // Aflam daca suntem pe Modificare (avem un prop 'person' valid cu ID) sau Adaugare
    // Atentie: 'person' este prop-ul primit de componenta, nu state-ul 'form'
    const isEditMode = !!person && !!person.id; 

    const url = isEditMode 
        ? `http://127.0.0.1:8000/api/persoane/${person.id}` 
        : "http://127.0.0.1:8000/api/persoane";            

    const method = isEditMode ? "PUT" : "POST";

    try {
      const { id, ...dateFaraId } = form;
      const payload = isEditMode ? form : dateFaraId; 

      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 422 && data.errors) {
            const serverErrors: Record<string, string> = {};
            Object.keys(data.errors).forEach((key) => {
                serverErrors[key] = data.errors[key][0];
            });
            setErrors(serverErrors);
            alert("Verifica erorile din formular (campuri rosii).");
        } else {
            throw new Error(data.message || "Eroare la server");
        }
        return;
      }

      alert(isEditMode ? "Modificarile au fost salvate!" : "Persoana a fost adaugata!");
      
      onSave(data.person); 
      onClose();

    } catch (error) {
      console.error("Eroare:", error);
      alert("Nu s-a putut salva. Verifica conexiunea.");
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{person ? "Editeaza persoana" : "Adauga persoana"}</h2>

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
          <label>Sex *</label>
          <select
            name="sex"
            value={form.sex}
            onChange={(e) => handleChange(e as any)}
            className={`input ${errors.sex ? "error" : ""}`}
          >
            <option value="">Selecteaza</option>
            <option value="M">Masculin</option>
            <option value="F">Feminin</option>
          </select>
          {errors.sex && <div className="error-text">{errors.sex}</div>}
        </div>

        <div className="form-group">
          <label>Cetatenie *</label>
          <input
            name="cetatenie"
            value={form.cetatenie}
            onChange={handleChange}
            className={`input ${errors.cetatenie ? "error" : ""}`}
          />
          {errors.cetatenie && <div className="error-text">{errors.cetatenie}</div>}
        </div>

        <div className="form-group">
          <label>Localitatea *</label>
          <input
            name="locNastere"
            value={form.locNastere}
            onChange={handleChange}
            className={`input ${errors.locNastere ? "error" : ""}`}
          />
          {errors.locNastere && <div className="error-text">{errors.locNastere}</div>}
        </div>

        <div className="form-group">
          <label>Judetul *</label>
          <input
            name="judetNastere"
            value={form.judetNastere}
            onChange={handleChange}
            className={`input ${errors.judetNastere ? "error" : ""}`}
          />
          {errors.judetNastere && <div className="error-text">{errors.judetNastere}</div>}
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
          <label>Serie CI *</label>
          <input
            name="serieCI"
            value={form.serieCI}
            onChange={handleChange}
            className={`input ${errors.serieCI ? "error" : ""}`}
          />
          {errors.serieCI && <div className="error-text">{errors.serieCI}</div>}
        </div>

        <div className="form-group">
          <label>Numar CI *</label>
          <input
            name="numarCI"
            value={form.numarCI}
            onChange={handleChange}
            className={`input ${errors.numarCI ? "error" : ""}`}
          />
          {errors.numarCI && <div className="error-text">{errors.numarCI}</div>}
        </div>

        <div className="form-group">
          <label>Adresa *</label>
          <input
            name="adresa"
            value={form.adresa}
            onChange={handleChange}
            className={`input ${errors.adresa ? "error" : ""}`}
          />
          {errors.adresa && <div className="error-text">{errors.adresa}</div>}
        </div>

        <div className="form-group">
          <label>Data emiterii CI *</label>
          <input
            type="date"
            name="dataEmiterii"
            value={form.dataEmiterii}
            onChange={handleChange}
            className={`input ${errors.dataEmiterii ? "error" : ""}`}
          />
          {errors.dataEmiterii && <div className="error-text">{errors.dataEmiterii}</div>}
        </div>

        <div className="form-group">
          <label>Data expirare CI *</label>
          <input
            type="date"
            name="dataExpirareCI"
            value={form.dataExpirareCI}
            onChange={handleChange}
            className={`input ${errors.dataExpirareCI ? "error" : ""}`}
          />
          {errors.dataExpirareCI && <div className="error-text">{errors.dataExpirareCI}</div>}
        </div>

        <div className="form-group">
          <label>Emis de *</label>
          <input
            name="emisDe"
            value={form.emisDe}
            onChange={handleChange}
            placeholder="ex: SPCLEP SECTOR 1"
            className={`input ${errors.emisDe ? "error" : ""}`}
          />
          {errors.emisDe && <div className="error-text">{errors.emisDe}</div>}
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