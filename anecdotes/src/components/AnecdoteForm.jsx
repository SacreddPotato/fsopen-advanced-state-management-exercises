import { useAnecdoteActions } from "../stores/store"

export default function AnecdoteForm() {
    const { addAnecdote } = useAnecdoteActions()

  const addNewAnecdote = (event) => {
    event.preventDefault();
    const anecdote = {
      id: (Math.random() * 1000).toFixed(0),
      content: event.target.anecdote.value,
      votes: 0,
    };
    addAnecdote(anecdote);
    event.target.reset();
  };

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={(event) => addNewAnecdote(event)}>
        <div>
          <input name="anecdote" />
        </div>
        <button>create</button>
      </form>
    </div>
  );
}
