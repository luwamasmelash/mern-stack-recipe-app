import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export const Home = () => {
    const [recipes, setRecipes] = useState([])

    useEffect(() => {
        axios.get('http://localhost:5000/recipie/recipies')
            .then(res => {
                setRecipes(res.data)
            }).catch(err => console.log(err))
    }, [])

    return (
        <div className="container py-4">

            <h2 className="text-center mb-4 fw-bold">
                Recipes 🍽️
            </h2>

            <div className="row">

                {recipes.map(recipe => (
                    <div key={recipe._id} className="col-md-4 mb-4 shadow">

                        <div className="card h-100 shadow-sm border-0">

                            <img
                                src={recipe.imageUrl}
                                className="card-img-top"
                                alt="recipe"
                                style={{
                                    width: "100%",
                                    height: "250px",
                                    objectFit: "cover"
                                }}
                            />

                            <div className="card-body">
                                <Link to={`/recipie-detail/${recipe._id}`} className='text-decoration-none'>
                                    <h5 className="card-title">
                                        {recipe.name}
                                    </h5>
                                </Link>

                                <p className="card-text text-muted">
                                    {recipe.description?.slice(0, 80)}...
                                </p>
                            </div>

                        </div>

                    </div>
                ))}

            </div>
        </div>
    )
}
