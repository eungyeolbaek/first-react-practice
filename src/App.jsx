import { useState } from "react";


function App() {
  const [numbers, setNumbers] = useState([1, 2, 3]);

  const addNumber = () => {
    setNumbers([...numbers, numbers.length + 1]);
  };

  return (
    <div>
      <ul>
        {numbers.map((n) => 
          <li key={n}>{n}</li>
        )}
      </ul>
      <button onClick={addNumber}>추가</button>
    </div>
  );
}

export default App;
