import PropTypes from 'prop-types';
import { FaRegBookmark } from "react-icons/fa";


const Blog = ({blog,handleToClick,handleToTime}) => {
     //console.log(blog)

    const {auther_name,post_date,read_time,blog_title,auther_img,
            blog_img,hashtage,id} = blog;

    return (
        <div className='border-b-2 mb-10 ml-6'>
            <img src={blog_img} alt="" className='w-5xl' />
            <div className='flex items-center justify-between'>
                <div className='flex items-center m-6'>
                    <img src={auther_img} alt="" className='w-16 rounded-b-full mr-4' />
                    <div>
                        <h2 className='text-2xl font-bold text-neutral-600'>{auther_name}</h2>
                        <p className='font-bold text-neutral-600'>{post_date}</p>
                    </div>
                </div>
                <div className='flex items-center'>
                    <p className='font-bold text-neutral-600 mx-2'>{read_time} min read</p>
                    <FaRegBookmark
                        onClick={ ()=> handleToClick(blog)}
                    />
                </div>
            </div>
            <h1 className='text-4xl font-bold text-neutral-600 m-5'>{blog_title}</h1>
            <p className='m-4'>
                {
                    hashtage.map( (hash , idx) => <span key={idx} className='text-neutral-600 ml-3'>
                        <a href="">{hash}</a>
                    </span> )
                }
            </p>
            <p className='text-violet-900 m-7 underline'
                onClick={() => handleToTime(read_time,id)}
            >Mark as read</p>
        </div>
    );
};

Blog.propTypes = {
    blog: PropTypes.object.isRequired
}

export default Blog;