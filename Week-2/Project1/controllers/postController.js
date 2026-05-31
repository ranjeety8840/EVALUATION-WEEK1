const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  const post = await Post.create({
    ...req.body,
    author: req.user.id,
  });
  res.status(201).json(post);
};

exports.getPosts = async (req, res) => {
  let filter = {};
  if (req.query.tag) {
    filter.tags = req.query.tag;
  }
  const posts = await Post.find(filter).populate("author", "name email");
  res.json(posts);
};

exports.getSinglePost = async (req, res) => {
  const post = await Post.findById(req.params.id).populate(
    "author",
    "name email",
  );
  if (!post) {
    return res.status(404).json({
      message: "Post Not Found",
    });
  }
  res.json(post);
};

exports.updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({
      message: "Post Not Found",
    });
  }
  if (post.author.toString() !== req.user.id) {
    return res.status(403).json({
      message: "Not Allowed",
    });
  }
  const updated = await Post.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
};

exports.deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({
      message: "Post Not Found",
    });
  }
  if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({
      message: "Not Allowed",
    });
  }
  await post.deleteOne();
  res.json({
    message: "Post Deleted",
  });
};
