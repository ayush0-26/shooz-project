import Category from "../models/Category.js";

// 📥 Get all categories
export const getCategories = async (req, res) => {
    try {
        const categories = await Category.find({}).sort({ createdAt: -1 });
        res.status(200).json({ categories });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 🚀 Add a new category
export const addCategory = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name || !name.trim()) {
            return res.status(400).json({ message: 'Category name is required!' });
        }

        // Check if category already exists
        const existingCategory = await Category.findOne({ name: name.trim() });
        if (existingCategory) {
            return res.status(400).json({ message: 'Category already exists!' });
        }

        const newCategory = new Category({
            name: name.trim()
        });

        await newCategory.save();
        res.status(201).json({ message: 'Category added successfully!', category: newCategory });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 📝 Update an existing category
export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({ message: 'Category name is required!' });
        }

        const updatedCategory = await Category.findByIdAndUpdate(
            id,
            { name: name.trim() },
            { new: true }
        );

        if (!updatedCategory) {
            return res.status(404).json({ message: 'Category not found!' });
        }

        res.status(200).json({ message: 'Category updated successfully!', category: updatedCategory });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 🗑️ Delete a category
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCategory = await Category.findByIdAndDelete(id);

        if (!deletedCategory) {
            return res.status(404).json({ message: 'Category not found!' });
        }

        res.status(200).json({ message: 'Category deleted successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
