const http = require("http");

const APP_INFO = {
  app: "jenkins-demo-app",
  version: "1.0.0"
};

function requestHandler(req, res) {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({
      message: "Jenkins + Kubernetes Rolling Update Demo",
      version: APP_INFO.version
    }));
    return;
  }

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({
      status: "UP",
      version: APP_INFO.version
    }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Not Found" }));
}

const server = http.createServer(requestHandler);

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT} - version ${APP_INFO.version}`);
  });
}

module.exports = { server, APP_INFO };