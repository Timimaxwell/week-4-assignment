const express = require("express")
const router = express.Router()
const Post = require("../models/Post")
const { validatePost } = require("../middleware/validation")

// GET all posts with pagination and filtering
router.get("/", async (req, res, next) => {
  try {
    const page = Number.parseInt(req.query.page) || 1
    const limit = Number.parseInt(req.query.limit) || 10
    const category = req.query.category
    const search = req.query.search

    const query = { published: true }

    if (category) {
      query.category = category
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
      ]
    }

    const total = await Post.countDocuments(query)
    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit)

    res.json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    next(error)
  }
})

// GET single post
router.get("/:id", async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" })
    }

    // Increment views
    post.views += 1
    await post.save()

    res.json({ success: true, data: post })
  } catch (error) {
    next(error)
  }
})

// POST create post
router.post("/", validatePost, async (req, res, next) => {
  try {
    const { title, content, excerpt, category, author, featuredImage } = req.body

    const post = new Post({
      title,
      content,
      excerpt,
      category,
      author,
      featuredImage,
    })

    await post.save()
    res.status(201).json({ success: true, data: post })
  } catch (error) {
    next(error)
  }
})

// PUT update post
router.put("/:id", validatePost, async (req, res, next) => {
  try {
    const { title, content, excerpt, category, author, featuredImage, published } = req.body

    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" })
    }

    post.title = title
    post.content = content
    post.excerpt = excerpt
    post.category = category
    post.author = author
    post.featuredImage = featuredImage
    post.published = published

    await post.save()
    res.json({ success: true, data: post })
  } catch (error) {
    next(error)
  }
})

// DELETE post
router.delete("/:id", async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id)

    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" })
    }

    res.json({ success: true, message: "Post deleted successfully" })
  } catch (error) {
    next(error)
  }
})

module.exports = router
