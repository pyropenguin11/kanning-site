import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './components/pages/Home';
import Resume from './components/pages/Resume';
import Contact from './components/pages/Contact';

function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Home/>,
    },
    {
      path: '/resume',
      element: <Resume/>,
    },
    {
      path: '/contact',
      element: <Contact/>,
    },
  ]);

  return (
    <RouterProvider router={router} />
  );
}

export default App;
