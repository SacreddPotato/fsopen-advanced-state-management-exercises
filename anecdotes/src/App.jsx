import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'
import Filter from './components/Filter'
import Notification from './components/Notification'

import { useNotification } from './stores/store'

const App = () => {
  const notification = useNotification()

  return <>
    <h2>Anecdotes</h2>
    {notification && <Notification text={notification} />}
    <Filter />
    <AnecdoteList />
    <AnecdoteForm />
  </>
}

export default App
