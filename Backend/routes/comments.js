const express = require("express")
const router = express.Router()
const Comment = require("../models/Comment")
const { validateComment } = require("../middleware/validation")

// GET comments for a post
router.get("/post/:postId", async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.postId, approved: true }).sort({
      createdAt: -1,
    })
    res.json({ success: true, data: comments })
  } catch (error) {
    next(error)
  }
})

// POST create comment
router.post("/", validateComment, async (req, res, next) => {
  try {
    const { content, author, email, post } = req.body

    const comment = new Comment({
      content,
      author,
      email,
      post,
      approved: true,
    })

    await comment.save()
    res.status(201).json({ success: true, data: comment })
  } catch (error) {
    next(error)
  }
})

module.exports = router
