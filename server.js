const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

//Setting EJS as the template engine so I can show dynamic blog posts.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//Express can read form data from the user.
app.use(express.urlencoded({ extended: true }));

// I use this folder for my CSS file.
app.use(express.static(path.join(__dirname, "public")));

// I am storing the posts in an array because this project does not use a database.
let posts = [];

// I use this number to give every post its own id.
let postId = 1;

// These are the categories users can choose from.
const categories = ["Tech", "Lifestyle", "Education", "Other"];

// This route shows the homepage.
app.get("/", (req, res) => {
  const selectedCategory = req.query.category || "All";

  // I filter the posts only if the user picks a category.
  let shownPosts = posts;

  if (selectedCategory !== "All") {
    shownPosts = posts.filter(post => post.category === selectedCategory);
  }

  res.render("index", {
    posts: shownPosts,
    categories: categories,
    selectedCategory: selectedCategory
  });
});

// This route creates a new blog post.
app.post("/posts", (req, res) => {
  const newPost = {
    id: postId,
    creator: req.body.creator,
    title: req.body.title,
    category: req.body.category,
    content: req.body.content,
    createdAt: new Date().toLocaleString()
  };

  posts.push(newPost);
  postId++;

  res.redirect("/");
});

// This route shows the edit page for one post.
app.get("/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find(post => post.id === id);

  if (!post) {
    return res.send("Post not found.");
  }

  res.render("edit", {
    post: post,
    categories: categories
  });
});

// This route saves the edited post.
app.post("/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find(post => post.id === id);

  if (!post) {
    return res.send("Post not found.");
  }

  // I update the old post with the new form information.
  post.creator = req.body.creator;
  post.title = req.body.title;
  post.category = req.body.category;
  post.content = req.body.content;

  res.redirect("/");
});

// This route deletes a post.
app.post("/delete/:id", (req, res) => {
  const id = Number(req.params.id);

  // I keep every post except the one that matches the delete button.
  posts = posts.filter(post => post.id !== id);

  res.redirect("/");
});

// This starts the server.
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
