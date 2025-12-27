import Bookmark from "../Bookmark/Bookmark";

const Bookmarks = ({bookmarks,times}) => {

    //console.log(bookmarks);

    return (
        <div className='md:w-1/3 '>
            <div className="bg-purple-200 rounded-xl mx-8 mb-7">
                <h1 className="text-center p-3 text-2xl font-semibold text-purple-800">Spent time on read : {times} min</h1>
            </div>
            <h1 className="bg-amber-100 mx-8 p-4 text-2xl font-bold text-gray-600 rounded-t-xl">Bookmarked Blogs : {bookmarks.length}</h1>
            {
                bookmarks.map(bookmark => <Bookmark
                    bookmark={bookmark}
                    key={bookmark.id}
                ></Bookmark>)
            }
        </div>
    );
};

export default Bookmarks;