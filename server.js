const express = require('express');
const { errorHandler } = require('./middleware/errorMiddleware');
require('dotenv').config();

const app = express();
const cors = require('cors');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
  res.send('TEST 123');
});

app.use('/api/tasks', require('./routes/taskRoutes'));

app.use(errorHandler);
app.use(cors());

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveri po punon ne portin ${PORT}`);
});