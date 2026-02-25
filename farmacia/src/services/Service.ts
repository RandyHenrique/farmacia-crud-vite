/* eslint-disable @typescript-eslint/no-unsafe-function-type */
import axios from "axios";

const api = axios.create({
  // URL do Swagger da Farmácia que você me mandou
  baseURL: 'https://farmacia-js12.onrender.com' 
})

// Removemos cadastrarUsuario e Login pois não há Security na Farmácia

 
export const buscar = async(url: string, setDados: Function) => {
  const resposta = await api.get(url)
  setDados(resposta.data)
}

// eslint-disable-next-line @typescript-eslint/no-wrapper-object-types
export const cadastrar = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados)
    setDados(resposta.data)
}

// eslint-disable-next-line @typescript-eslint/no-wrapper-object-types
export const atualizar = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.put(url, dados)
    setDados(resposta.data)
}

// eslint-disable-next-lino-wrapper-object-types
export const deletar = async (url: string) => {
    await api.delete(url)
}