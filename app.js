import express, {urlencoded} from 'express';
import BodyParser from 'body-parser';

import {dirname} from "path";
import {fileURLToPath} from "url";

const dir = dirname(fileURLToPath(import.meta.url));

const port = 3000;
const app = express();

let isAuthorized = false;

app.use(express.static("public"));

app.use(BodyParser.urlencoded({ extended:true}));

app.use((req,res,next) => {

  if(req.body){

      isAuthorized = req.body["password"] === "password";
 }

  next();
});

app.get('/', (req, res) => {
    res.render("home.ejs",{bodyType:"default"});
});

app.get('/About', (req, res) => {

    res.render("home.ejs",{bodyType:"about"})

});

app.get('/Gallery',(req, res) => {

    res.render("home.ejs",{bodyType:"gallery"})

});

app.get('/Library',(req, res) => {

    res.render("home.ejs",{bodyType:"gallery"})

});

app.get("/login",(req,res)=>{

    res.render("login.ejs",{bodyType:"login"})

});

app.post('/loginAction', (req,res) => {

    let Uname = req.body["email"];
    res.render("DashBoard.ejs", {name: Uname});
});


app.listen(port);