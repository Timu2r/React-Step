import './App.css'
import Test from './components/test'
import UserCard from './components/UserCard/UserCard'

function App() {

  return (
    <>
      <div className='main-container'>
        My first react expirience
        <Test>
          <b>Тимур</b>
          <UserCard name={"Махамбет"} />
          <Test>тест внутри</Test>
        </Test>

        <hr />

        <UserCard name={"Игорь"} age={25} />
        <UserCard name={"Индира"} age={19} />

      </div>
    </>
  )
}

export default App
