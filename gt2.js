const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});
let products = [
    { id: 1, name: "Laptop", price: 800, category: "electronics", inStock: true },
    { id: 2, name: "Phone", price: 500, category: "electronics", inStock: false },
    { id: 3, name: "Shirt", price: 30, category: "clothing", inStock: true },
    { id: 4, name: "Shoes", price: 70, category: "clothing", inStock: true }
];
app.get("/products", (req, res) => {
    let result = [...products];
    const { category, maxPrice, inStock } = req.query;
    if (category) {
        result = result.filter(p => p.category === category);
    }
    if (maxPrice) {
        result = result.filter(p => p.price <= Number(maxPrice));
    }
    if (inStock !== undefined) {
        const stockValue = inStock === "true";
        result = result.filter(p => p.inStock === stockValue);
    }
    res.json({
        success: true,
        count: result.length,
        data: result
    });
});
app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }
    res.json({
        success: true,
        data: product
    });
});
app.post("/products", (req, res) => {
    const { name, price, category, inStock } = req.body;
    if (!name || price === undefined || !category || inStock === undefined) {
        return res.status(400).json({
            success: false,
            message: "All fields (name, price, category, inStock) are required"
        });
    }
    if (typeof name !== "string" ||
        typeof price !== "number" ||
        typeof category !== "string" ||
        typeof inStock !== "boolean") {
        return res.status(400).json({
            success: false,
            message: "Invalid data types"
        });
    }
    const newProduct = {
        id: products.length + 1,
        name,
        price,
        category,
        inStock
    };
    products.push(newProduct);
    res.status(201).json({
        success: true,
        message: "Product added successfully",
        data: newProduct
    });
});
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});