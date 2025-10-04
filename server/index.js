
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const dotenv = require('dotenv');
const dishRoutes = require('./routes/dishRoutes');
const orderRoutes = require('./routes/orderRoutes');



dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/dishes', dishRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => res.send('API is running'));

mongoose.connect(process.env.MONGO_URI, )
  .then(() => app.listen(5000, () => console.log('Server running on port 5000')))
  .catch((err) => console.log(err));