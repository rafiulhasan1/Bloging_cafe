import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';

const Blogs = ({handleToClick , handleToTime}) => {

    const [blogs , setBlogs] = useState([])

    useEffect( () => {
        fetch('blogs.json')
        .then(res => res.json())
        .then(data => setBlogs(data))
    } , [])

    return (
        <div className='md:w-2/3'>
            <div>
                {
                    blogs.map(blog => <Blog
                        blog={blog}
                        key={blog.id}
                        handleToClick={handleToClick}
                        handleToTime={handleToTime}
                    ></Blog>)
                }
            </div>
        </div>
    );
};

export default Blogs;