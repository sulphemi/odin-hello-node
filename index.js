const http = require("http");
const path = require("path");
const fs   = require("fs");

const PORT = process.env.PORT ?? 8080;

const serveFile = (res, filename) => {
    fs.readFile(path.join(__dirname, filename), (err, content) => {
        if (err) throw err;
        res.writeHead(200, { "Content-Type" : "text/html" });
        res.end(content);
    });
}

const server = http.createServer((req, res) => {
    switch (req.url) {
        case "/":
            serveFile(res, "index.html");
            break;
        case "/about":
            serveFile(res, "about.html");
            break;
        case "/contact-me":
            serveFile(res, "contact-me.html");
            break;
        default:
            res.writeHead(404, { "Content-Type" : "text" });
            res.end("Not found :c");
            break;
    }
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
