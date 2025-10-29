const mongoose = require("mongoose")

const commentSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: [true, "Please provide comment content"],
      maxlength: [1000, "Comment cannot be more than 1000 characters"],
    },
    author: {
      type: String,
      required: [true, "Please provide author name"],
    },
    email: {
      type: String,
      required: [true, "Please provide email"],
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    approved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
)

module.exports = mongoose.model("Comment", commentSchema)
