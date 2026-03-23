import React from 'react'

const List = ({ items }) => {
    return (
        // <ul>
        //     {items.length == 0 && // если условие слева true рисует элемент после &&
        //         <p>Элементов нет</p>
        //     }
        //     {items.map((item)=>(
        //         <li key={item.id}>
        //             <h3>{item.title}</h3>
        //             <p>{item.text}</p>
        //         </li>
        //     ))}
        // </ul>
        <ul>
            {items.length == 0 ?
                <p>Элементов нет</p> :
                items.map((item) => (
                    <li key={item.id}>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </li>
                ))
            }
        </ul>
    )
}

export default List