import { CalculateVal } from "./components/CalculateVal"
import { Counter } from "./components/Counter"
import { Game } from "./components/Game"
import { Modal } from "./components/Modal"
import { UserList } from "./components/UserList"

function App() {
  
  return (
    <>
      <Counter />
      <Modal />
      <Game />
      <UserList />
      <CalculateVal />
    </>
  )
}

export default App
