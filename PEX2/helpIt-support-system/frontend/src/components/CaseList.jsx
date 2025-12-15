

const CaseList = ({ cases, onDelete, onEdit, onChangeStatus }) => { 
    return (
        <div className="case-list-container">
            <h2>Saksliste ({cases.length})</h2>
            
            {cases.length === 0 && <p>Ingen registrerte saker.</p>}

            {cases.map(item => (
                <div key={item.id} className="case-item">
                    <p>
                        <strong>Status: {item.status}</strong> (ID: {item.id})
                        
                
                        <div style={{ float: 'right' }}>
                            <button 
                                onClick={() => onChangeStatus(item.id)}
                                style={{ marginRight: '8px', backgroundColor: '#28a745', color: 'white' }}
                            >
                                Endre status
                            </button>
                            <button 
                                onClick={() => onEdit(item.id)}
                                style={{ marginRight: '8px' }}
                            >
                                Rediger
                            </button>
                            <button 
                                onClick={() => onDelete(item.id)}
                                style={{ backgroundColor: '#dc3545', color: 'white' }}
                            >
                                Slett
                            </button>
                        </div>
                    </p>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    
                    <hr style={{ clear: 'both' }}/> 
                </div>
            ))}
        </div>
    );
};

export default CaseList;