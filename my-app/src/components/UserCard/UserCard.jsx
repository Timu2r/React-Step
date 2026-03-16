import React from 'react'
import s from './UserCard.module.scss'

const UserCard = ({name = "Пользователь", age = "неизвестен"}) => {
  return (
    <div className={s.container}>
        <h2>{name}</h2>
        <p>Возраст: {age}</p>
    </div>
  )
}

export default UserCard