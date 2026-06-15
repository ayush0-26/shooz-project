import Product from "../models/Product.js";

export const createProduct = async (req, res) => {
    try {
        const { name, brand, price, category } = req.body;
        if (!req.file)
            return res.status(400).json({ message: 'Please upload a product image!' });
        const imagePath = `http://localhost:5000/uploads/${req.file.filename}`;
        const newProduct = new Product({
            name, brand, 
            price: Number(price),
            category, 
            image: imagePath

        });
        await newProduct.save();
        res.status(201).json({ message: 'Product added successfully!', product: newProduct });
    } catch (error) {
        res.status(500).json({ messange: 'Server Error', error: error.message });
    }
};

export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({}).sort({ createdAt: -1 });
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, brand, price, category } = req.body;
        let updatedData = { name, brand, price: Number(price), category };

        if (req.file) {
            updatedData.image = `http://localhost:5000/uploads/${req.file.filename}`;
        }
        const updatedProduct = await Product.findByIdAndUpdate(id, updatedData, { new: true });
        res.status(200).json({ message: 'Product Updated Successfully!', product: updatedProduct });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message })
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await Product.findByIdAndDelete(id);
        res.status(200).json({ message: 'product deleted from database successfully!' });

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message })
    }
}
