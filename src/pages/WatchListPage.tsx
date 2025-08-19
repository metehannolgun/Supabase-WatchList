import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies, addMovie, deleteMovie } from '../redux/movieSlice';
import type { AppDispatch, RootState } from '../redux/store';
import { useNavigate } from 'react-router-dom';

const WatchListPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { movies, loading, error } = useSelector((state: RootState) => state.movies);
    const navigate = useNavigate();

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [title, setTitle] = useState("");
    const [year, setYear] = useState("");

    useEffect(() => {
        dispatch(fetchMovies());
    }, [dispatch]);

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !year) return;
        dispatch(addMovie({ title, year: String(year) }))
            .then(() => dispatch(fetchMovies())); // Ekledikten sonra listeyi güncelle
        setTitle("");
        setYear("");
        setShowModal(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-700 p-0">
            <div className="flex justify-start pt-8 pl-8">
                <button
                    onClick={() => navigate('/')}
                    className="bg-gray-100 hover:bg-blue-200 text-blue-900 rounded-lg px-6 py-2 font-semibold shadow transition-colors cursor-pointer"
                >
                    Anasayfaya Dön
                </button>
            </div>
            <h1 className="text-center text-gray-50 font-bold text-4xl pt-4 tracking-wide drop-shadow-lg">İzleyeceğim Filmler</h1>

            <div className="flex justify-center my-8">
                <button
                    className="bg-cyan-400 hover:bg-blue-600 text-white rounded-lg px-8 py-4 text-lg font-semibold shadow transition-colors cursor-pointer"
                    onClick={() => setShowModal(true)}
                >
                    Film Ekle
                </button>
            </div>

            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 bg-transparent ">
                    <div className="bg-gray-50 p-8 rounded-2xl shadow-2xl min-w-[320px] max-w-[90vw]">
                        <h2 className="text-blue-900 font-bold text-xl mb-6 text-center">Film Ekle</h2>
                        <form onSubmit={handleAdd} className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Film adı"
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                className="border border-blue-700 rounded-lg px-4 py-2 text-blue-900 bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                            <input
                                type="number"
                                placeholder="Yıl"
                                value={year}
                                onChange={e => setYear(e.target.value)}
                                className="border border-blue-700 rounded-lg px-4 py-2 text-blue-900 bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                            <button
                                type="submit"
                                className="bg-cyan-400 hover:bg-blue-600 text-white rounded-lg px-6 py-2 text-lg font-semibold shadow transition-colors cursor-pointer"
                            >
                                Ekle
                            </button>
                            <button
                                type="button"
                                className="text-blue-700 mt-2 text-base hover:underline cursor-pointer"
                                onClick={() => setShowModal(false)}
                            >
                                Kapat
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {loading && <p className="text-gray-50 text-center">Yükleniyor...</p>}
            {error && <p className="text-red-500 text-center">Hata: {error}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mx-8 my-8">
                {movies.map((movie) => (
                    <div key={movie.id} className="bg-blue-100 rounded-xl shadow flex flex-col items-center p-6 text-blue-900">
                        <h3 className="font-semibold text-center break-words text-lg mb-2">Film: {movie.title}</h3>
                        <p className="text-blue-700 mb-4">Yıl: {movie.year}</p>
                        <button
                            className="bg-red-500 hover:bg-red-700 text-white rounded-lg px-4 py-2 text-base font-medium mt-auto shadow transition-colors cursor-pointer"
                            onClick={() => dispatch(deleteMovie(movie.id))}
                        >
                            Sil
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WatchListPage