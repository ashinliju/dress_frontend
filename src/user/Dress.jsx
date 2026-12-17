import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { getCollectionApi } from '../Service/ApiService';
import { useNavigate } from 'react-router-dom';
import { getProductImageFallback, getProductImageUrl } from '../API/imageUrl';

export default function Dress() {
const navigate = useNavigate();

const [getCollection,setGetCollection] = useState([])

    const getcollection = async()=>{
              const token =sessionStorage.getItem("userToken")
    const reqHeader ={
      Authorization:`Bearer ${token}`
    }
        try{
            const res = await getCollectionApi(reqHeader)
            console.log(res);
            setGetCollection(res.data.data)
            
        }
        catch(err){
            console.log(err);
            
        }
    }
    useEffect(()=>{
        getcollection()
    },[])

  return (
<div className="min-h-screen bg-purple-50">
    <Header />

    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
          Find your new favorite
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-purple-950 sm:text-5xl">
          Our Collection
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Explore thoughtfully chosen styles for every day and every occasion.
        </p>
      </div>

      {getCollection.length === 0 ? (
        <p className="py-16 text-center text-gray-600">
          No collections to display yet.
        </p>
      ) : (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {getCollection.map((item) => (
            <article
              key={item._id}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-purple-100 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-80 overflow-hidden bg-purple-100">
                <img
                  src={getProductImageUrl(item.image)}
                  onError={(event) => {
                    const fallback = getProductImageFallback(item.image);
                    if (fallback && event.currentTarget.src !== new URL(fallback, window.location.origin).href) {
                      event.currentTarget.src = fallback;
                    }
                  }}
                  alt={item.dressName}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {item.category && (
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-purple-800">
                    {item.category}
                  </span>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-purple-950">
                      {item.dressName}
                    </h2>
                    {item.brand && (
                      <p className="mt-1 text-sm text-gray-500">{item.brand}</p>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-purple-800">
                      ₹{item.discountPrice || item.price}
                    </p>
                    {item.discountPrice && (
                      <p className="text-sm text-gray-400 line-through">
                        ₹{item.price}
                      </p>
                    )}
                  </div>
                </div>

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-600">
                  {item.size && (
                    <span className="rounded-full bg-purple-50 px-3 py-1">
                      Size: {Array.isArray(item.size) ? item.size.join(", ") : item.size}
                    </span>
                  )}
                  {item.color && (
                    <span className="rounded-full bg-purple-50 px-3 py-1">
                      {item.color}
                    </span>
                  )}
                </div>

<button
  type="button"
  onClick={() => navigate(`/collection/${item._id}`, { state: { dress: item } })}
  className="mt-5 w-full rounded-xl bg-purple-700 px-4 py-3 font-semibold text-white transition hover:bg-purple-800"
>
  View details
</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  </div>
  )
}
