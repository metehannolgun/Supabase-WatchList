import React from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import WatchListPage from './pages/WatchListPage'
import WatchedListPage from './pages/WatchedListPage'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/watchlist" element={<WatchListPage />} />
      <Route path="/watched" element={<WatchedListPage />} />
    </Routes>
  )
}

export default App