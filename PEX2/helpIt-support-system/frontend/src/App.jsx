
import { useState, useEffect } from 'react';
import CaseList from './components/CaseList';
import NewCaseForm from './components/NewCaseForm';
import './App.css';

const API_URL = 'http://localhost:3002/api/v1/cases';

function App() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingCase, setEditingCase] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');


  const fetchCases = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Datatilgang mislyktes: ${res.status}`);
      const data = await res.json();
      setCases(data);
    } catch (err) {
      console.error('fetchCases error', err);
      setError(err.message || 'En feil oppstod ved lasting av data.');
    } finally {
      setLoading(false);
    }
  };



  const handleCaseCreate = async (newCase) => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCase),
      });

      if (!res.ok) throw new Error(`Opprettelse mislyktes: ${res.status}`);

      const created = await res.json();

      setCases(prev => [created, ...prev]);
    } catch (err) {
      console.error('handleCaseCreate error', err);
      setError(err.message || 'En feil oppstod under opprettelse av sak.');
      alert('En feil oppstod under opprettelse av sak. Se konsollen.');
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {

    fetchCases();
    
  }, []);

  const handleDeleteCase = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok && response.status !== 204) {
        throw new Error('Sletting av sak mislyktes.');
      }

      setCases(cases.filter(c => c.id !== id));
      
    } catch (error) {
      console.error('Error deleting case:', error);
      alert('En feil oppstod under sletting av sak.');
    }
  };


  const handleEditCase = (id) => {
    const caseToEdit = cases.find(c => c.id === id);
    if (caseToEdit) {
      setEditingCase(id);
      setEditTitle(caseToEdit.title);
      setEditDescription(caseToEdit.description);
    }
  };

  const handleSaveEdit = async () => {
    if (!editingCase) return;

    try {
      const response = await fetch(`${API_URL}/${editingCase}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: editTitle, description: editDescription }),
      });

      if (!response.ok) throw new Error('Redigering mislyktes');

      setCases(prev =>
        prev.map(c =>
          c.id === editingCase
            ? { ...c, title: editTitle, description: editDescription }
            : c
        )
      );
      setEditingCase(null);
    } catch (error) {
      console.error('Error editing case:', error);
      alert('En feil oppstod under redigering.');
    }
  };

  const handleCancelEdit = () => {
    setEditingCase(null);
    setEditTitle('');
    setEditDescription('');
  };

  const handleChangeStatus = async (id) => {
    const currentCase = cases.find(c => c.id === id);
    if (!currentCase) return;

    const statusFlow = { 'Open': 'In Progress', 'In Progress': 'Closed', 'Closed': 'Open' };
    const newStatus = statusFlow[currentCase.status] || 'Open';

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error('Statusoppdatering mislyktes');

      setCases(prev =>
        prev.map(c => c.id === id ? { ...c, status: newStatus } : c)
      );
    } catch (error) {
      console.error('Error updating status:', error);
      alert('En feil oppstod under statusoppdatering.');
    }
  };


  return (
    <div className="App">
      <h1> HelpIT Støttesystem</h1>
      
      <NewCaseForm onCaseCreated={handleCaseCreate} /> 

      {error && <p style={{ color: 'red' }}>Feil: {error}</p>}

      {loading ? (
        <p>Laster data...</p>
      ) : (
        <CaseList 
          cases={cases} 
          onDelete={handleDeleteCase}
          onEdit={handleEditCase}
          onChangeStatus={handleChangeStatus}
        />
      )}



      {/* redigerer popup */}

      {editingCase && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Rediger sak</h2>
            
            <div className="form-group">
              <label htmlFor="edit-title">Tittel:</label><br />
              <input
                id="edit-title"
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-description">Beskrivelse:</label><br />
              <textarea
                id="edit-description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="form-textarea"
              />
            </div>

            <div className="modal-buttons">
              <button onClick={handleCancelEdit} className="btn btn-cancel">
                Avbryt
              </button>
              <button onClick={handleSaveEdit} className="btn btn-save">
                Lagre
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;