
const express =require("express");
const logger=require("./middlewars/logger")    
const {notfound,errorhandler}=require('./middlewars/errors')
const dotenv=require("dotenv");
const { connactDb } = require("./config/db");
dotenv.config();

connactDb();
 
const app= express();
app.use(express.json())
app.use(logger);

app.use("/api/books",require("./routes/books"))
app.use("/api/authors",require("./routes/authors"))
app.use("/api/auth",require("./routes/auth"))
app.use("/api/users",require("./routes/users"))
app.use(notfound)
app.use(errorhandler)


const port=process.env.PORT || 5000
app.listen(port, ()=> console.log(`server is run in ${process.env.NODE_ENV} MODE IN port ${port}`))
