# MyBlog - A Full-Stack MERN Blog Application

### **Installation & Setup**
1.  **Clone the repository:**
2.  **Backend Setup:**
```sh
    # Navigate to the backend folder
    cd backend

    # Install NPM packages
    npm install

    # Create a .env file in the backend root and add your variables
    # (See .env.example below)
    ```
    Create a file named `.env` in the `backend` directory and add the following, replacing the placeholders with your own values:
    ```
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=a_strong_secret_key_of_your_choice
    PORT=5000
    ```
3.  **Frontend Setup:**
    - No installation is needed for the frontend.


### **Running the Application**
1.  **Start the Backend Server:**
    - In your terminal, from the `backend` folder, run:
      ```sh
      node server.js
      ```
    - The server will start on `http://localhost:5000`.

2.  **Start the Frontend:**
    - The easiest way is to use a live server extension (like "Live Server" in VS Code).
    - Right-click the `frontend/index.html` file and choose "Open with Live Server".
    - Your browser will open the application, typically at `http://127.0.0.1:5500`.
