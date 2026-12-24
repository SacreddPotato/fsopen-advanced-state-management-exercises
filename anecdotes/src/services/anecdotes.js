const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
    const response = await fetch(baseUrl)

    if (!response.ok) {
        throw new Error('Failed to fetch anecdotes')
    }

    return await response.json()
}

const create = async (anecdote) => {
    const options = {
        method: 'post',
        headers: { 'Content-Type': 'application/json '},
        body: JSON.stringify(anecdote)
    }

    const response = await fetch(baseUrl, options)

    if (!response.ok) {
        throw new Error('Failed to create anecdote')
    }

    return await response.json()
}

const vote = async (id, anecdote) => {
    const options = {
        method: 'PUT',
        headers: { 'Application-Type': 'application/json' },
        body: JSON.stringify(anecdote)
    }

    const response = await fetch(`${baseUrl}/${id}`, options)

    if (!response.ok) {
        throw new Error('Failed to update note')
    }

    return response.json()
}

const deleteAnecdote = async (id) => {
    const response = await fetch(`${baseUrl}/${id}`, { method: 'DELETE' })

    if (!response.ok) {
        throw new Error('Could not delete anecdote')
    }

    return await response.json()
}

export default { getAll, create, vote, deleteAnecdote }