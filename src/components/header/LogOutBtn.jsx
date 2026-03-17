import React from 'react'
import { useDispatch } from 'react-redux'
import authService, { AuthService } from '../../appWrite/authService'
import { logOut } from '../../store/authSlice'

function LogOutBtn() {
    const dispatch = useDispatch();
    const logOutHandler = () => {
        authService.logOut()
            .then(() => {
                dispatch(logOut());
            })
            .catch((error) => {
                console.log("error :: LogOutBtn :: logOutHandler ::", error);
            })
    }
    return (
        <button
            className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
            onClick={logOutHandler}

        >LogOutBtn</button>
    )
}

export default LogOutBtn