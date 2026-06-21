import express from "express";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/",(req,res)=>{
    const data = {
        title : "EJS TAGS",
        seconds: new Date().getSeconds(),
        items : ["apple","banana","cherry"],
        htmlContent: "<strong>This is bold text</strong>",
    };
    res.render('index2.ejs',data);
});

app.listen(port, () =>{
    console.log(`listening on port ${port}`);
});