import React from 'react'

const MainLayout = ({children}) => {
  return (
    <div>
        <header>header</header>
        <main className='main-container'>{children}</main>
        <footer> footer</footer>
    </div>
  )
}

export default MainLayout