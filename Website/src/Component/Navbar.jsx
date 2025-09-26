import logo from './logo.png'
import { NavLink } from 'react-router';
function Navbar() {
    return (
        <>
            <section className='shadow-xl/30 rounded-md w-full'>
                <nav className="bg-white-100 h-auto ">
                    <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                        <div className="relative flex h-16 items-center justify-between flex-wrap">
                            <div className="flex flex-1 items-center justify-between ">
                                <div className="flex shrink-0 items-center bg-red-600">
                                    <img className="h-14 " src={logo} alt="Your Company" />
                                </div>
                                <div className="hidden sm:ml-6 sm:block">
                                    <div className="flex space-x-4 ">
                                        <NavLink to={'/'} className={({isActive})=>`${isActive?'bg-red-600':'text-black'} rounded-md  px-3 py-2 text-sm font-medium text-black  hover:bg-orange-700 hover:text-white`} >Home</NavLink>
                                        <NavLink to={'/About'} className= {({isActive})=>`${isActive?'bg-red-600':'text-black'} rounded-md px-3 py-2 text-sm font-medium text-black-300 hover:bg-orange-700 hover:text-white`}>About</NavLink>
                                          <NavLink to={'/Service'} className= {({isActive})=>`${isActive?'bg-red-600':'text-black'} rounded-md px-3 py-2 text-sm font-medium text-black-300 hover:bg-orange-700 hover:text-white`}>Service</NavLink>
                                           <NavLink to={'/Portfolio'} className= {({isActive})=>`${isActive?'bg-red-600':'text-black'} rounded-md px-3 py-2 text-sm font-medium text-black-300 hover:bg-orange-700 hover:text-white`}>Portfolio</NavLink>
                                            <NavLink to={'/Contact'} className= {({isActive})=>`${isActive?'bg-red-600':'text-black'} rounded-md px-3 py-2 text-sm font-medium text-black-300 hover:bg-orange-700 hover:text-white`}>Contact</NavLink>
                                       <NavLink to={'/GitHub'} className= {({isActive})=>`${isActive?'bg-red-600':'text-black'} rounded-md px-3 py-2 text-sm font-medium text-black-300 hover:bg-orange-700 hover:text-white`}>GitHub</NavLink>
                                      
                                    </div>
                                </div>
                            </div>
                            <div class="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                                 <div className="hidden sm:ml-9 sm:block bg-red-600">
                                  <NavLink to={'/GetButton'} className= {({isActive})=>`${isActive?'bg-red-600':'bg-red-600'}rounded-md px-3 py-2 text-sm font-medium  bg-orange-700 text-white`}>Get Free Consulatent</NavLink>
                                  </div>
                            </div>
                        </div>
                    </div>
                </nav>
            </section>
        </>)
}
export default Navbar;
