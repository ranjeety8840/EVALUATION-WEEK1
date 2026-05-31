const Post = require("./models/Post");
const User = require("./models/User");

// POST HAVING LIKES > 10
async function postsMoreThan10Likes() {
  return Post.find({ likes: { $gt: 10 } }, "title likes createdAt").sort({
    likes: -1,
  });
}
// GMAIL USERS
async function gmailUsers() {
  return User.find({
    email: /@gmail\.com$/,
    role: "user",
  });
}
// POSTS WITH NODEJS OR MONGODB TAHGS
async function nodeMongoPosts() {
  return Post.find({
    tags: {
      $in: [/nodejs/i, /mongodb/i],
    },
  });
}
// INCREASE LIKES
async function increaseLikes(authorId) {
  return Post.updateMany({ author: authorId }, { $inc: { likes: 1 } });
}
// DELETE OLD POST
async function deleteOldPosts() {
  const date = new Date();
  date.setDate(date.getDate() - 30);
  return Post.deleteMany({
    createdAt: { $lt: date },
    likes: 0,
  });
}

// POST COUNT PETR AUTHER
async function postCountPerAuthor() {
  return Post.aggregate([
    {
      $group: {
        _id: "$author",
        totalPosts: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $project: {
        totalPosts: 1,
        user: 1,
      },
    },
  ]);
}

// TOP AUTHORS BY LIKES
async function topAuthorsLikes() {
  return Post.aggregate([
    {
      $group: {
        _id: "$author",
        totalLikes: { $sum: "$likes" },
      },
    },
    {
      $sort: { totalLikes: -1 },
    },
    {
      $limit: 3,
    },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user",
      },
    },
  ]);
}

module.exports = {
  postsMoreThan10Likes,
  gmailUsers,
  nodeMongoPosts,
  increaseLikes,
  deleteOldPosts,
  postCountPerAuthor,
  topAuthorsLikes,
};
