import { createBrowserRouter } from 'react-router'
import Mainlayout from '../layout/Mainlayout'
import BooksPage from '../pages/BooksPage'
import HomePage from '../pages/HomePage'
import ErrorPage from '../pages/ErrorPage'


 export const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout/>,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/books",
        element: <BooksPage />,
      }
    ],
    errorElement : <ErrorPage/>
  },

])