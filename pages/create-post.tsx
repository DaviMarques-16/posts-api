import { useState } from "react";

export default function Createpost() {

        const [count, setCount] = useState<number>(0);


    return ( 
        <div>
            <h1>Criar um novo post</h1>
            <button onClick={() => setCount(prev => prev +1)}>
                Contador: {count}
            </button>
        </div>
     );
}
