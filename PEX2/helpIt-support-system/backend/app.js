
const express = require('express');
const cors = require('cors'); 


const caseRoutes = require('./v1/routes/caseRoutes'); 

const app = express();
const PORT = 3002; 

// middleware 
app.use(cors()); 
app.use(express.json());



app.get('/', (req, res) => {
    res.status(200).send("HelpIT Support System API Server is Running!");
});


app.use('/api/v1/cases', caseRoutes); 




app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
