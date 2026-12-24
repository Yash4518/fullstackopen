const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => {
    return sum + blog.likes
  }, 0)
}

const favoriteBlog = (blogs) => {
  return blogs.reduce((favorite, blog) => {
    return blog.likes > favorite.likes ? blog : favorite
  })
}

const mostBlogs = (blogs) => {
  const authorCounts = {}

  blogs.forEach(blog => {
    const author = blog.author

    authorCounts[author] = (authorCounts[author] || 0) + 1
  })

  const [author, blogsCount] = Object.entries(authorCounts).reduce(
  (max, current) => {
    return current[1] > max[1] ? current : max
  })

  return {
    author,
    blogs: blogsCount
  }
}

const mostLikes = (blogs) => {
  const authorLikes = {}

  blogs.forEach(blog => {
    const author = blog.author

    authorLikes[author] = (authorLikes[author] || 0) + blog.likes
  })

  const [author, likesCount] = Object.entries(authorLikes).reduce(
  (max, current) => {
    return current[1] > max[1] ? current : max
  })

  return {
    author,
    likes: likesCount
  }

}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}