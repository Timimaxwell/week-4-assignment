const validatePost = (req, res, next) => {
  const { title, content, category } = req.body

  if (!title || title.trim().length === 0) {
    return res.status(400).json({ success: false, message: "Title is required" })
  }

  if (!content || content.trim().length === 0) {
    return res.status(400).json({ success: false, message: "Content is required" })
  }

  if (!category) {
    return res.status(400).json({ success: false, message: "Category is required" })
  }

  next()
}

const validateCategory = (req, res, next) => {
  const { name } = req.body

  if (!name || name.trim().length === 0) {
    return res.status(400).json({ success: false, message: "Category name is required" })
  }

  next()
}

const validateComment = (req, res, next) => {
  const { content, author, email } = req.body

  if (!content || content.trim().length === 0) {
    return res.status(400).json({ success: false, message: "Comment content is required" })
  }

  if (!author || author.trim().length === 0) {
    return res.status(400).json({ success: false, message: "Author name is required" })
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: "Valid email is required" })
  }

  next()
}

module.exports = { validatePost, validateCategory, validateComment }
