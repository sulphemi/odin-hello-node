const http = require("http");
const path = require("path");
const fs   = require("fs");

const PORT = process.env.PORT ?? 8080;

const serveFile = (res, filename, http_status = 200) => {
    fs.readFile(path.join(__dirname, filename), (err, content) => {
        if (err) throw err;
        res.writeHead(http_status, { "Content-Type" : "text/html" });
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
            serveFile(res, "404.html", 404);
            break;
    }
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
