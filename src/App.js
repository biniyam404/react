import { useState } from 'react';
import './App.css';

// function App() {
//   const [count,setcount] = useState(0)
//   function handlecount (){
//     setcount(count+1)
//   }

//   return (
//   <div>
//     <h1>useState Hook</h1>
//     <div>{count}</div>   
//     <button onClick={handlecount}>Increase</button>
//   </div>
//   )
// }


//--------------------Handling the input ------------
const style = {
  display: 'flex',
  flexDirection: 'column', 
  width:500,
  gap: '1rem',          
  padding: '1rem',
  borderRadius: '0.5rem',
  textAlign: 'center'
};

const traditionalFoods = {
  Ethiopia: 'Doro Wot',
  Japan: 'Sushi',
  Italy: 'Lasagna',
  Mexico: 'Mole Poblano',
  India: 'Biryani',
  Thailand: 'Pad Thai',
  France: 'Coq au Vin',
  Nigeria: 'Jollof Rice',
  SouthKorea: 'Kimchi',
};

function App ({data}){
  const [search,setSearch] = useState('')
  const [result,setResult] = useState()
  function handleSearch (){
    const normalizedSearch = search.trim().toLowerCase();
    const match = Object.entries(traditionalFoods).find(
      ([country]) => country.toLowerCase() === normalizedSearch
    )
    setResult(match || 'food not fond')
  }
  return (
    <div style={style}>
      <h2>useState Hook</h2>
      <h3>search for a traditional food using country name </h3>
      <input 
      type='text'
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>search</button>
      <div>{result && <h4>Result: {result}</h4>}</div>
    </div>
  )
}
export default App;
