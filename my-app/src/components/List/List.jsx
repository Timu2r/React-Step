import React, { useMemo, useState } from 'react'
import Button from '../../UI/Button/Button'

const List = ({ items }) => {
    const [query, setQuery] = useState("")

    const [sortOrder, setSortOrder] = useState("asc")

    const [minPrice, setMinPrice] = useState("")

    const visible = useMemo(() => {
        const filtered = items
            .filter(i => i.title.toLowerCase().includes(query.toLowerCase()))
            .filter(i => {
                if (!minPrice) return true
                return i.price >= Number(minPrice)
            })

        return [...filtered].sort((a, b) =>
            sortOrder === "asc" ? a.price - b.price : b.price - a.price
        )
    }, [minPrice, sortOrder, query])

    return (
        <div>
            <h2>Список товаров</h2>

            <input
                placeholder='Название товара...'
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <input
                placeholder='Мин цена товара'
                type="text"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
            />
            <Button onClick={() => setSortOrder(s => (s === "asc" ? "desc" : "asc"))}>
                Сортировать по цене {sortOrder}
            </Button>

            <hr />
            <ul>
                {visible.length == 0 ?
                    <p>Элементов нет</p> :
                    visible.map((item) => (
                        <li key={item.id}>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                            <p>{item.price}</p>
                            <hr />
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}

export default List