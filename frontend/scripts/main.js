const API_URL = 'http://localhost:5000';
const postsGrid = document.getElementById('posts-grid');

// --- Navbar Elements ---
const loginLink = document.getElementById('login-link');
const dashboardLink = document.getElementById('dashboard-link');
const logoutBtnContainer = document.getElementById('logout-btn-container');
const logoutBtn = document.getElementById('logout-btn');

function updateNavbar() {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    if (userInfo) {
        // User is logged in
        loginLink.style.display = 'none';
        dashboardLink.style.display = 'block';
        logoutBtnContainer.style.display = 'block';
    } else {
        // User is logged out
        loginLink.style.display = 'block';
        dashboardLink.style.display = 'none';
        logoutBtnContainer.style.display = 'none';
    }
}

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('userInfo');
    // Redirect to login page and update navbar
    window.location.href = 'login.html';
    updateNavbar();
});

async function fetchAllPosts() {
    try {
        const response = await fetch(`${API_URL}/api/posts`);
        const posts = await response.json();

        postsGrid.innerHTML = ''; // Clear loader or old posts
        posts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            
            const imageHtml = post.image 
                ? `<img src="${API_URL}/${post.image}" alt="${post.title}">` 
                : '';
            
            postCard.innerHTML = `
                <a href="post.html?id=${post._id}" class="post-link">
                    ${imageHtml}
                    <div class="post-card-content">
                        <h3>${post.title}</h3>
                        <p class="post-author">by ${post.user.name}</p>
                        <p>${post.content.substring(0, 100)}...</p>
                        <span class="read-more">Read More</span>
                    </div>
                </a>
            `;
            postsGrid.appendChild(postCard);
        });
    } catch (error) {
        console.error('Error fetching posts:', error);
        postsGrid.innerHTML = '<p>Failed to load posts.</p>';
    }
}

// Run functions when the page loads
document.addEventListener('DOMContentLoaded', () => {
    updateNavbar();
    fetchAllPosts();
});