
import { Link } from 'react-router'

function Footers() {
    return (
        <footer className="bg-slate-950 px-6 py-14 text-slate-300">

            <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

                {/* LOGO */}
                <div>
                    <Link to="/" className="brand text-xl font-extrabold text-white">
                        Gaydèle<span className="text-indigo-400">Learning.</span>
                    </Link>

                    <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                        Une plateforme d'apprentissage en ligne pour développer
                        vos compétences et construire votre avenir.
                    </p>
                </div>

                {/* NAVIGATION */}
                <div>
                    <h3 className="font-extrabold text-white">
                        Navigation
                    </h3>

                    <ul className="mt-5 space-y-3 text-sm">
                        <li>
                            <Link to="/" className="hover:text-indigo-400">
                                Accueil
                            </Link>
                        </li>

                        <li>
                            <Link to="/catalogue" className="hover:text-indigo-400">
                                Catalogue
                            </Link>
                        </li>

                    </ul>
                </div>

                {/* COMPTE */}
                <div>
                    <h3 className="font-extrabold text-white">
                        Votre compte
                    </h3>

                    <ul className="mt-5 space-y-3 text-sm">
                        <li>
                            <Link to="/connexion" className="hover:text-indigo-400">
                                Connexion
                            </Link>
                        </li>

                        <li>
                            <Link to="/inscription" className="hover:text-indigo-400">
                                Inscription
                            </Link>
                        </li>
                    </ul>
                </div>

            </div>

            {/* COPYRIGHT */}
            <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
                © 2026 GaydèleLearning. Tous droits réservés.
            </div>

        </footer>
    )
}

export default Footers
