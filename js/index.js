const allPosts = document.querySelector('#posts')
const url = 'https://jsonplaceholder.typicode.com/posts?_limit=10'
const postForm = document.querySelector('#postForm')

function getAllPosts(url) {
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      data.forEach((element) => {
        allPosts.innerHTML += `
      <div class="card" style="width: 18rem;">
  <div class="card-body">
    <h5 class="card-title">${element.title}</h5>
    <p class="card-text">${element.body}</p>
  </div>
</div>
            
            `;
      });
    });
}

getAllPosts(url);


postForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.querySelector("#title").value;
  const body = document.querySelector("#body").value;

  const newpost = document.createElement("div");

  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: title,
      body: body,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      newpost.innerHTML = `
        <div class="card" style="width: 18rem;">
  <div class="card-body">
    <h5 class="card-title">${data.title}</h5>

    <p class="card-text">${data.body}</p>
   <button type="button" class="btn btn-warning">Edit Post</button>
    <button type="button" class="btn btn-danger">Delete Post</button>
  </div>
</div>
        `;
      allPosts.prepend(newpost);
    });
});
