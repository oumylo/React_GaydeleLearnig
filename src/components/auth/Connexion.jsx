import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { login } from '../../services/authService';

function Connexion() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(e) {
    e.preventDefault()

    if (!email.trim() || !password) {
        setError('Veuillez remplir les champs')
        return
    }

    try {
        const data = await login(email, password)

        setError('')

        const accessToken = data.data.access_token
        const refreshToken = data.data.refresh_token
        const role = data.data.user.role

        if (role !== 'learner' && role !== 'teacher' && role !== 'admin') {
            setError('Rôle utilisateur non reconnu')
            return
        }

        sessionStorage.setItem('access_token', accessToken)
        sessionStorage.setItem('refresh_token', refreshToken)

        if (role === 'learner') {
            navigate('/learner')
        } else if (role === 'teacher') {
            navigate('/teacher')
        } else if (role === 'admin') {
            navigate('/admin')
        }

    } catch (error) {
        setError(error.message)
    }
}
        
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4">

            {/* Décoration du fond */}
            <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl"></div>
            <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"></div>

            {/* Carte de connexion */}
            <section className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">

                {/* Retour accueil */}
                <Link
                    to="/"
                    className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
                >
                    <span>←</span>
                    Retour à l'accueil
                </Link>
               

                {/* Formulaire */}
                <form onSubmit={handleSubmit} method="POST" noValidate className="space-y-4">

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-700">
                            Adresse email
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="exemple@email.com"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value),
                                setError('')
                            }}
                            
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    {/* Mot de passe */}
                    <div>
                        <div className="mb-1.5 flex items-center justify-between">
                            <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                                Mot de passe
                            </label>

                            <Link
                                to="/mot-de-passe-oublie"
                                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                            >
                                Mot de passe oublié ?
                            </Link>
                        </div>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Votre mot de passe"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                                setError('')
                            }}
                            
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    {/* Se souvenir */}
                    <div className="flex items-center gap-2">
                        <input 
                            type="checkbox"
                            id="remember"
                            name="remember"
                            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />

                        <label htmlFor="remember" className="text-sm text-slate-600">
                            Se souvenir de moi
                        </label>
                    </div>
                    {error && (
                        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}
                    {/* Bouton */}
                    <button
                        type="submit"
                        className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
                    >
            
                        Se connecter
                    </button>

                </form>

                {/* Inscription */}
                <p className="mt-5 text-center text-sm text-slate-500">
                    Vous n'avez pas encore de compte ?
                    <Link to="/inscription" className="font-bold text-indigo-600 hover:text-indigo-700">
                        {' '}Créer un compte
                    </Link>
                </p>

                {/* Séparation */}
                <div className="my-5 flex items-center gap-3">
                    <div className="h-px flex-1 bg-slate-200"></div>
                    <span className="text-xs text-slate-400">OU</span>
                    <div className="h-px flex-1 bg-slate-200"></div>
                </div>

                {/* Catalogue */}
                <Link
                    to="/catalogue"
                    className="block w-full rounded-xl border border-slate-200 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
                >
                    Découvrir les formations
                </Link>

            </section>

        </main>
    )
}

export default Connexion
