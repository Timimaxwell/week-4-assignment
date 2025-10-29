const express = require("express")
const router = express.Router()
const Category = require("../models/Category")
const { validateCategory } = require("../middleware/validation")

// GET all categories
router.get("/", async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 })
    res.json({ success: true, data: categories })
  } catch (error) {
    next(error)
  }
})

// POST create category
router.post("/", validateCategory, async (req, res, next) => {
  try {
    const { name, description } = req.body

    const existingCategory = await Category.findOne({ name })
    if (existingCategory) {
      return res.status(400).json({ success: false, message: "Category already exists" })
    }

    const category = new Category({ name, description })
    await category.save()

    res.status(201).json({ success: true, data: category })
  } catch (error) {
    next(error)
  }
})

module.exports = router
