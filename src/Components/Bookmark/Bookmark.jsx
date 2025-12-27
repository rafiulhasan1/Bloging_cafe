import React from 'react';

const Bookmark = ({bookmark}) => {

    const {blog_title} = bookmark;

    return (
        <div className='bg-amber-100 mx-8 p-4'>
            <div className='bg-white rounded-md p-6'>
                <h1 className='text-xl font-semibold text-gray-700'>{blog_title}</h1>
            </div>
        </div>
        
    );
};

export default Bookmark;