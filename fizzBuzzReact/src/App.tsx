import './App.css'
import { FizzBuzzDisplay } from './components/FizzBuzzDisplay'

function App() {

  return (
    <>
      <section id="center">
        <div className="hero">
          <h1>Fizz Buzz Display used here</h1>
        </div>
        <div>
          <FizzBuzzDisplay num={15} />
        </div>
      </section>
    </>
  )
}

export default App
