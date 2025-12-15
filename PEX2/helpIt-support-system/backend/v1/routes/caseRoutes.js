

const express = require('express');
const router = express.Router(); 


const caseController = require('../controllers/caseController'); 



router.route('/')
    .get(caseController.getAllCases)   // GET 
    .post(caseController.createCase);  // POST 


router.route('/:id')
    .put(caseController.updateCase)    // PUT 
    .delete(caseController.deleteCase); // DELETE 


module.exports = router;