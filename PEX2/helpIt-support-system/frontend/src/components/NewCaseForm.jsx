
import { useState } from 'react';

const NewCaseForm = ({ onCaseCreated }) => {
   
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Medium'); 

    const handleSubmit = (e) => {
        e.preventDefault(); 

      
        const newCase = {
            title,
            description,
            priority,
        };

    
        onCaseCreated(newCase); 

        // reset form fields
        setTitle('');
        setDescription('');
        setPriority('Medium');
    };

    return (
        <div className="new-case-form-container">
            <h2>Registrer ny sak</h2>
            <form onSubmit={handleSubmit}>
                
                <div className="form-group">
                    <label htmlFor="title">Saknavn (Title):</label><br />
                    <input
                        id="title"
                        className="form-input"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Beskrivelse (Description):</label><br />
                    <textarea
                        id="description"
                        className="form-textarea"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="priority">Prioritet (Priority):</label>
                    <select
                        id="priority"
                        className="form-input"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>
                
                <button type="submit">Registrer sak</button>
            </form>
            <hr />
        </div>
    );
};

export default NewCaseForm;