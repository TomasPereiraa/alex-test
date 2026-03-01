const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);

app.get('/', (req, res) => res.json({ status: 'Sistema online' }));

app.listen(process.env.PORT || 3000, () => {
  console.log(`Servidor a correr na porta ${process.env.PORT || 3000}`);
});
