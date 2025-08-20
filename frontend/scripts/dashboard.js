const API_URL = 'http://localhost:5000';
const createPostForm = document.getElementById('create-post-form');
const userPostsGrid = document.getElementById('user-posts-grid');
const welcomeMessage = document.getElementById('welcome-message');
const logoutBtn = document.getElementById('logout-btn');
// Get user info from local storage
const userInfo = JSON.parse(localStorage.getItem('userInfo'));
// Protect the page
if (!userInfo) {
    window.location.href = 'login.html';
} else {
    welcomeMessage.textContent = `Welcome, ${userInfo.name}!`;
}
// Function to fetch and display user's posts
async function fetchUserPosts() {
    try {
        const res = await fetch(`${API_URL}/api/posts/myposts`, {
            headers: {
                'Authorization': `Bearer ${userInfo.token}`,
            },
        });
        const posts = await res.json();
        
        userPostsGrid.innerHTML = '';
        posts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            const imageHtml = post.image
                ? `<img src="${API_URL}/${post.image}" alt="${post.title}">`
                : '';
                
            postCard.innerHTML = `
                ${imageHtml}
                <div class="post-card-content">
                    <h3>${post.title}</h3>
                    <p>${post.content}</p>
                    <button class="btn btn-danger" onclick="deletePost('${post._id}')">Delete</button>
                </div>
            `;
            userPostsGrid.appendChild(postCard);
        });
    } catch (error) {
        console.error('Error fetching user posts:', error);
    }
}

// Handle create post form submission
createPostForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;
    const imageFile = document.getElementById('post-image').files[0];

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (imageFile) {
        formData.append('image', imageFile);
    }

    try {
        const res = await fetch(`${API_URL}/api/posts`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${userInfo.token}`,
            },
            body: formData,
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message);
        }

        createPostForm.reset();
        fetchUserPosts(); // Refresh the posts list
    } catch (error) {
        alert(`Post creation failed: ${error.message}`);
    }
});


// Delete Post
async function deletePost(postId) {
    if (confirm('Are you sure you want to delete this post?')) {
        try {
            const res = await fetch(`${API_URL}/api/posts/${postId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${userInfo.token}`,
                },
            });
            if (!res.ok) throw new Error('Failed to delete post');
            fetchUserPosts(); // Refresh list
        } catch (error) {
            alert(error.message);
        }
    }
}

// Logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('userInfo');
    window.location.href = 'login.html';
});

// Initial fetch of user posts
document.addEventListener('DOMContentLoaded', fetchUserPosts);