import { useState } from 'react'
import axios from 'axios'
import './App.css'

interface dadosFormulario {
  nome: string,
  link: string,
  turma: string,
}

function App() {
    const API_URL = 'https://server-for-forms-zqx1.onrender.com/submit'
    const [nome,setNome] = useState<string>('')
    const [link,setLink] = useState<string>('')
    const [turma,setTurma] = useState<string>('')

    const [enviando,setEnviando] = useState<boolean>(false)

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!nome || !link || !turma){
            alert('Por Favor, preencha todos os campos.')
            return
        }

        setEnviando(true)

      const dadosParaEnviar: dadosFormulario = {
        nome: nome,
        link: link,
        turma: turma
      }

      try {
        const response = await axios.post(API_URL,dadosParaEnviar)
        alert('Projeto Enviado com sucesso!')
        console.log('Resposta do servidor:',response.data)
        setNome('');
        setLink('');
        setTurma('');

      } catch(error){
        console.error('Houve um erro ao enviar o formulario:',error)
        alert('Ocorreu um erro ao enviar o projeto. Verifique o console para mais detalhes')
      } finally {
        setEnviando(false)
      }
    }


  return (
    <>
       <div >
            <form id='formulario' onSubmit={handleSubmit}>
                <label htmlFor="nome">Nome:</label>
                <input
                    type="text"
                    value={nome}
                    onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setNome(e.target.value)}
                    disabled={enviando}
                />

                <label htmlFor="link">Link:</label>
                <input
                    type="text"
                    value={link}
                    onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setLink(e.target.value)}
                    disabled={enviando}
                />

                <label htmlFor="turma">Turma:</label>
                <input
                    type="text"
                    value={turma}
                    onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setTurma(e.target.value)}
                    disabled={enviando}
                />

            <button type="submit" disabled={enviando}>
                {enviando ? "Enviando..." : "Enviar Projeto"}
            </button>
            </form>
        </div>
    </>
  )
}

export default App
