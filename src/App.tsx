import React, { useState, useEffect } from "react";
import { Person } from "./Interfaces/Interfaces";
import PersonForm from "./Componente/PersonForm";
import "./css/index.css";

const App: React.FC = () => {
  const [persons, setPersons] = useState<Person[]>([]);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Person | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editPerson, setEditPerson] = useState<Person | null>(null);

  useEffect(() => {
    fetchPersons();
  }, []);

  const fetchPersons = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/persoane");
      
      if (!response.ok) {
        throw new Error("Nu s-a putut conecta la server");
      }

      const data = await response.json();
      setPersons(data); 
    } catch (error) {
      console.error("Eroare la incarcare:", error);
    }
  };
  
  const checkExpiration = (dateStr: string) => {
    const today = new Date();
    const expirationDate = new Date(dateStr);
    const diffTime = expirationDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { 
        status: 'expired', 
        message: `CI expirat (${expirationDate.toLocaleDateString('ro-RO')})!`, 
        days: Math.abs(diffDays) 
      };
    } else if (diffDays <= 30) {
      return { status: 'expiring-soon', message: `Expiră în ${diffDays} zile!`, days: diffDays };
    }
    return { status: 'valid', message: '', days: diffDays };
  };

  const filtered = persons.filter((p) =>
    `${p.nume} ${p.prenume}`.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (savedPerson: Person) => {
    const exists = persons.some((p) => p.id === savedPerson.id);
    if (exists) {
      setPersons(persons.map((p) => (p.id === savedPerson.id ? savedPerson : p)));
    } else {
      setPersons([savedPerson, ...persons]);
    }
    setShowForm(false);
    setEditPerson(null);
  };

  const handleEdit = (person: Person) => {
    setEditPerson(person);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Sigur doresti sa stergi persoana?")) {
      setPersons(persons.filter(p => p.id !== id));
      if (selected?.id === id) setSelected(null);
    }
  };

  const copyToClipboard = (p: Person) => {
    const text = `Subsemnatul ${p.nume} ${p.prenume}, CNP ${p.cnp}, domiciliat in ${p.adresa}, data nasterii ${p.dataNasterii}, cu seria ${p.serieCI}, numarul ${p.numarCI}, data emiterii ${p.dataEmiterii}, data expirare ${p.dataExpirareCI}, emis de ${p.emisDe}, adresa ${p.adresa}`;
    navigator.clipboard.writeText(text);
    alert("Date copiate în clipboard");
  };

  return (
    <div className="container">
      <h1 className="header">Gestiune Persoane</h1>

      <div className="search-bar">
        <input
          className="input"
          placeholder="Cauta persoana..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditPerson(null);
            setShowForm(true);
          }}
        >
          + Adauga persoana
        </button>
      </div>

      <div className="grid">
        <div className="list">
          {filtered.length === 0 ? (
            <div className="empty">Nicio persoana gasită</div>
          ) : (
            filtered.map((p) => {
              const expiration = checkExpiration(p.dataExpirareCI);
              return (
                <div
                  key={p.id}
                  className={`person-item ${selected?.id === p.id ? "active" : ""} ${expiration.status === 'expired' ? 'expired' : expiration.status === 'expiring-soon' ? 'expiring-soon' : ''}`}
                  onClick={() => setSelected(p)}
                >
                  <strong>{p.nume} {p.prenume}</strong>
                  <div style={{ fontSize: "0.875rem", color: "#64748b" }}>CNP: {p.cnp}</div>
                  {expiration.status !== 'valid' && (
                    <div style={{ fontSize: "0.75rem", fontWeight: "600", marginTop: "0.25rem", color: expiration.status === 'expired' ? '#dc2626' : '#d97706' }}>
                      {expiration.message}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {selected ? (
          <div className="details">
            <h2>Detalii Persoana</h2>
            <p><strong>Nume:</strong> {selected.nume}</p>
            <p><strong>Prenume:</strong> {selected.prenume}</p>
            <p><strong>CNP:</strong> {selected.cnp}</p>
            <p><strong>Sex:</strong> {selected.sex === 'M' ? 'Masculin' : 'Feminin'}</p>
            <p><strong>Cetatenie:</strong> {selected.cetatenie}</p>
            <p><strong>Localitatea nasterii:</strong> {selected.locNastere}</p>
            <p><strong>Judetul:</strong> {selected.judetNastere}</p>
            <p><strong>Data nasterii:</strong> {selected.dataNasterii}</p>
            <p><strong>Serie CI:</strong> {selected.serieCI}</p>
            <p><strong>Numar CI:</strong> {selected.numarCI}</p>
            <p><strong>Data emiterii:</strong> {selected.dataEmiterii}</p>
            <p><strong>Data expirare CI:</strong> {selected.dataExpirareCI}</p>
            <p><strong>Emis de:</strong> {selected.emisDe}</p>
            <p><strong>Adresă:</strong> {selected.adresa}</p>

            {(() => {
              const expiration = checkExpiration(selected.dataExpirareCI);
              if (expiration.status === 'expired') {
                return (
                  <div className="alert alert-danger " color="red">
                    ⚠️ {expiration.message}
                  </div>
                );
              } else if (expiration.status === 'expiring-soon') {
                return (
                  <div className="alert alert-warning">
                    ⏰ {expiration.message}
                  </div>
                );
              }
              return null;
            })()}

            {selected.pozaCI && <img src={selected.pozaCI} alt="CI" />}

            <div className="actions">
              <button onClick={() => copyToClipboard(selected)} className="btn btn-success">
                Copiaza date
              </button>
              <button onClick={() => handleEdit(selected)} className="btn btn-primary">
                Editeaza
              </button>
              <button onClick={() => handleDelete(selected.id)} className="btn btn-danger">
                Sterge
              </button>
            </div>
          </div>
        ) : (
          <div className="empty">Selecteaza o persoana pentru a vedea detaliile</div>
        )}
      </div>

      {showForm && (
        <PersonForm
          person={editPerson}
          onClose={() => {
            setShowForm(false);
            setEditPerson(null);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default App;