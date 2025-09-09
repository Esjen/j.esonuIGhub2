import express from "express";
import {logger} from "./express-middleware/logger.js";

const app = express();

app.use(logger); //has called request and response next();

app.get('/home', (request, response) => {
    response.send("Hello World");
    console.log("I came after the middleware");
})

app.get('/about', (request, response) => {
    response.send("About us Page");
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
