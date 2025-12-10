const http = require("http")
const fs = require("fs")
const path = require("path")

function servePage(res, fileName, statusCode = 200) {
  const filePath = path.join(__dirname, "pages", fileName)

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/html" })
      return res.end("<h1>500 - Server is having some sort of Error please wait</h1>")
    }
    res.writeHead(statusCode, { "Content-Type": "text/html" })
    res.end(data)
  });
}

const server = http.createServer((req, res) => {
  const route = req.url.toLowerCase();

  if (route === "/" || route === "/home") {
    servePage(res, "home.html", 200)
  } 
  else if (route === "/about") {
    servePage(res, "about.html", 200)
  } 
  else if (route === "/contact") {
    servePage(res, "contact.html", 200)
  } 
  else {
    servePage(res, "404.html", 404)
  }
});


const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})