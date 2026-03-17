import { useEffect, useState } from 'react'
import { Provider, useDispatch } from 'react-redux'
import authService from './appWrite/authService';
import { login, logOut } from './store/authSlice'
import {Header, Footer} from './components'
import { Outlet } from 'react-router-dom';


function App() {

  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((user) => {
        if (user) {
          dispatch(login({ userData: user }));
        }
        else {
          dispatch(logOut());
        }
      })
      .finally(() => setLoading(false));
  }, [])

  if(loading){
    return(
      <div className='min-h-screen flex flex-wrap bg-pink-300'>
        Loading
      </div>
    )
  }
  else{
    return(
      <div className='min-h-screen flex flex-wrap bg-gray-300'>
        <div className='w-full-block'>
          <Header />
          <main>
             <Outlet />
          </main>
          <Footer />
        </div>
      </div>
    )
  }
}

export default App
