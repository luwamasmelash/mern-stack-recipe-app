import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export const CreateRecipie = () => {
    const navivate = useNavigate()
    const [recipie, setRecipie] = useState({
        name: '',
        description: '',
        ingredients: '',
        imageUrl: '',
        userId: window.localStorage.getItem('id')
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setRecipie({...recipie, [name]: e.target.value})
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        axios.post('http://localhost:5000/recipie/create-recipie', recipie)
        .then(res => {
            console.log(res.data)
            alert('recipie created')
            navivate('/')
        }).catch(err => { 
            console.log(err)
        })
    }

  return (
    <div className='d-flex justify-content-center align-items-center vh-100'>
        <div className='p-3 border border-1 w-25'>
            <h3>Create Recipie</h3>
            <form onSubmit={handleSubmit}>
                <div className='mt-3'>
                    <label htmlFor="name">Name</label>
                    <input 
                        type="text" 
                        placeholder='Enter username'
                        className='form-control'
                        onChange={handleChange}
                        name='name'
                    />
                </div>
                <div className='mt-3'>
                    <label htmlFor="desc">Description</label>
                    <input 
                        type="text" 
                        placeholder='Enter username'
                        className='form-control'
                        onChange={handleChange}
                        name='description'
                    />
                </div>
                <div className='mt-3'>
                    <label htmlFor="ingr">Ingredients</label>
                    <input 
                        type="text" 
                        placeholder='Enter ingredients'
                        className='form-control'
                        onChange={handleChange}
                        name='ingredients'
                    />
                </div>
                <div className='mt-3'>
                    <label htmlFor="ingr">Image URL</label>
                    <input 
                        type="text" 
                        placeholder='Enter URL'
                        className='form-control'
                        onChange={handleChange}
                        name='imageUrl'
                    />
                </div>
                <button className='mt-1 btn btn-success w-100 mt-2 mb-3'>Submit</button>
            </form>
        </div>
    </div>
  )
}
