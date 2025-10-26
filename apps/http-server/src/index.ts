
import express from "express";

const app = express();

app.get("/",(req,res)=>{
    res.json({
        msg : "Hi there"
    })
})

app.listen(3001);