import React, { useEffect, useState } from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router-dom';
import Card from './Card';


const CoffeeCards = () => {
    const data = useLoaderData();
    const navigate=useNavigate();
    const { category } = useParams()

    const [coffees, setCoffees] = useState([]);
    useEffect(() => {
        if (category) {
            const filteredByCategory = [...data].filter(
                coffee => coffee.category === category
            )
            setCoffees(filteredByCategory)
        }
        else {
            setCoffees(data.slice(0, 6))
        }
    }, [category, data])

    return (
        <>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                {
                    coffees.map(coffe => <Card key={coffe.id} coffee={coffe}></Card>)
                }
            </div>

            <button className='btn btn-primary m-10' onClick={()=>navigate("/coffees")}>View All</button>
        </>

    );
};

export default CoffeeCards;