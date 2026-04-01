import React, { useCallback, useMemo, useState } from 'react'
import Button from '../../UI/Button/Button'

const Child = React.memo(({ onClick }) => {
    console.log("Рендер Child");
    return <Button onClick={onClick}>Увеличить</Button>
})

const ExampleUseCallback = () => {

    const [count, setCount] = useState(0)
    const [other, setOther] = useState(false)

    const increment = useCallback(() => {
        setCount((prev) => prev + 1)
    }, [])

    const stupidIncrement = () => {
        setCount((prev) => prev + 1)
    }
    return (
        <div>
            <p>Результат: {count}</p>
            <Child onClick={increment} />
            <Button border={true} onClick={() => setOther(!other)}>Чет там</Button>
        </div>
    )
}

export default ExampleUseCallback