import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";
import morgan from "morgan";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

//middleware
app.use(bodyParser.urlencoded({extended:true}));
app.use(morgan("combined"));
//custom middleware
//should be after body parse since this uses req.body is is parsed using bodyparser
app.use(logger);

function logger(req,res,next){
    console.log("Request method: ", req.method);
    next();
}

// app.get("/",(req,res)=>{
//     res.send("Hello World");
// });

app.get("/",(req,res)=>{
    res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit",(req,res)=>{
    console.log(req.body);
    // res.send(`<h1>${req.body.street}${req.body.pet}</h1>`) //both works
    res.send(`<h1>${req.body["street"]}${req.body["pet"]}</h1>`);
});

app.post("/register",(req,res)=>{
    res.sendStatus(200);
});

app.put("/user/angela",(req,res)=>{
    res.sendStatus(200);
});

app.patch("/user/angel",(req,res)=>{
    res.sendStatus(200);
});

app.delete("/user/angel",(req,res)=>{
    res.sendStatus(200);
});

app.listen(port,()=>{
    console.log(`server runnig on port ${port}`);
});