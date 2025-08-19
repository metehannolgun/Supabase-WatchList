import React from 'react'
import { useNavigate } from 'react-router'

const HomePage = () => {
    const navigate = useNavigate()
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-700 flex flex-col items-center py-12">
            <h1 className="text-center text-gray-50 font-bold text-4xl pt-4 pb-10 tracking-wide drop-shadow-lg">MovieList</h1>
            <div className="flex justify-center w-full">
                <div className="bg-blue-100 rounded-xl shadow flex flex-col items-center p-8 text-blue-900 mx-auto">
                    <h2 className="font-semibold text-center text-2xl mb-4">İzleyeceğim Filmler</h2>
                    <button
                        onClick={() => navigate('/watchlist')}
                        className="bg-cyan-400 hover:bg-blue-600 text-white rounded-lg px-8 py-3 text-lg font-semibold shadow transition-colors mt-2 cursor-pointer"
                    >
                        İncele
                    </button>
                </div>
            </div>
        </div>
    )
}

export default HomePage