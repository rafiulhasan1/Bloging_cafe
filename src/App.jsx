import { useState } from 'react'
import './App.css'
import Blogs from './Components/Blogs/Blogs'
import Bookmarks from './Components/Bookmarks/Bookmarks'
import Header from './Header/Header'


function App() {

  const [bookmarks, setBookmarks] = useState([])
  const [times , setTimes] = useState(0)

  const handleToClick = blog =>{
    const newBookmark = [...bookmarks , blog]
    setBookmarks(newBookmark)
  }
  
  const handleToTime = (time , id) =>{
    const newTime = times+time;
    setTimes(newTime);

    const remainingBookmark = bookmarks.filter(bookmark => bookmark.id !== id);
    setBookmarks(remainingBookmark);
  }

  return (
    <>
      <div className=' md:w-7xl mx-auto'>
        <Header></Header>
      </div>
      <div className='md:flex w-7xl mx-auto'>
        <Blogs handleToClick={handleToClick} handleToTime={handleToTime}></Blogs>
        <Bookmarks bookmarks={bookmarks} times={times}></Bookmarks>
      </div>
    </>
  )
}

export default App
