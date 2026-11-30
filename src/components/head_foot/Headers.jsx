import { Link, useLocation } from 'react-router'

function Headers() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                {/* LOGO */}
                <Link to="/" className="brand flex items-center gap-2 text-xl font-extrabold">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white">
                        G
                    </span>
                    Gaydèle<span className="text-indigo-600">Learning.</span>
                </Link>

                {/* NAVIGATION */}
                <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">

                    <Link to="/" className="text-indigo-600">
                        Accueil
                    </Link>

                    <Link to="/catalogue" className="hover:text-indigo-600">
                        Catalogue
                    </Link>
                    
                </nav>

                {/* AUTHENTIFICATION */}
                <div className="flex items-center gap-4">

                    <Link
                        to="/connexion"
                        className="hidden text-sm font-bold hover:text-indigo-600 sm:block"
                    >
                        Connexion
                    </Link>

                    <Link
                        to="/inscription"
                        className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
                    >
                        S'inscrire
                    </Link>

                </div>

            </div>

        </header>
    )
}

export default Headers
