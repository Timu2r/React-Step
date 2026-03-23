import React, { useState } from 'react'
import Button from '../../UI/Button/Button';

const Clicker = () => {
    const [counter, setCounter] = useState(0);

    const increment = () => {
        setCounter(counter + 1);
    }
  return (
    <div>
        <p>{counter}</p>
        <Button border={true} onClick={increment}>click</Button>
    </div>
  )
}

export default Clicker