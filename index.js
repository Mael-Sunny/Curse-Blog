import express from "express";
import bodyParser from "body-parser";


const app = express();
const port = 3000;
let userIsAuthorised = false;

// To make our public folder files static
app.use(express.static("public"));

// Setting EJS as the view engine here
app.set("view engine", "ejs");

// Setting up the Middleware (bodyparser)
app.use(bodyParser.urlencoded({ extended: true }));

// Defining our array to hold our posts
let posts = [];
let postId = 1;

// PASSWORD AND USER AUTHENTICATION SECTION
// Handling our Logout request. This request wasnt handled when i placed it below the login request
app.get("/logout", (req, res) => {
  console.log("Logout has been clicked")
  userIsAuthorised = false;
  res.redirect("/");
});

// Serving up our login page
app.get("/login", (req, res) => {
  res.render("../views/partials/login.ejs", { userIsAuthorised })
});

// Handling the login request from the client side


app.post("/check", (req, res) => {
  const {username, password} = req.body; 

  if (username === "Smui" && password === "BlogWebsite") {
    userIsAuthorised = true;
    res.redirect("/");
  }
  else {
    res.render("../views/partials/404.ejs")
  }
});


// OTHER CODES PERTAINING TO OTHER THINGS
// Rendering our homepage 
app.get("/", (req, res) => {
    res.render("home.ejs", { posts, userIsAuthorised });
});

// New post form
app.get("/posts/new", (req, res) => {
    res.render("form.ejs", { post: null, userIsAuthorised });
});

// Creating posts
app.post("/posts", (req, res) => {
    const newPost = {
        id: postId++,
        title: req.body.title,
        content: req.body.content,
        date: new Date().toLocaleString()
    };
    posts.push(newPost);
    res.redirect("/");
});

// Viewing Post
app.get('/posts/:id', (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  res.render('post', { post, userIsAuthorised });
});


// Edit post form
app.get('/posts/:id/edit', (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  res.render('form', { post, userIsAuthorised });
});

// Update post
app.post('/posts/:id/edit', (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  post.title = req.body.title;
  post.content = req.body.content;
  res.redirect('/');
});

// Delete post
app.post('/posts/:id/delete', (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.redirect('/');
});

// Handling other pages of the website
// For the About page
app.get("/about", (req, res) => {
  res.render("../views/about.ejs", { userIsAuthorised } );
});
app.get("/contact", (req, res) => {
  res.render("../views/contact.ejs", { userIsAuthorised } );
});


// For the Funny Postpages handling
app.get("/postpage1", (req, res) => {
  res.render("../views/postpage1.ejs", { userIsAuthorised } );
});
app.get("/postpage2", (req, res) => {
  res.render("../views/postpage2.ejs", { userIsAuthorised } );
});
app.get("/postpage3", (req, res) => {
  res.render("../views/postpage3.ejs", { userIsAuthorised } );
});
app.get("/postpage4", (req, res) => {
  res.render("../views/postpage4.ejs", { userIsAuthorised } );
});
app.get("/postpage5", (req, res) => {
  res.render("../views/postpage5.ejs", { userIsAuthorised } );
});
app.get("/postpage6", (req, res) => {
  res.render("../views/postpage6.ejs", { userIsAuthorised } );
});

// For the summary book and advice pages
app.get("/postpage7", (req, res) => {
  res.render("../views/postpage7.ejs", { userIsAuthorised } );
});
app.get("/postpage8", (req, res) => {
  res.render("../views/postpage8.ejs", { userIsAuthorised } );
});
app.get("/postpage9", (req, res) => {
  res.render("../views/postpage9.ejs", { userIsAuthorised } );
});
app.get("/postpage10", (req, res) => {
  res.render("../views/postpage10.ejs", { userIsAuthorised } );
});


// Starting the server here
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});