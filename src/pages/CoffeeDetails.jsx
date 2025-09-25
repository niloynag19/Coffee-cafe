import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { addFavorite, getAllFavotites } from '../components';

const CoffeeDetails = () => {
    const { id } = useParams()
    const allData = useLoaderData()
    const [coffee, setCoffee] = useState({})
    const [isFavorite, setIsFavorite] = useState(false)
    useEffect(() => {
        const singleData = allData.find(coffee => coffee.id == id)
        setCoffee(singleData)

        const favorite = getAllFavotites();
        const isExits = favorite.find(item => item.id == singleData.id)
        if(isExits)
        {
            setIsFavorite(true)
        }
        else 
        {
            setIsFavorite(false)
        }
    }, [allData, id])


    const {
        name,
        image,
        ingredients,
        nutrition_info,
        description,
        making_process,
        rating,
        popularity,
    } = coffee


    const handleFavorite = (coffee) => {
        addFavorite(coffee)
        setIsFavorite(true)
    }
    return (
        <div className='my-12 mx-auto ml-36'>
            {/* Description */}
            <h1 className='text-2xl md:text-4xl font-thin mb-6'>{description}</h1>
            {/* Image */}
            <div>
                <img className='rounded-xl w-6/12 h-full' src={image} alt='' />
            </div>
            {/* Title and Favorite Button */}

            <div>
                <button
                    disabled={isFavorite}
                    onClick={() => handleFavorite(coffee)}
                    className='btn btn-warning mt-2 ml-[683px]'> Add Favorite
                </button>
            </div>
            <div className='flex justify-between items-center my-6'>
                <div>
                    <h1 className='text-2xl md:text-3xl font-thin'>{name}</h1>
                    <p className='text-base'>Popularity: {popularity}</p>
                    <p className='text-base'>Rating: {rating}</p>
                </div>

            </div>
            {/* Making Process */}
            <div className='my-6'>
                <h2 className='text-2xl font-thin'>Making Process:</h2>
                <p className='text-base '>{making_process}</p>
            </div>

            <div className='my-6 flex justify-between items-center'>
                <div className='flex-1'>
                    <div className='flex flex-col justify-center gap-6'>
                        <h1 className='text-2xl font-thin'>Ingredients:</h1>
                        <ul className='text-xl ml-12'>
                            {ingredients &&
                                ingredients.map((item, i) => (
                                    <li className='list-disc' key={i}>
                                        {item}
                                    </li>
                                ))}
                        </ul>
                        <h1 className='text-2xl font-thin'>Nutrition:</h1>
                        <ul className='text-xl ml-12'>
                            {nutrition_info &&
                                Object.keys(nutrition_info).map((n, i) => (
                                    <li className='list-disc' key={i}>
                                        {n}: {nutrition_info[n]}
                                    </li>
                                ))}
                        </ul>
                    </div>
                </div>
                <div className='flex-1'>
                    <img src="/public/nutrition.png" alt="" />
                </div>
            </div>
        </div>
    );
};

export default CoffeeDetails;