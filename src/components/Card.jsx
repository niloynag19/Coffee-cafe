import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { FaRegTrashCan } from "react-icons/fa6";
import { BsTrash3 } from "react-icons/bs";

const Card = ({ coffee,handleRemove }) => {
    const { pathname } = useLocation()
    const { name, image, category, origin, type, id, rating, popularity, description } = coffee || {};
    console.log(coffee)
    return (
        <div className='flex  '>
            <NavLink to={`/coffee/${id}`} className="card bg-base-100 w-96 shadow-xl transition hover:scale-105 overflow-hidden  m-10 border-y-2 border-x-2 text-center">

                <figure className='overflow-hidden'>
                    <img className=' rounded-2xl p-2'
                        src={image}
                        alt="Coffee" />
                </figure>
                <div className={name}>
                    <h2 className=" text-2xl font-bold p-2">{category}</h2>
                    <p className='font-medium p-2'>Type : {type}</p>
                    <p className='font-medium p-0'>Rating : {rating}</p>
                    <p className='font-medium p-2'>Origin : {origin}</p>
                    <p className='font-medium p-0'>Popularity : {popularity}</p>
                    <p className='p-2'>{description}</p>
                    <div className="card-actions justify-end p-6 ">
                        <button className="btn btn-primary">Order Now</button>
                    </div>
                </div>
            </NavLink>
            {pathname === '/dashboard' && (
                <div onClick={()=>handleRemove(id)} className='absolute top-[310px] ml-[25px] bg-orange-500 rounded-full p-2'>
                    <BsTrash3 size={25} color='white' />
                </div>
            )}
        </div>
    );
};

export default Card;