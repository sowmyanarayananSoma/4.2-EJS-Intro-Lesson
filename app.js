import express from "express";
import path from "path";
import { fileURLToPath } from "url";
//import routes

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

//enable ejs engine

//let ejs know which folder to look for views


app.use(express.static(path.join(__dirname, "public")));
//map routes

//add response for home page -"/"

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
