# CS-312-MiniProject-1

This is my mini blog web app for CS 312. I built it using Node.js, Express.js, and EJS.

## About the Project

This app lets users create and manage simple blog posts. A user can add their name, a title, a category, and the blog content. The posts show up on the homepage after they are created.

## Features

* Create a new blog post
* View blog posts on the homepage
* Edit an existing post
* Delete a post
* Add a category to a post
* Filter posts by category
* Responsive layout for smaller screens

## Tools Used

* Node.js
* Express.js
* EJS
* HTML
* CSS

## How to Run It

First, install the project packages:

```bash
npm install
```

Then start the server:

```bash
npm start
```

After that, open this in the browser:

```text
http://localhost:3000
```

## Note

This project does not use a database. The posts are stored in an array on the server, so they reset when the server restarts.
This README file is used to run the program seperate from a Github deployment