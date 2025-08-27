import { useState } from 'react';
import './App.css';
function App() {
  const [count,setcount] = useState(0)
  function handlecount (){
    setcount(count+1)
  }
  return (
  <div>
    <h1>useState Hook</h1>
    <div>{count}</div>   
    <button onClick={handlecount}>Increase</button>
  </div>
  )
}

export default App;
