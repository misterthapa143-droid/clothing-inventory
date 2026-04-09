const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const productRoutes = require('./routes/products');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());

// ROUTES
app.use('/products', productRoutes);

// TEST ROUTE
app.get('/', (req, res) => {
    res.send("API is running");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});