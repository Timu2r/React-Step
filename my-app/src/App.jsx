import { useState } from 'react'
import './App.css'
import Clicker from './components/Clicker/Clicker'
import Test from './components/test'
import UserCard from './components/UserCard/UserCard'
import MyForm from './components/MyForm/MyForm'
import List from './components/List/List'
import MainLayout from './layouts/MainLayout'
import ExampleUseEffect from './components/HookExamples/ExampleUseEffect'
import ExampleUseMemo from './components/HookExamples/ExampleUseMemo'
import ExampleUseRef from './components/HookExamples/ExampleUseRef'
import ExampleUseCallback from './components/HookExamples/ExampleUseCallback'

function App() {
  const [globalText, setGlobalText] = useState('');

   const [listData, setListData] = useState([
        {id: 1, title: 'Первый элемент', text: 'Описание', price: 120},
        {id: 2, title: 'Второй элемент', text: 'Описание', price: 240},
        {id: 3, title: 'Третий элемент', text: 'Описание', price: 360},
        {id: 4, title: 'Четвертый элемент', text: 'Описание', price: 480},
        {id: 5, title: 'Пятый элемент', text: 'Описание', price: 600},
    ])

  return (
    <>
      <MainLayout className='main-container'>
        {/* <h1>{globalText}</h1>
        <Clicker/>
        <MyForm setText={setGlobalText}/> */}
        
        {/* <ExampleUseEffect/>
        <ExampleUseMemo/>
        <p>1</p>
        <p>1</p>
        <p>1</p>
        <p>1</p>
        <p>1</p>
        <p>1</p>
        <p>1</p>
        <ExampleUseRef />
        <ExampleUseCallback /> */}

        <List items={listData} />
      </MainLayout>
    </>
  )
}

export default App
