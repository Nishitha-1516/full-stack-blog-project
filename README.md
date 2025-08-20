# MyBlog - A Full-Stack MERN Blog Application

This guide provides instructions on how to set up and run the project on your local machine for development and testing purposes.

---

## 🚀 Installation & Setup

Follow these steps to get your development environment running.

1.  **Clone the Repository**
    ```sh
    git clone https://github.com/Nishitha-1516/full-stack-blog-project.git
    cd full-stack-blog-project
    ```

2.  **Set Up the Backend**
    - Navigate to the backend directory.
      ```sh
      cd backend
      ```
    - Install the required NPM packages.
      ```sh
      npm install
      ```
    - Create a new file named `.env` in the `backend` directory. Copy the following content into it and replace the placeholder values with your actual credentials.
      ```env
      MONGO_URI=your_mongodb_connection_string
      JWT_SECRET=a_strong_secret_key_of_your_choice
      PORT=5000
      ```

3.  **Set Up the Frontend**
    - No special installation is needed for the frontend. All necessary files are included.

---

## ▶️ Running the Application

You'll need to run the backend and frontend servers simultaneously in two separate terminals.

1.  **Start the Backend Server**
    - From the `backend` folder, run the following command:
      ```sh
      node server.js
      ```
    - The server will start and listen for requests on `http://localhost:5000`.

2.  **Start the Frontend Server**
    - The easiest method is to use the **Live Server** extension in a code editor like VS Code.
    - Right-click the `frontend/index.html` file and choose "Open with Live Server".
    - Your browser will open the application, typically at `http://127.0.0.1:5500`.
