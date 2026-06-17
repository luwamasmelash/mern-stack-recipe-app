import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
 
export const SavedRecipie = () => {
  const [ savedRecipies, setSavedRecipies ] = useState([])
  const userId = window.localStorage.getItem('id')

  useEffect(() => {
    axios.get('http://localhost:5000/recipie/user-saved-recipies/'+userId)
    .then(recipies => {
      setSavedRecipies(recipies.data)
    }).catch(err => console.log(err))
  }, [])

  return (
    <div className='d-flex justify-content-center'>
      <div>
        <h2>Saved Recipies</h2>
        {
          savedRecipies.map(recipie => (
            <div key={recipie._id} className='mt-4 p-3 border'>
              <Link to={`/recipie-detail/${recipie._id}`} className='text-decoration-none'>
                 <h3>{recipie.name}</h3>
              </Link>
              <img src={recipie.imageUrl} alt="Recipe" />
            </div>
          ))
        }
      </div>
    </div>
  )
}
