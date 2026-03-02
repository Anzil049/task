const express = require("express");
const axios = require("axios");
const mongoose = require("mongoose");
const Products = require("./models/Product")

const app = express();

mongoose.connect("mongodb://localhost:27017/inspler")
    .then(() => console.log("mongodb connected"))
    .catch((err)=>console.log("connection failed"))

app.use(express.json());



app.get("/products", async (req, res) => {
    try {
        const response = await axios.get("https://dummyjson.com/products")

        const { products } = response.data

        const filteredproducts = products.map(item => ({
            title: item.title,
            price: item.price,
            category: item.category
        }));

        const saveData = await Products.insertMany(filteredproducts);

        res.status(200).json(
            {
                success: true,
            }
        )



    } catch (err) {
        res.status(400).send("error fetching data")
    }
})

app.use((err, req, res, next) => {
    if (err) {
        console.error(err.message);
    }
})

app.listen(3000, () => {
    console.log("server started at port 3000")
})