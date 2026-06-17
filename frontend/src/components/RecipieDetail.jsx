import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export const RecipieDetail = () => {
    const { id } = useParams()
    const [recipe, setRecipe] = useState([])
    const [savedRecipies, setSavedRecipies] = useState([])
    const userId = window.localStorage.getItem('id')

    useEffect(() => {
        const getRecipie = () => {
            axios.get(`http://localhost:5000/recipie/recipie-by-id/${id}`)
            .then(result => {
                setRecipe(result.data)
            }).catch(err => console.log(err))
        }

        const fetchSavedRecipies = () => {
            axios.get(`http://localhost:5000/recipie/saved-recipies/${userId}`)
            .then(result => {
                setSavedRecipies(result.data)
            }).catch(err => console.log(err))
        }
        if (!userId) return
        getRecipie();
        fetchSavedRecipies();

    }, [])

    const saveRecipies = (recipieId) => {
        axios.put('http://localhost:5000/recipie', {userId, recipieId})
        .then(result => {
            setSavedRecipies(result.data.savedRecipies)
        }).catch(err => console.log(err))
    }

    const isRecipeSave = (id) => {
       return savedRecipies.includes(id)
    }

    return (
        <div className='d-flex justify-content-center contailner mt-3'>
            <div className='p-2'>
                <img src={recipe.imageUrl} style={{
                    width: "500px",
                    height: "500px",
                    objectFit: "cover"
                }} />
            </div>
            <div className='p-2'>
                <h2>{recipe.name}</h2>
                <button 
                     className='btn btn-warning' 
                     onClick={() => saveRecipies(recipe._id)}
                     disabled={isRecipeSave(recipe._id)}
                >
                    {isRecipeSave(recipe._id) ? 'Saved' : 'Save'} 
                </button>
                <h3>Description</h3>
                <p>{recipe.description}</p>
                <h3>Ingredients</h3>
                <p>{recipe.ingredients}</p>
            </div>
        </div>
    )
}
