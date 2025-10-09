// index.js
const express = require('express');
const app = express();
const port = 5000;

app.get('/', (req, res) => {
  res.send('Hello from Node.js inside Docker, Test case 1!');
}); 

// Fixed version
app.listen(port, () =>
  console.log(`Backend running on port ${port}`)
);
