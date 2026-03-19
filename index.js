const express = require('express');
const app = express();
const port = 2800;

app.get('/', (req, res) => {
  res.send('Hello from Dockploy Test App!');
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
