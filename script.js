// ================= LIKE SYSTEM =================

let likes = {
    1: 0,
    2: 0
};

function likePost(postId) {

    likes[postId]++;

    const likeCount =
        document.getElementById("like-count-" + postId);

    likeCount.innerText =
        "👍 " + likes[postId] + " Likes";
}


// ================= COMMENT SYSTEM =================

function addComment(postId) {

    const input =
        document.getElementById("comment-" + postId);

    const commentText =
        input.value.trim();

    if (commentText === "") {

        alert("Please write a comment.");

        return;
    }

    const comments =
        document.getElementById("comments-" + postId);

    const comment =
        document.createElement("div");

    comment.className = "comment";

    comment.innerText =
        "Mehedi: " + commentText;

    comments.appendChild(comment);

    input.value = "";
}


// ================= COMMENT FOCUS =================

function focusComment(postId) {

    const input =
        document.getElementById("comment-" + postId);

    input.focus();
}


// ================= CREATE POST =================

function createPost() {

    const input =
        document.getElementById("postText");

    const text =
        input.value.trim();

    if (text === "") {

        alert("Please write something first.");

        return;
    }

    const posts =
        document.getElementById("posts");

    const newPost =
        document.createElement("article");

    newPost.className = "post";

    newPost.innerHTML = `

        <div class="post-header">

            <div class="profile-picture small">
                M
            </div>

            <div>

                <h3>Mehedi Hasan</h3>

                <p>Just now</p>

            </div>

        </div>

        <div class="post-content">

            <p>${text}</p>

        </div>

        <div class="post-stats">

            <span>
                👍 0 Likes
            </span>

            <span>
                💬 0 Comments
            </span>

        </div>

        <div class="post-actions">

            <button>
                👍 Like
            </button>

            <button>
                💬 Comment
            </button>

            <button onclick="sharePost()">
                ↗ Share
            </button>

        </div>

    `;

    posts.prepend(newPost);

    input.value = "";
}


// ================= DARK MODE =================

function toggleDarkMode() {

    document.body.classList.toggle("dark");

}


// ================= NOTIFICATION =================

function showNotification() {

    alert("You have no new notifications.");

}


// ================= SHARE =================

function sharePost() {

    alert("Post sharing feature coming soon!");

}


// ================= ADD FRIEND =================

function addFriend(button) {

    button.innerText = "Added";

    button.disabled = true;
}


// ================= SEARCH =================

function searchPosts() {

    const search =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const posts =
        document.querySelectorAll(".post");

    posts.forEach(function(post) {

        const text =
            post.innerText.toLowerCase();

        if (text.includes(search)) {

            post.style.display = "block";

        } else {

            post.style.display = "none";

        }

    });
}


// ================= SCROLL =================

function scrollToSection(id) {

    document
        .getElementById(id)
        .scrollIntoView({
            behavior: "smooth"
        });
}
