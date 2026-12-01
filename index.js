const posts = [
  {
    name: "Vincent van Gogh",
    username: "vincey1853",
    location: "Zundert, Netherlands",
    avatar: "images/avatar-vangogh.jpg",
    post: "images/post-vangogh.jpg",
    comment: "just took a few mushrooms lol",
    likes: 21,
  },
  {
    name: "Gustave Courbet",
    username: "gus1819",
    location: "Ornans, France",
    avatar: "images/avatar-courbet.jpg",
    post: "images/post-courbet.jpg",
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: "Joseph Ducreux",
    username: "jd1735",
    location: "Paris, France",
    avatar: "images/avatar-ducreux.jpg",
    post: "images/post-ducreux.jpg",
    comment:
      "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
    likes: 152,
  },
];

// Display posts from posts array
function generatePosts() {
  const mainEl = document.getElementById("main");
  for (let i = 0; i < posts.length; i++) {
    mainEl.innerHTML += `
    <div class="container">
        <div class="post-header">
            <img src="${posts[i].avatar}" alt="${posts[i].name} avatar" class="avatar-img" >
            <div class="user-info">
                <h2 class="bold">${posts[i].name}</h2>
                <p>${posts[i].location}</p> 
            </div>
        </div>
        <img class="post-img" src="${posts[i].post}" alt="An image posted by ${posts[i].username}" > 
        <div class="buttons">
            <button class="btn heart-btn" id="heart-btn-${i}"></button>   
            <button class="btn comment-btn"></button> 
            <button class="btn dm-btn"></button>
        </div>
        <div class="likes-comment">
            <p class="bold"><span id="like-count-${i}">${posts[i].likes}</span> likes</p>
            <p><span class="bold" id="username">${posts[i].username}</span> ${posts[i].comment}</p>
        </div>
    </div>
    `;
  }
}

generatePosts();

let change = 0;
function changeLikes(e) {
  // Get item id in posts array
  const buttonID = e.target.id;
  const id = buttonID.slice(-1);

  toggleLikes(id, buttonID);
  showChangedLikes(id);
}

const likeButtons = document.querySelectorAll(".heart-btn");
// loop over all like buttons
for (let likeButton of likeButtons) {
  likeButton.addEventListener("click", changeLikes);
}

function toggleLikes(id, buttonID) {
  const button = document.getElementById(buttonID);
  if (change) {
    posts[id].likes--;
    change = 0;
    button.style = "background-color: white";
  } else {
    posts[id].likes++;
    change = 1;
    button.style = "background-color: pink";
  }
}

function showChangedLikes(id) {
  // display toggled likes
  const likeCount = document.getElementById(`like-count-${id}`);
  likeCount.textContent = posts[id].likes;
}
