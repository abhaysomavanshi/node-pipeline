const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {"Content-Type": "text/html"});

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Node.js Jenkins Pipeline</title>
        </head>
        <body>
            <h1>NODE.JS PIPELINE PROJECT</h1>
            <h2>Jenkins Build Successful</h2>
            <p>This website is deployed using Jenkins Pipeline.</p>
            <p>GitHub → Jenkins → Build → Test → Deploy</p>
            <h2>Version: 3.0</h2>
        </body>
        </html>
    `);
});

server.listen(8080, '0.0.0.0', () => {
    console.log("Server running on port 8080");
});
