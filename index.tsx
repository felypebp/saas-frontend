
import { useState } from 'react'
import axios from 'axios'

export default function Home() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  const handleSubmit = async () => {
    const res = await axios.post('https://SEU_BACKEND/generate', { prompt: input })
    setOutput(res.data.candidates?.[0]?.content?.parts?.[0]?.text || "Nada retornado.")
  }

  return (
    <main className="flex flex-col items-center p-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Digite sua tarefa" className="w-full p-2 border rounded-md" />
      <button onClick={handleSubmit} className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">Gerar</button>
      <pre className="mt-4 whitespace-pre-wrap">{output}</pre>
    </main>
  )
}
