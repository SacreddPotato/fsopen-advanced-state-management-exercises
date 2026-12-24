import { useAnecdotes, useAnecdoteActions } from "../stores/store"
import { useEffect } from 'react'

export default function AnecdoteList() {
  const anecdotes = useAnecdotes()
  const { vote, initialize, deleteAnecdote } = useAnecdoteActions()

  useEffect(() => {
    initialize()
  }, [initialize])

  return (
    <div>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
            {anecdote.votes < 1 && 
              <button onClick={() => deleteAnecdote(anecdote.id)}>delete</button>
            }
          </div>
        </div>
      ))}
    </div>
  )
}
