const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;
const loggerMiddleware = (req, res, next) => {
    const timestamp = new Date().toLocaleString();
    const method = req.method;
    const route = req.url;
    const log = `${timestamp} | ${method} | ${route}\n`;
    const filePath = path.join(__dirname, "logs.txt");
    fs.appendFile(filePath, log, (err) => {
        if (err) {
            console.error("Error writing log:", err);
        }
    });
    console.log(log.trim());
    next();
};
app.use(loggerMiddleware);
app.get("/", (req, res) => {
    res.send("Home Page");
});
app.get("/contact", (req, res) => {
    res.send("Contact Page");
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});