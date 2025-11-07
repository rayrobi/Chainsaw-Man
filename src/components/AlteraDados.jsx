import { use } from 'react';
import {useState} from 'react'

const AlteraDados = () => {
    let soma = 15;

    const[numero, setNumero] = useState(20);

    const[pergunta, resposta] = useState()

    console.log(numero);
    return(
        <div>
            <p>Valor: {soma}</p>
            <button onClick={() => {soma=20}}>Mudar Valor!</button>

            <p>Valor: {numero}</p>
            <button onClick={() => setNumero("Makima is listening!!")}>Mudar Valor!</button>

             <p>"Com quem foi o primeiro beijo do Denji?"</p>
             <p>Resposta:{pergunta}</p>
             <button onClick={() => resposta("Erradooo!!")}>Makima</button>
             <button onClick={() => resposta("Erradooo!!")}>Reze</button>
             <button onClick={() => resposta("Certa resposta!!")}>Himeno</button>
             <button onClick={() => resposta("Erradooo!!")}>Power</button>
        </div>
    )
}

export default AlteraDados