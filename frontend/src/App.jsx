import { useState } from 'react';
import Insert from '../Components/Insert.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Insert />
    </>
  )
}

export default App;
