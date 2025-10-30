import Link from 'next/link';

const Navbar = () => {
    return (  
        <nav className="bg-slate-600 shadow-md">
            <ul className="flex justify-between items-center mt-4">
                
                <div className='flex space-x-4'>
                    <li>
                        <Link href="/"
                        className='bg-cyan-200 hover:bg-cyan-300 font-semibold px-4 py-2 rounded-lg transition'>Início</Link>
                    </li>
                    <li>
                        <Link href="/posts"
                        className='bg-cyan-200 hover:bg-cyan-300 font-semibold px-4 py-2 rounded-lg transition'>Posts</Link>
                    </li>
                </div>

                <div className='flex space-x-4'>
                    <li>
                        <Link href="/register"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='bg-cyan-200 hover:bg-cyan-300 font-semibold px-4 py-2 rounded-lg transition'>Registro</Link>
                    </li>
                    <li>
                        <Link href="/login"
                        className='bg-cyan-200 hover:bg-cyan-300 font-semibold px-4 py-2 rounded-lg transition'>Login</Link>
                    </li>
                </div>
            </ul>
        </nav>
    );
}
 
export default Navbar;