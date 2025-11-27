import React, { useEffect, useState } from "react";
import { Person } from "./Interfaces/Interfaces";
import PersonForm from "./Componente/PersonForm";
import "./css/index.css";

const LOCAL_ST_KEY="gestiune-persoane";

const App: React.FC = () => {
  const [persons,setPersons]=useState<Person[]>(()=>{
    const saved= localStorage.getItem(LOCAL_ST_KEY);
    return saved ? JSON.parse(saved):[];
  })
  
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Person | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editPerson, setEditPerson] = useState<Person | null>(null);

  useEffect(()=>{
    localStorage.setItem(LOCAL_ST_KEY,JSON.stringify(persons));
  },[persons]);

  const filtered = persons.filter((p) =>
    `${p.nume} ${p.prenume}`.toLowerCase().includes(search.toLowerCase())
  );

  const Save = (person: Person) => {
    if (editPerson) {
      setPersons(persons.map(p => p.id === person.id ? person : p));
    } else {
      setPersons([...persons, person]);
    }
    setShowForm(false);
    setEditPerson(null);
  };

  const Edit = (person: Person) => {
    setEditPerson(person);
    setShowForm(true);
  };

  const Delete = (id: string) => {
    if (window.confirm("Sigur doresti sa stergi persoana?")) {
      setPersons(persons.filter(p => p.id !== id));
      if (selected?.id === id) setSelected(null);
    }
  };

  const copyToClipboard = (p: Person) => {
    const text = `Subsemnatul ${p.nume} ${p.prenume}, CNP ${p.cnp}, domiciliat in ${p.adresa}`;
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
            <div className="empty">Nicio persoana gasita</div>
          ) : (
            filtered.map((p) => (
              <div
                key={p.id}
                className={`person-item ${selected?.id === p.id ? "active" : ""}`}
                onClick={() => setSelected(p)}
              >
                <strong>{p.nume} {p.prenume}</strong>
                <div style={{ fontSize: "0.875rem", color: "#64748b" }}>CNP: {p.cnp}</div>
              </div>
            ))
          )}
        </div>

        {selected ? (
          <div className="details">
            <h2>Detalii Persoana</h2>
            <p><strong>Nume:</strong> {selected.nume}</p>
            <p><strong>Prenume:</strong> {selected.prenume}</p>
            <p><strong>CNP:</strong> {selected.cnp}</p>
            <p><strong>Serie CI:</strong> {selected.serieCI}</p>
            <p><strong>Numar CI:</strong> {selected.numarCI}</p>
            <p><strong>Adresa:</strong> {selected.adresa}</p>
            <p><strong>Data nasterii:</strong> {selected.dataNasterii}</p>

            {selected.pozaCI && <img src={selected.pozaCI} alt="CI" />}

            <div className="actions">
              <button onClick={() => copyToClipboard(selected)} className="btn btn-success">
                Copiaza date
              </button>
              <button onClick={() => Edit(selected)} className="btn btn-primary">
                Editeaza
              </button>
              <button onClick={() => Delete(selected.id)} className="btn btn-danger">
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
          onSave={Save}
        />
      )}
    </div>
  );
};

export default App;