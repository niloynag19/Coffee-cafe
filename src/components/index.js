import toast from "react-hot-toast";

const addFavorite=(coffee)=>{
    const favorites=getAllFavotites();
    const isExists=favorites.find(item=>item.id==coffee.id)
    if(isExists)
    {
        return toast.error('This coffee already added to the favorite list')
    }
    else 
    {
        favorites.push(coffee)
    }
    localStorage.setItem('favorites',JSON.stringify(favorites))
    toast.success('Successfully added')
}

const getAllFavotites=()=>{
    const data=localStorage.getItem('favorites')
    if(data)
    {
        const favorites=JSON.parse(data);
        return favorites;
    }
    else 
    {
        return [];
    }
}

const removedFavorite=id=>{
    const favorites=getAllFavotites();
    const remaining=favorites.filter(coffee=>coffee.id != id)
    localStorage.setItem('favorites',JSON.stringify(remaining))
    toast.success('Successfully removed')
}



export {addFavorite,getAllFavotites,removedFavorite}