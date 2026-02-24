const http = require("http");
const fs = require("fs");
const express = require("express");

const app = express();
const server = http.createServer(app);

app.get("/", (req, res) => {
    fs.readFile("index.html", function (err, data) {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.write(data);
        res.end();
    });
})

app.get("/getstarted", (req, res) => {
    fs.readFile("getstarted.html", function (err, data) {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.write(data);
        res.end();
    });
})

server.listen(7080, () => {
    console.log("Server running at http://localhost:7080/");
});