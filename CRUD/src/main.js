// GET all posts
const getAllPosts = function (res) {
  fetch('http://localhost:3000/posts')
    .then(response => response.json()).then(console.log)
}
getAllPosts()

// POST (CREATE)

const createNewPost = function (newPost) {
  const options = {
    method: 'POST',
    body: JSON.stringify(newPost),
  }
  return fetch('http://localhost:3000/posts', options)
    .then(response => response.json()).then(console.log)
}
createNewPost({
  title: 'another title',
  views: 200
})

// DELETE 

const deletePost = function (id) {
  const options = {
    method: 'DELETE',
  }
  return fetch(`http://localhost:3000/posts/${id}`, options)
    .then(response => response.json()).then(console.log)
}
deletePost('29c0')

function changeTitle(post, newTitle) {
  return fetch(`http://localhost:3000/posts/${post.id}`, {
    method: 'PUT',
    body: JSON.stringify(newTitle),
  })
    .then(response => response.json()).then(console.log)
}
changeTitle({ id: '72ee' }, { title: 'updated title' })


//============================================================

function getAllComments() {
  fetch('http://localhost:3000/comments')
    .then(response => response.json()).then(console.log)
}
getAllComments()



function createNewComment(newComment) {
  const options = {
    method: 'POST',
    body: JSON.stringify(newComment),
  }
  return fetch('http://localhost:3000/comments', options)
    .then(response => response.json()).then(console.log)
}
createNewComment({
  postId: '29c0',
  body: 'new comment'
})



function deleteComment(id) {
  const options = {
    method: 'DELETE',
  }
  return fetch(`http://localhost:3000/comments/${id}`, options)
    .then(response => response.json()).then(console.log)
}
deleteComment('1')



function changeCommentBody(comment, newBody) {
  return fetch(`http://localhost:3000/comments/${comment.id}`, {
    method: 'PUT',
    body: JSON.stringify(newBody),
  })
    .then(response => response.json()).then(console.log)
}
changeCommentBody({ id: '2' }, { body: 'updated comment' })
