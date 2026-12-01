const express = require('express')
const config = require('./config.json')
const formidable = require('formidable')
const path = require('path')

const app = express()
app.use(express.json())

app.post("/upload", (req, res) => {
    const form = formidable({
        uploadDir: config.uploadDir,
        keepExtensions: true,

        filename: (name, ext, part) => {
            return part.originalFilename;
        }
    });
})

// app.use(path.join(__dirname, "/static"))
app.listen(config.port, () => {
    console.log("Server OK. Port:", config.port)
})