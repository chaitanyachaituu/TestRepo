import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Header from './Header'
import Footer from './Fotter'
import Food from './Food'
import Image from './Image'
import Button from './ButtonExternal'
import ButtonExternal from './ButtonExternal'
import ButtonModule from './ButtonModule/ButtonModule'
import ButtoninLine from './ButtonInlinecss'
import Studentprops from './Studentprops'
import UsergreetingConditioning from './UsergreetingConditioning'
import List from './List'
import ClickEvent from './ClickEvent'
import UseStateHook from './UseStateHook'
import Counter from './Counter'
import OnChange from './onChange'
import UpdateArray from './UpdateArray'
function App() {
 const fruits=[
  {id:1 , name:"apple", calories:56},
  {id:2 , name:"banana", calories:57},
  {id:3 , name:"orange", calories:58},
  {id:4 , name:"pineapple", calories:59},
  {id:5 , name:"coconut", calories:60},
 ]

 const vegitables=[
  {id:1 , name:"potatoes", calories:56},
  {id:2 , name:"carrot", calories:57},
  {id:3 , name:"celery", calories:58},
  {id:4 , name:"corn", calories:59},
  {id:5 , name:"brooclie", calories:60},
 ]

  return (
    <>
     {/* <Header/>
     <Food/>
     <Footer/>
     <ButtonExternal/>
     <ButtonModule/>
     <Image/>
<ButtoninLine/>
     <Studentprops name="chaitanya" age={25} isstudent={true} />
     <UsergreetingConditioning isLoggedIn={false}  name="chaitanya"/>
     <List items={fruits} category="Fruits"/>
     <List items={vegitables} category="vegitables"/>
     <ClickEvent/>
      <UseStateHook/>
       <Counter/>
        <OnChange/>
     */}
     <UpdateArray/>
   
     
    </>
  )
}

export default App
