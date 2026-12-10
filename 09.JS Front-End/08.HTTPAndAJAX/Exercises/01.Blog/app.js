function attachEvents() {
    const url = {
        posts: 'http://localhost:3030/jsonstore/blog/posts',
        comments: 'http://localhost:3030/jsonstore/blog/comments'
    };

    const postsSelect = document.getElementById('posts');
    const btnLoadPosts = document.getElementById('btnLoadPosts');
    const btnViewPost = document.getElementById('btnViewPost');
    btnLoadPosts.addEventListener('click', loadPosts);
    btnViewPost.addEventListener('click', viewPost);

    async function loadPosts(e) {
        postsSelect.innerHTML = '';

        const response = await fetch(url.posts);
        const data = await response.json();
        const posts = Object.values(data);
        posts.forEach(post => {
            const option = document.createElement('option');
            option.value = post.id;
            option.textContent = post.title;
            postsSelect.appendChild(option);
        });
    }

    async function viewPost(e) {
        const postId = postsSelect.value;
        const request = await fetch(`${url.posts}`);
        const posts = await request.json();
        const post = Object.values(posts).find(p => p.id === postId);
        document.getElementById('post-title').textContent = post.title;
        document.getElementById('post-body').textContent = post.body;   

        const commentsRequest = await fetch(url.comments);
        const commentsData = await commentsRequest.json();
        debugger
        const comments = Object.values(commentsData).filter(c => c.postId === postId);
        const commentsUl = document.getElementById('post-comments');
        commentsUl.innerHTML = '';
        comments.forEach(comment => {
            const li = document.createElement('li');
            li.textContent = comment.text;
            commentsUl.appendChild(li);
        });
    }

}

attachEvents();