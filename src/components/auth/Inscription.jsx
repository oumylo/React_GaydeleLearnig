
import { Link } from 'react-router'

function Inscription() {
    return (
        <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 px-4 py-3">

            {/* Décoration du fond */}
            <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl"></div>
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl"></div>

            {/* Carte d'inscription */}
            <section className="relative z-10 w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">

                {/* Retour accueil */}
                <Link
                    to="/"
                    className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-indigo-600"
                >
                    <span>←</span>
                    Retour à l'accueil
                </Link>

                {/* Logo */}
                <Link to="/" className="mb-3 flex items-center justify-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
                        GL
                    </span>

                   
                </Link>

                {/* Présentation */}
                <div className="mb-4 text-center">
                    <p className="mb-1 text-[10px] font-bold tracking-[0.18em] text-indigo-600">
                        REJOIGNEZ NOTRE COMMUNAUTÉ
                    </p>

                    
                </div>

                {/* Formulaire */}
                <form action="#" method="post" className="space-y-2.5">

                    {/* Nom complet */}
                    <div>
                        <label htmlFor="name" className="mb-1 block text-xs font-semibold text-slate-700">
                            Nom complet
                        </label>

                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Exemple : Aïssatou Diop"
                            autoComplete="name"
                            required
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    {/* Adresse email */}
                    <div>
                        <label htmlFor="email" className="mb-1 block text-xs font-semibold text-slate-700">
                            Adresse e-mail
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="exemple@email.com"
                            autoComplete="email"
                            required
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    {/* Mot de passe */}
                    <div>
                        <label htmlFor="password" className="mb-1 block text-xs font-semibold text-slate-700">
                            Mot de passe
                        </label>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Créez un mot de passe"
                            autoComplete="new-password"
                            minLength={8}
                            required
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                        />

                        <p className="mt-1 text-[10px] text-slate-400">
                            Au moins 8 caractères.
                        </p>
                    </div>

                    {/* Confirmation mot de passe */}
                    <div>
                        <label htmlFor="password_confirmation" className="mb-1 block text-xs font-semibold text-slate-700">
                            Confirmer le mot de passe
                        </label>

                        <input
                            type="password"
                            id="password_confirmation"
                            name="password_confirmation"
                            placeholder="Confirmez votre mot de passe"
                            autoComplete="new-password"
                            minLength={8}
                            required
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                   
                    {/* Bouton */}
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-indigo-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/20 transition duration-300 hover:bg-indigo-700"
                    >
                        Créer mon compte
                    </button>

                </form>

                {/* Connexion */}
                <p className="mt-3 text-center text-xs text-slate-500">
                    Vous avez déjà un compte ?
                    <Link to="/connexion" className="font-bold text-indigo-600 hover:text-indigo-700">
                        {' '}Se connecter
                    </Link>
                </p>


            </section>

        </main>
    )
}

export default Inscription
