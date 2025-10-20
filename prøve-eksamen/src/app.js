
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());


const productsRouter = require('./v1/routes/products');
app.use('/api/v1/products', productsRouter);

module.exports = app; 



