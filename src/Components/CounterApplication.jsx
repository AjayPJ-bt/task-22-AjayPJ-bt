import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      
      <button className='decrease' onClick={() => setCount(count - 1)}>
        decrease
      </button>
      <button className='increase' onClick={() => setCount(count + 1)}>
        increase
      </button>
      <button className='reset' onClick={() => setCount(0)}>
        reset
      </button>
    </div>
  );
}

export default App;
