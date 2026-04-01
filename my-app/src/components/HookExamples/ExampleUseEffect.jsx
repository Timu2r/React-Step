import React, { useEffect, useState } from 'react'
import Button from '../../UI/Button/Button';

const ExampleUseEffect = () => {
    const [count, setCount] = useState(0)

    useEffect(() => {
        console.log("Компонент зарендерился");
    }, []) // если массив зависимостей пустой срабатывает при рендере и все
  
    useEffect(() => {
        console.log("Счетчик изменился");
    }, [count]) // аналог watch из vue 

    return (
    <div>
        <p>Счетчик: {count}</p>
        <Button onClick={() => setCount(count + 1)}>Клик</Button>
    </div>
  )
}

export default ExampleUseEffect