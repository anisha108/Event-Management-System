const express = require('express');
const app = express();
const port = 5001;

app.get('/', (req, res) => {
    res.send('Hello, Hi!');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});



