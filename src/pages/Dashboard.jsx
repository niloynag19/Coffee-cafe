import React, { useEffect, useState } from 'react';
import { getAllFavotites, removedFavorite } from '../components';
import Card from '../components/Card';


const Dashboard = () => {
    const [coffees, setCoffees] = useState([]);
    useEffect(() => {
        const favorite = getAllFavotites();
        setCoffees(favorite);
    }, [])

    const handleRemove=(id)=>{
        removedFavorite(id)
        const favorite=getAllFavotites()
        setCoffees(favorite)
    }
    return (
        <>
            <div>
                <div className='flex flex-col text-center mt-20'>
                    <h1 className='text-5xl font-bold pb-10'>Wellcome to Dashboard</h1>
                    <p className='text-2xl text-gray-600 text-center'>Choose your favorite coffee for better experience and good test</p>
                </div>
            </div>


            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                {
                    coffees.map(coffe => <Card handleRemove={handleRemove} key={coffe.id} coffee={coffe}></Card>)
                }
            </div>
        </>
    );
};

export default Dashboard;