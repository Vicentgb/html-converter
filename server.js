const express = require("express");
const multer = require("multer");
const { exec } = require("child_process");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

// archivo
app.post("/convert/file", upload.single("file"), (req, res) => {
  const input = req.file.path;
  const output = input + ".html";

  exec(`pandoc ${input} -o ${output}`, () => {
    const html = fs.readFileSync(output, "utf8");
    fs.unlinkSync(input);
    fs.unlinkSync(output);
    res.send(html);
  });
});

// texto
app.use(express.text());
app.post("/convert/text", (req, res) => {
  const input = `temp_${Date.now()}.txt`;
  const output = input + ".html";

  fs.writeFileSync(input, req.body);

  exec(`pandoc ${input} -o ${output}`, () => {
    const html = fs.readFileSync(output, "utf8");
    fs.unlinkSync(input);
    fs.unlinkSync(output);
    res.send(html);
  });
});

app.listen(3001, () => console.log("API activa"));

app.get("/test", (req, res) => {
  res.send("API funcionando");
});
