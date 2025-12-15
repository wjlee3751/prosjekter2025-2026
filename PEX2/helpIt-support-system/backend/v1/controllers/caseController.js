
const { readCases, writeCases } = require('../data/dataHandler'); 



// 1. READ (GET)
const getAllCases = async (req, res) => {
    try {
        const cases = await readCases();
        
        res.status(200).json(cases);
    } catch (error) {
        console.error('Error in getAllCases:', error.message);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};




// 2. CREATE (POST)
const createCase = async (req, res) => {
    try {
        const newCaseData = req.body;


        if (!newCaseData.title || !newCaseData.description) {
            return res.status(400).json({ message: 'Title and description are required' });
        }

        const cases = await readCases();

        const newId = cases.length > 0 ? Math.max(...cases.map(c => c.id)) + 1 : 1;
        //const newId = cases.length + 1;
        
        const caseToSave = {
            id: newId,
            status: newCaseData.status || 'Open',
            title: newCaseData.title,
            description: newCaseData.description,
            
        };
        
        cases.push(caseToSave);
        await writeCases(cases);

        res.status(201).json(caseToSave);
    } catch (error) {
        console.error('Error in createCase:', error.message);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};



// 3. UPDATE (PUT)
const updateCase = async (req, res) => {
    try {
        const caseId = parseInt(req.params.id);
        const updatedData = req.body;
        let cases = await readCases();
        const index = cases.findIndex(c => c.id === caseId);

        if (index !== -1) {
            cases[index] = {
                ...cases[index],
                ...updatedData
            };

            await writeCases(cases);
            res.status(200).json(cases[index]);
        } else {
            res.status(404).json({ message: `Case with ID ${caseId} not found` });
        }
    } catch (error) {
        console.error('Error in updateCase:', error.message);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};



// 4. DELETE
const deleteCase = async (req, res) => {
    try {
        const caseId = parseInt(req.params.id);
        let cases = await readCases();

        const initialLength = cases.length;
        cases = cases.filter(c => c.id !== caseId);

        if (cases.length < initialLength) {
            await writeCases(cases);
            res.status(204).send();
        } else {
            res.status(404).json({ message: `Case with ID ${caseId} not found` });
        }
    } catch (error) {
        console.error('Error in deleteCase:', error.message);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};



module.exports = {
    getAllCases,
    createCase,
    updateCase,
    deleteCase
};