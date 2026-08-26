import express from 'express'
import dotenv from 'dotenv'


let app = express();
dotenv.config();
let port = process.env.PORT || 5000;

app.use("/",(req,res)=>{
    res.send("Hello dost");
})

app.listen(port,()=>{
    console.log(`server started at http://localhost:${port}`);
});

