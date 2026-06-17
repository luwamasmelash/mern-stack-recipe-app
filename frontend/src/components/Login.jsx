import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate }  from 'react-router-dom'

export const Login = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()
    
    
    axios.defaults.withCredentials = true;

    const handleSubmit = (e) => {
        e.preventDefault()
        axios.post('http://localhost:5000/auth/login', { username, password })
            .then(res => {
                window.localStorage.setItem('id', res.data.id)
                console.log(res)
                navigate('/')
            }).catch(err => console.log(err))
    }

    return (
        <div className='d-flex justify-content-center align-items-center vh-100'>
            <div className='p-3 border border-1 w-25 '>
                <h3>Login</h3>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            placeholder='Enter Username' className='form-control'
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            placeholder='Enter Password' className='form-control'
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button className='mt-1 btn btn-success w-100'>Submit</button>
                    <Link to={'/register'}><button className='btn btn-default w-100 mt-2 border'>Signup</button></Link>
                </form>
            </div>
        </div>
    )
}
