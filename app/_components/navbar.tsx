import Link from 'next/link';

const Navbar = () => {
    return (  
        <nav>
            <ul>
                <li><Link href="/">Inicio</Link></li>
                <li><Link href="/login">Login</Link></li>
                <li><Link href="/posts">Posts</Link></li>
                <li><Link href="/create-post">Create Post</Link></li>
            </ul>
        </nav>
    );
}
 
export default Navbar;