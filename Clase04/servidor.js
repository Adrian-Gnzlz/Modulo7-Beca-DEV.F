import express from "express";

const app = express();
const puerto = 3000;

app.get("/", (req, res) => {
    res.send("Hola Mundo desde Express!");
});

app.listen(puerto, () => {
    console.log(`Servidor ejecutándose en http://localhost:${puerto}`);
});
