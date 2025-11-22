const express = require("express");
const app = express();
const PORT = 4000;
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is working! 👋");
});

app.post("/message", (req, res) => {
    const text = req.body.text;
    res.send('you sent: ' + text);
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});