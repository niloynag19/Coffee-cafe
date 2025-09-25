import React, { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import Card from '../components/Card';

const Coffees = () => {
    const data = useLoaderData();
    const [coffee, setCoffees] = useState(data)

    const handleSort = (sortBy) => {
        if (sortBy == 'popularity') {
            const sortData = [...data].sort((a, b) => b.popularity - a.popularity)
            setCoffees(sortData)
        }
        else if (sortBy == 'rating') {
            const sortData = [...data].sort((a, b) => b.rating - a.rating)
            setCoffees(sortData)
        }
    }

    return (
        <>
            <div className='flex justify-between items-center my-12'>
                <div>
                    <h1 className='text-3xl font-semibold'>Sort Coffee by Popularity & Rating</h1>
                </div>
                <div className='space-x-4'>
                    <button onClick={() => handleSort('popularity')}
                        className='btn btn-warning'>Sort By Popularity</button>
                    <button onClick={() => handleSort('rating')}
                        className='btn btn-warning'>Sort By Rating</button>
                </div>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                {
                    coffee.map(coffe => <Card key={coffe.id} coffee={coffe}></Card>)
                }
            </div>
        </>
    );
};

export default Coffees;