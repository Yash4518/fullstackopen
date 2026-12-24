const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

test('dummy returns one', () => {
  const blogs = []

  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})

describe('total likes', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    }
  ]

  const listWithMultipleBlogs = [
    {
      title: 'Blog 1',
      author: 'Author 1',
      url: 'https://example.com/1',
      likes: 5
    },
    {
      title: 'Blog 2',
      author: 'Author 2',
      url: 'https://example.com/2',
      likes: 10
    },
    {
      title: 'Blog 3',
      author: 'Author 3',
      url: 'https://example.com/3',
      likes: 15
    }
  ]

  test('of empty list is zero', () => {
    const result = listHelper.totalLikes([])
    assert.strictEqual(result, 0)
  })

  test('when list has only one blog, equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })

  test('of a bigger list is calculated right', () => {
    const result = listHelper.totalLikes(listWithMultipleBlogs)
    assert.strictEqual(result, 30)
  })
})

describe('favorite blog', () => {
  const listWithBlogs = [
    {
      title: 'Blog A',
      author: 'Author A',
      url: 'https://example.com/a',
      likes: 8
    },
    {
      title: 'Blog B',
      author: 'Author B',
      url: 'https://example.com/b',
      likes: 25
    },
    {
      title: 'Blog C',
      author: 'Author C',
      url: 'https://example.com/c',
      likes: 12
    }
  ]

  test('returns the blog with the most likes', () => {
    const result = listHelper.favoriteBlog(listWithBlogs)

    assert.deepStrictEqual(result, listWithBlogs[1])
  })
})

describe('most blogs', () => {
  const listWithBlogs = [
    {
      title: 'Blog A',
      author: 'Robert C. Martin',
      url: 'https://example.com/a',
      likes: 8
    },
    {
      title: 'Blog B',
      author: 'Robert C. Martin',
      url: 'https://example.com/b',
      likes: 12
    },
    {
      title: 'Blog C',
      author: 'Martin Fowler',
      url: 'https://example.com/c',
      likes: 5
    }
  ]

  test('returns the author with the most blogs', () => {
    const result = listHelper.mostBlogs(listWithBlogs)

    assert.deepStrictEqual(result, {
      author: 'Robert C. Martin',
      blogs: 2
    })
  })
})


describe('most likes', () => {
  const listWithBlogs = [
    {
      title: 'Blog A',
      author: 'Alice',
      url: 'https://example.com/a',
      likes: 5
    },
    {
      title: 'Blog B',
      author: 'Bob',
      url: 'https://example.com/b',
      likes: 10
    },
    {
      title: 'Blog C',
      author: 'Alice',
      url: 'https://example.com/c',
      likes: 8
    },
    {
      title: 'Blog D',
      author: 'Bob',
      url: 'https://example.com/d',
      likes: 3
    },
    {
      title: 'Blog E',
      author: 'Charlie',
      url: 'https://example.com/e',
      likes: 7
    }
  ]

  test('returns the author with the most likes', () => {
    const result = listHelper.mostLikes(listWithBlogs)

    assert.deepStrictEqual(result, {
      author: 'Alice',
      likes: 13
    })
  })
})