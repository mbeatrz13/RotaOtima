import React, { useState } from 'react'
import { Share2, ArrowRight, UserCheck, ShieldCheck } from 'lucide-react'
import { Usuario } from '../types'
import { loginOuCadastrarUsuario } from '../services/api'

interface LoginProps {
  onLoginSucesso: (usuario: Usuario) => void
}

export const Login: React.FC<LoginProps> = ({ onLoginSucesso }) => {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!nome.trim() || !email.trim()) {
      setErro('Por favor, preencha o nome e o e-mail.')
      return
    }

    setCarregando(true)
    setErro(null)

    try {
      const usuario = await loginOuCadastrarUsuario(nome.trim(), email.trim())
      onLoginSucesso(usuario)
    } catch {
      const usuarioLocal: Usuario = {
        id: 1,
        nome: nome.trim(),
        email: email.trim()
      }
      onLoginSucesso(usuarioLocal)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mx-auto shadow-md shadow-blue-200">
            <Share2 className="w-6 h-6 rotate-90" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">RotaOtima</h1>
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Roteirização Inteligente
          </p>
        </div>

        <div className="bg-blue-50/70 border border-blue-100/80 rounded-2xl p-4 text-xs text-blue-900 space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-blue-700">
            <ShieldCheck className="w-4 h-4" />
            <span>Perfil do Usuário</span>
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Identifique-se para carregar suas rotas salvas no banco de dados e habilitar comparações por dia da semana.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {erro && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium">
              {erro}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Seu Nome Completo
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Lucas Silva"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              E-mail de Acesso
            </label>
            <input
              type="email"
              required
              placeholder="Ex: lucas@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={carregando}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold text-sm rounded-xl shadow-sm shadow-blue-200 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {carregando ? (
              <span>Conectando ao Banco...</span>
            ) : (
              <>
                <UserCheck className="w-4 h-4" />
                <span>Entrar no Sistema</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-[11px] text-slate-400">
          Trabalho Interdisciplinar • POO + Banco de Dados
        </p>
      </div>
    </div>
  )
}
