const http = require("http");
const path = require("path");
const fs   = require("fs");

const PORT = process.env.PORT ?? 5000;

const server = http.createServer((req, res) => {
    switch (req.url) {
        case "/":
            break;
        case "/about":
            break;
        case "/contact-me":
            break;
        default:
            break;
    }
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
