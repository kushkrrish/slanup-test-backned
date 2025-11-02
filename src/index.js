const express=require("express");
const {port}=require("./config/serverConfig");
const app=express();
const bodyParser=require("body-parser");
const dbconnect = require("./config/dbConfig");
const apiRouter = require("./router/index");
const cors = require('cors');
app.use(cors({
  origin: "http://localhost:5173", // frontend
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type", "x-access-token"], // ✅ allow headers
}));

app.use(bodyParser.json());
app.use(bodyParser.text());
app.use(bodyParser.urlencoded());
app.use('/api',apiRouter);

app.listen(port,()=>{
    console.log(`Server started at port ${port}`);
    dbconnect();
});