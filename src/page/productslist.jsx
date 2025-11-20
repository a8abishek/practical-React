import React, { useEffect, useState } from 'react'
import Navbar from './navbar';
import Para from './para';
import Category from './category';

function productslist() {
    //useState...
    const [products, setProducts] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sorting, setSorting] = useState("[]");
    const [topDeal, setTopdeals] = useState("");
    const [cartCount, setCartcount] = useState(0);

    //fetching....
    const getAllproducts = () => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
                if (!data) {
                    console.log("failed to fetch the data")
                }
                setProducts(data)
                setFiltered(data)

                const topDealsp = [...data].sort((a,b)=> b.rating.rate - a.rating.rate);
                setTopdeals(topDealsp.slice(0,10))
            })
            .catch((error) => console.log("Error!"))
    }
    //useEffect
    useEffect(() => {
        getAllproducts()
    }, [])
    // this for [search,category,sorting ,products]
    useEffect(() => {
        let updated = [...products]
        //searching...
        if (search.trim() !== "") {
            updated = updated.filter((p) =>
                p.title.toLowerCase().includes(search.toLocaleLowerCase())
            )
        }
        //category...
        if (category !== "all") {
            updated = updated.filter((p) => p.category === category)
        }
        //sorting...
        if (sorting == "lowtohigh") {
            updated.sort((a, b) => a.price - b.price)
        }
        else if (sorting == "hightolow") {
            updated.sort((a, b) => b.price - a.price)
        }
        else if (sorting == "rating") {
            updated.sort((a, b) => b.rating.rate - a.rating.rate)
        }
        setFiltered(updated)
    }, [search, category, sorting, products])
    return (
        <div>
            <Navbar search={search} setSearch={setSearch} cartCount ={cartCount } />
            <Category />
            {/* <Para/> */}
            {/* --- Top Deals Section (using topDeals state) --- */}
            <div className='my-5 w-[98%] mx-auto bg-white p-5'>
                <h1 className='text-2xl font-bold'>Top Deals</h1>
                <div style={{ display: 'flex', gap: '20px', overflow:'scroll' }}>
                    {
                        topDeal.length > 0 ? (
                            topDeal.map((p) => {
                                return (
                                    <div className='shadow'>
                                        <div key={p.id} style={{ padding: '10px', width: '250px', cursor: 'pointer'}}>
                                                <img src={p.image} alt={p.title} style={{ width: '100%', height: '150px', }} />
                                                <h3>{p.title}</h3>
                                                <p className='font-bold'>From ${p.price.toFixed(2)}</p>
                                                
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            <p>Loading Top Deals...</p>
                        )
                    }
                </div>
            </div>

            <div>
                <div className='flex justify-between w-[90%] mx-auto'>
                    {/* filtering...*/}
                    <div>
                        <select value={category} onChange={(event)=> setCategory(event.target.value)} >
                            <option value="all">All</option>
                            <option value="men's clothing">Men's clothing </option>
                            <option value="women's clothing">Women's clothing</option>
                            <option value="jewelery">Jewellery</option>
                            <option value="electronics">Electronics</option>
                        </select>
                    </div>
                    {/**sorting... */}
                    <div>
                        <select value={sorting} onChange={(event)=> setSorting(event.target.value)} >
                            <option value="default">sorting</option>
                            <option value="lowtohigh">Low to High</option>
                            <option value="hightolow">High to low</option>
                            <option value="rating">Rating</option>
                        </select>
                    </div>
                </div>

                <div className='grid grid-cols-3 gap-2.5 px-10 py-10'>
                    {/*rending..... */}
                    {
                        filtered.map((p)=>{
                            return(
                                <div>
                                    <div className='shadow'>
                                        <div key={p.id} className='p-10 flex flex-col justify-center items-center'>
                                            <img src={p.image} alt={p.title} style={{ width: '250px', height: '250px', }} className='flex items-center' />
                                            <div>
                                            <h3>{p.title}</h3>
                                            <span>{p.rating.rate}</span>
                                            <p className='font-bold'>${p.price.toFixed(2)}/</p>
                                            <button className='bg-green-500 text-white font-bold w-full py-1 rounded-2xl' onClick={(even)=> setCartcount(cartCount + 1)}>Cart</button>
                                            </div>       
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default productslist