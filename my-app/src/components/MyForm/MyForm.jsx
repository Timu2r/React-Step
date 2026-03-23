import React, { useState } from 'react'
import Button from '../../UI/Button/Button'

const MyForm = ({setText}) => {
    const [inputText, setInputText] = useState('')

    const handleInput = (e) => {
        setInputText(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setText(inputText);
        setInputText('');
    }
  return (
    <form onSubmit={handleSubmit}>
        <p>Вы вводите: {inputText}</p>
        <input 
            type="text"
            value={inputText} 
            onChange={handleInput}
        />
        <Button type='submit'>Сохранить текст</Button>
    </form>
  )
}

export default MyForm