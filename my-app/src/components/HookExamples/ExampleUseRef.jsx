import React, { useEffect, useRef, useState } from 'react'
import Button from '../../UI/Button/Button';

const ExampleUseRef = () => {
//   const countRef = useRef(0);

//     const increment = () => {
//         countRef.current++
//         console.log(countRef.current);
//     }
//   return (
//     <div>
//         <p>{countRef.current}</p>
//         <Button border={true} onClick={increment}>click + ref</Button>
//     </div>
//   )

const inputRef = useRef(null)

useEffect( () => {
    inputRef.current.focus()
}, [])

return (
    <>
        <input ref={inputRef} type="text" placeholder='автофокусь'/>
    </>
)

}

export default ExampleUseRef