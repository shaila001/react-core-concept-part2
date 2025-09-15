import Batsman from './Batsman';

import Counter from './counter';
import './App.css'

function App() {
  
function handleCLick(){
  alert('I am clicked.')
}

const handleCLick2 = () =>{
  alert('clicked 2');
}
  return (
    <>
      <h3>Vite + React</h3>
        <Batsman></Batsman>
      <Counter></Counter>
    
      {/* <button onclick="hand">Click me</button> */}
      <button onClick={handleCLick}>Click me</button>
      <button onClick={handleCLick2}>Click me 2</button>
    </>
  )
}

export default App
