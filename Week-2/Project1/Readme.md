# Blog Platform Backend

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/your-username/blog-project.git
```

### 2. Move to Project Folder

```bash
cd blog-project
```

### 3. Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root folder.

Example:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/blogdb

JWT_SECRET=mysecretkey
```

You can also copy values from `.env.example`.

---

## Run the Application

Start the server:

```bash
npm start
```

Expected Output:

```bash
MongoDB Connected
Server Running On Port 5000
```

