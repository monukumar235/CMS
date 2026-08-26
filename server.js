import express from 'express'
import {connectDB,connection} from './config/db.js'


let app = express();

let port = process.env.PORT || 5000;

app.use("/", (req, res) => {
    res.send("Hello dost");
})

let scanDb = async () => {
    await connectDB();
    await connection.sync({ alter: true });
    app.listen(port, () => {
        console.log(`server started at http://localhost:${port}`);
    });
}

scanDb();

