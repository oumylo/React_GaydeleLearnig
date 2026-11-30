
import { Link } from 'react-router'

function Learner() {
    return (
        <div className="min-h-screen flex bg-slate-50 text-slate-800">

            {/* SIDEBAR */}
            <aside className="hidden lg:flex w-64 bg-slate-950 text-white flex-col fixed inset-y-0 left-0 z-30">

                <div className="px-6 py-6 border-b border-slate-800">
                    <Link to="/" className="flex items-center gap-3">
                        <span className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-xl font-extrabold">
                            G
                        </span>

                        <span className="text-lg font-extrabold">
                            GaydèleLearning<span className="text-indigo-400">.</span>
                        </span>
                    </Link>
                </div>

                <div className="px-6 py-6 border-b border-slate-800">
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-3">
                        Espace utilisateur
                    </p>

                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-indigo-500 rounded-full flex items-center justify-center font-bold">
                            A
                        </div>

                        <div>
                            <p className="font-bold text-sm">Amadou Diallo</p>
                            <p className="text-xs text-indigo-300">Apprenant</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">

                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold px-3 mb-4">
                        Menu principal
                    </p>

                    <Link to="/learner/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm">
                        <span>▦</span>
                        Tableau de bord
                    </Link>

                    <Link to="/learner/cours" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>▤</span>
                        Mes cours
                    </Link>

                    <Link to="/learner/sessions-live" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>◉</span>
                        Sessions Live
                    </Link>

                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold px-3 pt-7 mb-4">
                        Mon compte
                    </p>

                    <Link to="/learner/profil" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>♙</span>
                        Mon profil
                    </Link>

                    <Link to="/learner/parametres" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>⚙</span>
                        Paramètres
                    </Link>

                </nav>

                <div className="p-4 border-t border-slate-800">
                    <Link to="/connexion" className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-slate-800 transition text-sm font-semibold">
                        <span>↪</span>
                        Déconnexion
                    </Link>
                </div>

            </aside>

            {/* MAIN */}
            <div className="flex-1 lg:ml-64 min-w-0">

                {/* TOPBAR */}
                <header className="bg-white border-b border-slate-200 sticky top-0 z-20">

                    <div className="px-5 md:px-8 py-4 flex items-center justify-between">

                        <div>
                            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                                Espace apprenant
                            </p>

                            <h1 className="text-lg md:text-xl font-extrabold text-slate-900">
                                Tableau de bord
                            </h1>
                        </div>

                        <div className="flex items-center gap-4">

                            <Link to="/catalogue" className="hidden sm:inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-100 transition">
                                <span>＋</span>
                                Découvrir les cours
                            </Link>

                            <Link to="/learner/profil" className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                                A
                            </Link>

                        </div>

                    </div>

                </header>

                {/* CONTENT */}
                <main className="p-5 md:p-8 max-w-7xl mx-auto">

                    {/* WELCOME */}
                    <section className="bg-gradient-to-r from-indigo-700 to-violet-700 rounded-3xl p-7 md:p-10 text-white relative overflow-hidden mb-8">

                        <div className="absolute w-72 h-72 bg-white/10 rounded-full -right-20 -top-32"></div>
                        <div className="absolute w-56 h-56 bg-white/10 rounded-full -right-10 -bottom-40"></div>

                        <div className="relative z-10 max-w-2xl">

                            <span className="text-indigo-200 text-xs font-bold uppercase tracking-widest">
                                Bienvenue sur votre espace
                            </span>

                            <h2 className="text-3xl md:text-4xl font-extrabold mt-4 mb-4">
                                Bonjour, Amadou ! 👋
                            </h2>

                            <p className="text-indigo-100 leading-7 mb-7">
                                Prêt à poursuivre votre apprentissage ?
                                Retrouvez vos formations et découvrez de nouvelles
                                opportunités pour développer vos compétences.
                            </p>

                            <Link to="/learner/cours" className="inline-flex items-center gap-3 bg-white text-indigo-700 px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-indigo-50 transition">
                                Continuer mon apprentissage
                                <span>→</span>
                            </Link>

                        </div>

                    </section>

                    {/* STATISTICS */}
                    <section className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

                        <div className="bg-white border border-slate-200 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-5">
                                <span className="text-sm text-slate-500 font-semibold">Cours inscrits</span>
                                <span className="w-11 h-11 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl">▤</span>
                            </div>

                            <p className="text-3xl font-extrabold text-slate-900">04</p>
                            <p className="text-xs text-slate-400 mt-2">Formations dans votre espace</p>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-5">
                                <span className="text-sm text-slate-500 font-semibold">Cours disponibles</span>
                                <span className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-xl">✓</span>
                            </div>

                            <p className="text-3xl font-extrabold text-slate-900">12</p>
                            <p className="text-xs text-slate-400 mt-2">Dans le catalogue public</p>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-5">
                                <span className="text-sm text-slate-500 font-semibold">Sessions Live</span>
                                <span className="w-11 h-11 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center text-xl">◉</span>
                            </div>

                            <p className="text-3xl font-extrabold text-slate-900">02</p>
                            <p className="text-xs text-slate-400 mt-2">Exemples de sessions à venir</p>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-5">
                                <span className="text-sm text-slate-500 font-semibold">Leçons consultées</span>
                                <span className="w-11 h-11 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-xl">▣</span>
                            </div>

                            <p className="text-3xl font-extrabold text-slate-900">08</p>
                            <p className="text-xs text-slate-400 mt-2">Exemple d'activité pédagogique</p>
                        </div>

                    </section>

                    {/* MY COURSES */}
                    <section className="mb-10">

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

                            <div>
                                <h2 className="text-xl font-extrabold text-slate-900">
                                    Reprendre mes cours
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Retrouvez les formations auxquelles vous êtes inscrit.
                                </p>
                            </div>

                            <Link to="/learner/cours" className="text-sm text-indigo-600 font-bold hover:text-indigo-800">
                                Voir tous mes cours →
                            </Link>

                        </div>

                        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

                            {/* COURSE 1 */}
                            <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition">

                                <div className="h-44 relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
                                        alt="Ordinateur et programmation"
                                        className="w-full h-full object-cover"
                                    />

                                    <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                                        Développement
                                    </span>
                                </div>

                                <div className="p-5">

                                    <p className="text-xs text-slate-400 font-semibold mb-2">
                                        PAR FATOU NDIAYE
                                    </p>

                                    <h3 className="font-extrabold text-slate-900 text-lg mb-3">
                                        Introduction au développement web
                                    </h3>

                                    <p className="text-sm text-slate-500 leading-6 mb-5">
                                        Découvrez les bases du HTML, du CSS et de la création de pages web.
                                    </p>

                                    <Link to="/learner/apprentissage" className="block text-center bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3 font-bold text-sm transition">
                                        Accéder au cours
                                    </Link>

                                </div>

                            </article>

                            {/* COURSE 2 */}
                            <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition">

                                <div className="h-44 relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800"
                                        alt="Travail sur ordinateur"
                                        className="w-full h-full object-cover"
                                    />

                                    <span className="absolute top-4 left-4 bg-violet-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                                        Gestion
                                    </span>
                                </div>

                                <div className="p-5">

                                    <p className="text-xs text-slate-400 font-semibold mb-2">
                                        PAR IBRAHIMA FALL
                                    </p>

                                    <h3 className="font-extrabold text-slate-900 text-lg mb-3">
                                        Gestion de projet numérique
                                    </h3>

                                    <p className="text-sm text-slate-500 leading-6 mb-5">
                                        Apprenez à organiser, planifier et suivre un projet numérique.
                                    </p>

                                    <Link to="/learner/apprentissage" className="block text-center bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3 font-bold text-sm transition">
                                        Accéder au cours
                                    </Link>

                                </div>

                            </article>

                            {/* COURSE 3 */}
                            <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition">

                                <div className="h-44 relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800"
                                        alt="Analyse de données"
                                        className="w-full h-full object-cover"
                                    />

                                    <span className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                                        Bureautique
                                    </span>
                                </div>

                                <div className="p-5">

                                    <p className="text-xs text-slate-400 font-semibold mb-2">
                                        PAR MARIAMA SOW
                                    </p>

                                    <h3 className="font-extrabold text-slate-900 text-lg mb-3">
                                        Maîtriser les outils bureautiques
                                    </h3>

                                    <p className="text-sm text-slate-500 leading-6 mb-5">
                                        Développez vos compétences avec les outils de productivité.
                                    </p>

                                    <Link to="/learner/apprentissage" className="block text-center bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3 font-bold text-sm transition">
                                        Accéder au cours
                                    </Link>

                                </div>

                            </article>

                        </div>

                    </section>

                    {/* LOWER SECTION */}
                    <section className="grid xl:grid-cols-3 gap-6 mb-10">

                        {/* LIVE SESSIONS */}
                        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6">

                            <div className="flex items-center justify-between mb-6">

                                <div>
                                    <h2 className="text-xl font-extrabold text-slate-900">
                                        Prochaines sessions Live
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Vos rendez-vous d'apprentissage.
                                    </p>
                                </div>

                                <Link to="/learner/sessions-live" className="text-sm font-bold text-indigo-600 hover:text-indigo-800">
                                    Tout voir →
                                </Link>

                            </div>

                            <div className="space-y-4">

                                <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-slate-50 rounded-xl">

                                    <div className="w-16 h-16 bg-indigo-100 rounded-xl flex flex-col items-center justify-center shrink-0">
                                        <span className="text-xs text-indigo-600 font-bold">DÉC.</span>
                                        <span className="text-xl text-indigo-700 font-extrabold">05</span>
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-bold text-slate-900">
                                            Les fondamentaux de JavaScript
                                        </h3>

                                        <p className="text-xs text-slate-500 mt-2">
                                            Avec Fatou Ndiaye · 10h00
                                        </p>
                                    </div>

                                    <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-3 py-2 rounded-lg">
                                        À venir
                                    </span>

                                </div>

                                <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-slate-50 rounded-xl">

                                    <div className="w-16 h-16 bg-violet-100 rounded-xl flex flex-col items-center justify-center shrink-0">
                                        <span className="text-xs text-violet-600 font-bold">DÉC.</span>
                                        <span className="text-xl text-violet-700 font-extrabold">08</span>
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-bold text-slate-900">
                                            Organiser son premier projet web
                                        </h3>

                                        <p className="text-xs text-slate-500 mt-2">
                                            Avec Ibrahima Fall · 15h00
                                        </p>
                                    </div>

                                    <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-3 py-2 rounded-lg">
                                        À venir
                                    </span>

                                </div>

                            </div>

                        </div>

                        {/* QUICK LINKS */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-6">

                            <h2 className="text-xl font-extrabold text-slate-900 mb-2">
                                Accès rapides
                            </h2>

                            <p className="text-sm text-slate-500 mb-6">
                                Retrouvez facilement vos fonctionnalités.
                            </p>

                            <div className="space-y-3">

                                <Link to="/catalogue" className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition">
                                    <span className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-lg">▤</span>

                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Catalogue des cours</p>
                                        <p className="text-xs text-slate-400 mt-1">Découvrir les formations</p>
                                    </div>

                                </Link>

                                <Link to="/learner/profil" className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition">
                                    <span className="w-10 h-10 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center text-lg">♙</span>

                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Mon profil</p>
                                        <p className="text-xs text-slate-400 mt-1">Consulter mes informations</p>
                                    </div>

                                </Link>

                                <Link to="/learner/parametres" className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition">
                                    <span className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center text-lg">⚙</span>

                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Paramètres</p>
                                        <p className="text-xs text-slate-400 mt-1">Gérer mon compte</p>
                                    </div>

                                </Link>

                            </div>

                        </div>

                    </section>

                    {/* INFORMATION */}
                    <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 flex items-start gap-4">

                        <span className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center shrink-0 text-lg">
                            i
                        </span>

                        <div>
                            <h3 className="font-bold text-indigo-900 mb-1">
                                À propos des données affichées
                            </h3>

                            <p className="text-sm text-indigo-800 leading-6">
                                Ce tableau de bord contient des données fictives pour illustrer
                                l'interface. Dans la version connectée, les cours inscrits
                                proviendront de la table des inscriptions, et les informations
                                personnelles de la table des utilisateurs. Les statistiques
                                de progression et les sessions Live nécessiteront des données
                                supplémentaires côté backend.
                            </p>
                        </div>

                    </div>

                </main>

                {/* FOOTER */}
                <footer className="border-t border-slate-200 bg-white px-5 md:px-8 py-5">

                    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-3 text-xs text-slate-400">

                        <p>© 2026 GaydèleLearning. Tous droits réservés.</p>

                        <p>Espace apprenant · Apprendre à votre rythme.</p>

                    </div>

                </footer>

            </div>

        </div>
    )
}

export default Learner
