const pool = require("../config/db")

const getAllPostsService = async () => {
    const result = await pool.query("SELECT * FROM posts")
    return result.rows
}

const getPostByIdService = async (id) => {
    const result = await pool.query(
        "SELECT * FROM posts WHERE id = $1",
        [id]
    )

    return result.rows[0]
}

const getPostsByAuthorService = async (author_id) => {
    const result = await pool.query(
        "SELECT * FROM posts WHERE author_id = $1",
        [author_id]
    )

    return result.rows
}

const createPostService = async (title, content, author_id) => {
    const result = await pool.query(
        `INSERT INTO posts (title, content, author_id)
        VALUES ($1, $2, $3)
        RETURNING *`,
        [title, content, author_id]
    )

    return result.rows[0]
}

const deletePostService = async (id) => {
    const result = await pool.query(
        "DELETE FROM posts WHERE id = $1 RETURNING *",
        [id]
    )

    return result.rows[0]
}

const updatePostService = async (id, title, content, author_id) => {
    const result = await pool.query(
        `UPDATE posts
        SET title = $1,
            content = $2,
            author_id = $3
        WHERE id = $4
        RETURNING *`,
        [title, content, author_id, id]
    )

    return result.rows[0]
}

module.exports = {
getAllPostsService,
getPostByIdService,
getPostsByAuthorService,
createPostService,
deletePostService,
updatePostService
}