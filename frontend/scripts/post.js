const API_URL = 'http://localhost:5000';
const postContainer = document.getElementById('single-post-container');

async function fetchSinglePost() {
    // Get the post ID from the URL query parameter
    const params = new URLSearchParams(window.location.search);
    const postId = params.get('id');

    if (!postId) {
        postContainer.innerHTML = '<p>Post not found. No ID provided.</p>';
        return;
    }

    try {
        const response = await fetch(`${API_URL}/api/posts/${postId}`);
        if (!response.ok) {
            throw new Error('Post not found');
        }
        const post = await response.json();

        // Update the page title
        document.title = post.title;

        const imageHtml = post.image 
            ? `<img src="${API_URL}/${post.image}" alt="${post.title}" class="single-post-image">` 
            : '';

        // Display the full post content
        postContainer.innerHTML = `
            <h1>${post.title}</h1>
            <p class="post-author">by ${post.user.name} on ${new Date(post.createdAt).toLocaleDateString()}</p>
            ${imageHtml}
            <div class="post-full-content">
                ${post.content.replace(/\n/g, '<br>')}
            </div>
        `;

    } catch (error) {
        console.error('Error fetching post:', error);
        postContainer.innerHTML = `<p>${error.message}. <a href="index.html">Go back home.</a></p>`;
    }
}

document.addEventListener('DOMContentLoaded', fetchSinglePost);