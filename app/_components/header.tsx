import { Card, CardContent } from './ui/card'
import Navbar from "./navbar"

const Header = () => {
    return ( 
        <Card className="flex flex-row w-full h-32 bg-slate-600 justify-center items-center">
            <CardContent>
                <h1 className='text-3xl text-cyan-300'>Posts on: Poste e Participe</h1>
                <Navbar />
            </CardContent>
        </Card>
     );
}
 
export default Header;