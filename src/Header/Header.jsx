import profile from '../assets/profile.png'

const Header = () => {
    return (
        <header className='flex justify-between p-4 m-4 border-b-2'>
            <h3 className='text-4xl text-gray-600 font-bold'>Knowledge Cafe</h3>
            <img src={profile} alt="" />
        </header>
    );
};

export default Header;