const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use((_, response, next) => {
  response.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.use('/api/v1', require('./api/v1/FoodTruck'));
app.use('/', require('./Routes/Static'));

app.use((error, _, response, __) => {
  console.error(error);
  response.status(500).json({ error: 'Server error' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});