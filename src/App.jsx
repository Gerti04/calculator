import React, {useState} from 'react';
import './App.css'

const App = () => {
const [input, setInput] = useState('')
const [result,setResult] = useState(null)

const handleInput = (value) =>{
  setInput(input + value)
};

const handleResult = () => {
try {
  setResult(eval(input));
} catch (error){
  setResult("Gabim ne llogaritje")
}





}

const handleClear = () => {
  setInput('')
  setResult(null)
};



  return (
    <div className="calculator">
<div className='screen'>{input || '0'}</div>

<div className='buttons'>
<button onClick={() => handleInput(7)}>7</button>
<button onClick={() => handleInput(8)}>8</button>
<button onClick={() => handleInput(0)}>9</button>
<button onClick={() => handleInput("/")}>/</button>

<button onClick={() => handleInput(4)}>4</button>
<button onClick={() => handleInput(5)}>5</button>
<button onClick={() => handleInput(6)}>6</button>
<button onClick={() => handleInput("*")}>*</button>

<button onClick={() => handleInput(1)}>1</button>
<button onClick={() => handleInput(2)}>2</button>
<button onClick={() => handleInput(3)}>3</button>
<button onClick={() => handleInput("-")}>-</button>

<button onClick={() => handleInput(0)}>0</button>
<button onClick={() => handleInput('.')}>.</button>
<button onClick={() => handleInput('+')}>+</button>

<button onClick={handleResult} className='equals'></button>

<button onClick={handleClear} className='clear'></button>
</div>
{result !== null && <div className='result'>Resultati: {result}</div>}







    </div>
  )
}

export default App