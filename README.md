# Blog App REST API

A RESTful Blog Application Backend built using **Node.js, Express.js, MongoDB, and Mongoose**. This project provides APIs for managing blog post interactions, including creating comments, liking posts, and unliking posts.

## Features

- Create comments on blog posts.
- Like blog posts.
- Unlike previously liked posts.
- Store comments and likes in MongoDB.
- Maintain relationships between posts, comments, and likes using Mongoose.
- Populate related documents to retrieve associated data.
- RESTful API architecture.
- Asynchronous operations using JavaScript Async/Await.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JavaScript | Backend programming language |
| Postman | API testing |

## Project Structure

```text
Blog-App/
│
├── controllers/
│   ├── commentController.js
│   └── likeController.js
│
├── models/
│   ├── postModel.js
│   ├── commentModel.js
│   └── likeModel.js
│
├── routes/
│   ├── commentRoutes.js
│   └── likeRoutes.js
│
├── config/
│   └── database.js
│
├── .env
├── .gitignore
├── index.js
└── package.json
```

*Note: Adjust the folder and file names according to your actual project structure.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd blog-app-rest-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=4000
MONGODB_URL=your_mongodb_connection_string
```

Add any other environment variables required by your application.

### 5. Start the Server

For a regular Node.js setup:

```bash
node index.js
```

If you have configured Nodemon:

```bash
npm run dev
```

## API Features and Functionality

### 1. Create Comment

Creates a new comment for a particular blog post.

**Function:** `createComment`

**Request Body:**

```json
{
    "post": "POST_ID",
    "user": "USER_ID",
    "body": "This is a great blog post!"
}
```

**Functionality:**
- Receives the post ID, user ID, and comment body.
- Creates a new comment document.
- Saves the comment in MongoDB.
- Adds the comment ID to the corresponding post's comments array.
- Populates the comments array to retrieve related comment details.

### 2. Like a Post

Allows a user to like a blog post.

**Function:** `likepost`

**Request Body:**

```json
{
    "post": "POST_ID",
    "user": "USER_ID"
}
```

**Functionality:**
- Creates a new Like document.
- Saves the like in MongoDB.
- Adds the Like ID to the corresponding post's likes array.
- Populates the likes array to retrieve related like details.

### 3. Unlike a Post

Removes a previously created like from a blog post.

**Function:** `unlikePost`

**Request Body:**

```json
{
    "post": "POST_ID",
    "like": "LIKE_ID"
}
```

**Functionality:**
- Finds and deletes the Like document associated with the post.
- Removes the deleted Like ID from the post's likes array.
- Returns the updated post.

## Database Relationships

This project uses Mongoose references to establish relationships between different collections.

**Post Model**
- Stores blog post information.
- Maintains references to comments and likes.

**Comment Model**
- Stores comment information.
- References the related post and user.

**Like Model**
- Stores like information.
- References the related post and user.

These relationships allow MongoDB documents to be connected using ObjectId references and populated using Mongoose's `populate()` method.

## API Testing

You can test the API endpoints using **Postman**.

Test the following operations:

- Create a comment.
- Like a post.
- Unlike a post.

Use the appropriate HTTP methods and endpoint URLs configured in your Express routes.

## Error Handling

The controllers use `try...catch` blocks to handle asynchronous errors during database operations.

Errors are logged in the console, and appropriate JSON responses are returned to the client.

## Future Improvements

- Implement user authentication using JWT.
- Add authorization to ensure users can only manage their own comments and likes.
- Prevent users from liking the same post multiple times.
- Add comment deletion and updating functionality.
- Add pagination for comments.
- Validate request data and MongoDB ObjectIds.
- Use database transactions to keep post references and related documents consistent.

## Author

Developed as a backend development project using Node.js, Express.js, and MongoDB.

---

If you find this project useful, consider giving the repository a ⭐.