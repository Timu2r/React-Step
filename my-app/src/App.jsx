import { useState } from 'react'
import './App.css'
import Clicker from './components/Clicker/Clicker'
import Test from './components/test'
import UserCard from './components/UserCard/UserCard'
import MyForm from './components/MyForm/MyForm'
import List from './components/List/List'
import MainLayout from './layouts/MainLayout'

function App() {
  const [globalText, setGlobalText] = useState('');

   const [listData, setListData] = useState([
        {id: 1, title: 'Первый элемент', text: 'Описание'},
        {id: 2, title: 'Второй элемент', text: 'Описание'},
        {id: 3, title: 'Третий элемент', text: 'Описание'},
    ])

  return (
    <>
      <MainLayout className='main-container'>
        <h1>{globalText}</h1>
        <Clicker/>
        <MyForm setText={setGlobalText}/>
        <List items={listData} />
      </MainLayout>
    </>
  )
}

export default App
