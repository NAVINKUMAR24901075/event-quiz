const express = require("express");
const http = require("http");

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;

// Store sessions
const sessions = {};

app.use(express.json());

// Serve index.html
app.use(express.static(__dirname));

// Get session
app.get("/api/session/:code", (req, res) => {
    const code = req.params.code;

    if (!sessions[code]) {
        return res.status(404).json({
            error: "Session not found"
        });
    }

    res.json(sessions[code]);
});

// Save session
app.post("/api/session/:code", (req, res) => {
    const code = req.params.code;

    sessions[code] = req.body;

    res.json({
        success: true
    });
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Quiz server running on port ${PORT}`);
});