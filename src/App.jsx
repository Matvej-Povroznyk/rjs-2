import './App.css'
import Greeting from './components/Greeting'
import Message from './components/Message'
import Button from './components/Button'

function buttonClickMessage(message) {
  if (!message || message.length === 0) message = "No message."
  console.log(message)
}

const App = function() {
  return (
    <>
      <Greeting name="Ivan" />
      <Message text="something message text"></Message>
      <Button onButtonClick={buttonClickMessage}></Button>
    </>
  )
}

export default App
