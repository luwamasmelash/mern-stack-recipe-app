import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export const Navbar = () => {
    const navigate = useNavigate()

    const handleLogout = () => {
    console.log("Logout clicked");
    window.localStorage.clear();

    axios.get('http://localhost:5000/auth/logout')
        .then(result => {
            console.log(result);
            navigate('/login')

        })
        .catch(err => console.log(err));
}
    
    return (

        <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
            <div className='container'>
                <div className='collapse navbar-collapse' id='navbarTogglerDemo01'>
                    <Link to='/' className='navbar-brand'>
                        Food Recipie
                    </Link>
                    <ul className='navbar-nav ms-2 me-auto mb-2 mb-lg-0'>
                        <li className='nav-item'>
                            <Link to='/create-recipie' className='nav-link text-white' aria-current='page'>
                                Create
                            </Link>
                        </li>
                        <li className='nav-item'>
                            <Link to='/saved-recipies' className='nav-link text-white'>
                                Saved Recipe
                            </Link>
                        </li>
                    </ul>
                    {window.localStorage.length ? (
                        <button className='btn btn-outline-light' type='submit' onClick={handleLogout}>
                            Logout
                        </button>
                    ) : (
                        <button className='btn btn-outline-light' type='submit'>
                            <Link to='/register' className='text-decoration-none'>
                                Login/Register
                            </Link>
                        </button>
                    )}

                </div>
            </div>
        </nav>
    )
}
