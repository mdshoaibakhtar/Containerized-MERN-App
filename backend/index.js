// index.js
const express = require('express');
const app = express();
const port = 5000;

app.get('/', (req, res) => {
  res.send('Hello from Node.js inside Docker, Test case 1!');
}); 

// Fixed version
app.listen(port, "0.0.0.0", () =>
  console.log(`Backend running on port ${port}`)
);
