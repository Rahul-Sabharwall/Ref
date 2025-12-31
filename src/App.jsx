import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Details from './Components/Details';
import Chatroom from './Components/Chatroom';
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element:(
        <>
        <Details/>
        </>
      )
    },
    {
      path: "/chatroom",
      element:(
        <>
          <Chatroom/>
        </>
      )
    }
  ]);
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
