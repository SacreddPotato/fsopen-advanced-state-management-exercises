import useStatisticsStore from '../stores/store'

const Statistics = () => {
  const good = useStatisticsStore(state => state.good)
  const neutral = useStatisticsStore(state => state.neutral)
  const bad = useStatisticsStore(state => state.bad)  
  
  const all = good + bad + neutral
  let average = all ? (good + bad * -1 ) / all : 0
  average = average > 0 ? average : 0
  const positive = all ? (good / all) * 100 : 0

  return (
    <div>
      <h2>statistics</h2>
      <table>
        <tbody>
          <tr><td>good</td><td>{good}</td></tr>
          <tr><td>neutral</td><td>{neutral}</td></tr>
          <tr><td>bad</td><td>{bad}</td></tr>
          <tr><td>all</td><td>{all}</td></tr>
          <tr><td>average</td><td>{average}</td></tr>
          <tr><td>positive</td><td>{positive} %</td></tr>
        </tbody>
      </table>
    </div>
  )
}

export default Statistics
