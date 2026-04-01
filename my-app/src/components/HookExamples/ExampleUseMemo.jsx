import React, { useMemo, useState } from 'react'
import Button from '../../UI/Button/Button'

const ExampleUseMemo = () => {
    const [count, setCount] = useState(0)
    const [other, setOther] = useState(false)

    const expensiveValue = useMemo(() => {
        console.log("Тяжелое вычисление...");
        let result = 0
        for (let index = 0; index < 100000; index++) {
            result += index
        }
        return result + count // запомниает результат вычисления функции ДО момоента когда изменится то что передано в массив зависимости
    }, [count]) // это нужно для оптимизации чтоб не считать повторно
  return (
    <div>
        <p>Результат: {expensiveValue}</p>
        <Button onClick={() => setCount(count + 1)}>Клик</Button>
        <Button border={true} onClick={() => setOther(!other)}>Чет там</Button>
    </div>
  )
}

export default ExampleUseMemo