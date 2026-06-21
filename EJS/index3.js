import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.render("index3.ejs");
})

app.post("/submit",(req,res)=>{
    let len = req.body["fName"].length + req.body["lName"].length;
    res.render("index3.ejs",{nlen:len});
})

app.listen(port,()=>{
    console.log(`listening on port ${port}`);
});