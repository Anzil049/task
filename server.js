const express = require("express");

const app = express();

app.use(express.json());

app.use((err, req, res, next) => {
    if (err) {
        console.error(err.message);
    }
})

app.get("/products", async (req, res) => {
    try {
        const response = await fetch("https://dummyjson.com/products")
        const result=await response.json();
        res.status(200).json(result.products);
        
    }catch(err){
        res.status(400).send("error fetching data")
    }
})

app.listen(3000, () => {
    console.log("server started at port 3000")
})