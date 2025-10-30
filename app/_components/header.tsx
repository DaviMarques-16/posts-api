import { Card, CardContent } from './ui/card'
import Navbar from "./navbar"

const Header = () => {
    return ( 
        <Card className="flex flex-row w-full h-36 bg-slate-600 justify-center items-center">
            <CardContent className='flex flex-col items-center w-full'>
                <h1 className='text-3xl text-cyan-300'>Posts on: Poste e Participe</h1>
                <div className='w-[70%]'>
                    <Navbar />
                </div>
            </CardContent>
        </Card>
     );
}
 
export default Header;