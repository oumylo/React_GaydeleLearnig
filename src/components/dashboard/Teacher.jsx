
import { Link } from 'react-router'

function Teacher() {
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
                        <div className="w-11 h-11 bg-violet-500 rounded-full flex items-center justify-center font-bold">
                            MD
                        </div>

                        <div>
                            <p className="font-bold text-sm">Moussa Diop</p>
                            <p className="text-xs text-violet-300">Enseignant</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">

                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold px-3 mb-4">
                        Gestion pédagogique
                    </p>

                    <Link to="/teacher/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm">
                        <span>▦</span>
                        Tableau de bord
                    </Link>

                    <Link to="/teacher/cours" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>▤</span>
                        Mes cours
                    </Link>

                    <Link to="/teacher/creer-cours" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>＋</span>
                        Créer un cours
                    </Link>

                    <Link to="/teacher/apprenants" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>♙</span>
                        Mes apprenants
                    </Link>

                    <Link to="/teacher/sessions-live" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>◉</span>
                        Sessions Live
                    </Link>

                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold px-3 pt-7 mb-4">
                        Mon compte
                    </p>

                    <Link to="/teacher/profil" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>♙</span>
                        Mon profil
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

                    <div className="px-5 md:px-8 py-4 flex items-center justify-between gap-4">

                        <div>
                            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                                Espace enseignant
                            </p>

                            <h1 className="text-lg md:text-xl font-extrabold text-slate-900">
                                Tableau de bord
                            </h1>
                        </div>

                        <div className="flex items-center gap-3">

                            <Link to="/teacher/creer-cours" className="hidden sm:inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition">
                                <span>＋</span>
                                Nouveau cours
                            </Link>

                            <Link to="/teacher/profil" className="w-10 h-10 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-extrabold text-sm">
                                MD
                            </Link>

                        </div>

                    </div>

                </header>

                {/* CONTENT */}
                <main className="p-5 md:p-8 max-w-7xl mx-auto">

                    {/* WELCOME */}
                    <section className="bg-gradient-to-r from-indigo-700 to-violet-700 rounded-2xl p-6 md:p-8 text-white mb-8 relative overflow-hidden">

                        <div className="absolute w-64 h-64 border border-white/10 rounded-full -right-16 -top-28"></div>
                        <div className="absolute w-44 h-44 border border-white/10 rounded-full right-32 -bottom-24"></div>

                        <div className="relative z-10 max-w-2xl">

                            <p className="text-indigo-200 text-sm font-semibold mb-3">
                                BIENVENUE DANS VOTRE ESPACE
                            </p>

                            <h2 className="text-2xl md:text-3xl font-extrabold mb-3">
                                Bonjour Moussa !
                            </h2>

                            <p className="text-indigo-100 text-sm md:text-base leading-7 mb-6">
                                Retrouvez ici vos formations, suivez les inscriptions de vos apprenants
                                et gérez vos contenus pédagogiques depuis un seul espace.
                            </p>

                            <Link to="/teacher/creer-cours" className="inline-flex items-center gap-2 bg-white text-indigo-700 hover:bg-indigo-50 px-5 py-3 rounded-xl text-sm font-bold transition">
                                Créer une formation
                                <span>→</span>
                            </Link>

                        </div>

                    </section>

                    {/* STATISTICS */}
                    <section className="mb-9">

                        <div className="flex items-center justify-between mb-5">
                            <div>
                                <h2 className="text-lg font-extrabold text-slate-900">
                                    Vue d'ensemble
                                </h2>

                                <p className="text-xs text-slate-400 mt-1">
                                    Quelques indicateurs de votre activité pédagogique.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                            <div className="bg-white border border-slate-200 rounded-2xl p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="w-11 h-11 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl">
                                        ▤
                                    </span>
                                    <span className="text-xs font-semibold text-slate-400">Tous les cours</span>
                                </div>

                                <p className="text-3xl font-extrabold text-slate-900">08</p>
                                <p className="text-sm text-slate-500 mt-1">Cours créés</p>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-2xl p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-xl">
                                        ✓
                                    </span>
                                    <span className="text-xs font-semibold text-slate-400">Disponibles</span>
                                </div>

                                <p className="text-3xl font-extrabold text-slate-900">05</p>
                                <p className="text-sm text-slate-500 mt-1">Cours publiés</p>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-2xl p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="w-11 h-11 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-xl">
                                        ◷
                                    </span>
                                    <span className="text-xs font-semibold text-slate-400">En préparation</span>
                                </div>

                                <p className="text-3xl font-extrabold text-slate-900">03</p>
                                <p className="text-sm text-slate-500 mt-1">Cours brouillons</p>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-2xl p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="w-11 h-11 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center text-xl">
                                        ♙
                                    </span>
                                    <span className="text-xs font-semibold text-slate-400">Inscriptions</span>
                                </div>

                                <p className="text-3xl font-extrabold text-slate-900">124</p>
                                <p className="text-sm text-slate-500 mt-1">Apprenants inscrits</p>
                            </div>

                        </div>

                    </section>

                    {/* COURSES AND ACTIVITY */}
                    <div className="grid xl:grid-cols-3 gap-7">

                        {/* COURSES */}
                        <section className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden">

                            <div className="p-6 border-b border-slate-200 flex items-center justify-between gap-4">

                                <div>
                                    <h2 className="font-extrabold text-slate-900">
                                        Mes derniers cours
                                    </h2>

                                    <p className="text-xs text-slate-400 mt-1">
                                        Aperçu de vos formations récentes.
                                    </p>
                                </div>

                                <Link to="/teacher/cours" className="text-sm font-bold text-indigo-600 hover:text-indigo-800 whitespace-nowrap">
                                    Tout voir →
                                </Link>

                            </div>

                            <div className="divide-y divide-slate-100">

                                {/* COURSE 1 */}
                                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">

                                    <div className="w-full sm:w-24 h-20 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center text-white text-2xl shrink-0">
                                        💻
                                    </div>

                                    <div className="flex-1 min-w-0">

                                        <h3 className="font-bold text-slate-900 mb-1">
                                            Développement Web avec HTML et CSS
                                        </h3>

                                        <p className="text-xs text-slate-400">
                                            Créé le 10 novembre 2026
                                        </p>

                                        <div className="flex items-center gap-3 mt-3">
                                            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                                                Publié
                                            </span>

                                            <span className="text-xs text-slate-400">
                                                48 inscriptions
                                            </span>
                                        </div>

                                    </div>

                                    <Link to="/teacher/cours" className="text-sm font-bold text-indigo-600 hover:text-indigo-800">
                                        Gérer →
                                    </Link>

                                </div>

                                {/* COURSE 2 */}
                                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">

                                    <div className="w-full sm:w-24 h-20 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-white text-2xl shrink-0">
                                        📊
                                    </div>

                                    <div className="flex-1 min-w-0">

                                        <h3 className="font-bold text-slate-900 mb-1">
                                            Introduction à la gestion de projet
                                        </h3>

                                        <p className="text-xs text-slate-400">
                                            Créé le 08 novembre 2026
                                        </p>

                                        <div className="flex items-center gap-3 mt-3">
                                            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                                                Publié
                                            </span>

                                            <span className="text-xs text-slate-400">
                                                36 inscriptions
                                            </span>
                                        </div>

                                    </div>

                                    <Link to="/teacher/cours" className="text-sm font-bold text-indigo-600 hover:text-indigo-800">
                                        Gérer →
                                    </Link>

                                </div>

                                {/* COURSE 3 */}
                                <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">

                                    <div className="w-full sm:w-24 h-20 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-white text-2xl shrink-0">
                                        📱
                                    </div>

                                    <div className="flex-1 min-w-0">

                                        <h3 className="font-bold text-slate-900 mb-1">
                                            Initiation au développement mobile
                                        </h3>

                                        <p className="text-xs text-slate-400">
                                            Créé le 05 novembre 2026
                                        </p>

                                        <div className="flex items-center gap-3 mt-3">
                                            <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                                                Brouillon
                                            </span>

                                            <span className="text-xs text-slate-400">
                                                Non publié
                                            </span>
                                        </div>

                                    </div>

                                    <Link to="/teacher/cours" className="text-sm font-bold text-indigo-600 hover:text-indigo-800">
                                        Modifier →
                                    </Link>

                                </div>

                            </div>

                            <div className="p-5 border-t border-slate-100">
                                <Link to="/teacher/cours" className="block text-center text-sm font-bold text-indigo-600 hover:text-indigo-800">
                                    Accéder à tous mes cours →
                                </Link>
                            </div>

                        </section>

                        {/* QUICK ACTIONS */}
                        <aside className="space-y-6">

                            <section className="bg-white border border-slate-200 rounded-2xl p-6">

                                <h2 className="font-extrabold text-slate-900 mb-2">
                                    Actions rapides
                                </h2>

                                <p className="text-xs text-slate-400 mb-5">
                                    Accédez rapidement aux principales fonctionnalités.
                                </p>

                                <div className="space-y-3">

                                    <Link to="/teacher/creer-cours" className="flex items-center gap-3 p-4 border border-slate-100 rounded-xl hover:border-indigo-200 hover:bg-indigo-50 transition">

                                        <span className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center text-lg">
                                            ＋
                                        </span>

                                        <div>
                                            <p className="text-sm font-bold text-slate-800">Créer un cours</p>
                                            <p className="text-xs text-slate-400">Nouvelle formation</p>
                                        </div>

                                    </Link>

                                    <Link to="/teacher/apprenants" className="flex items-center gap-3 p-4 border border-slate-100 rounded-xl hover:border-indigo-200 hover:bg-indigo-50 transition">

                                        <span className="w-10 h-10 bg-violet-100 text-violet-700 rounded-xl flex items-center justify-center text-lg">
                                            ♙
                                        </span>

                                        <div>
                                            <p className="text-sm font-bold text-slate-800">Mes apprenants</p>
                                            <p className="text-xs text-slate-400">Consulter les inscriptions</p>
                                        </div>

                                    </Link>

                                    <Link to="/teacher/sessions-live" className="flex items-center gap-3 p-4 border border-slate-100 rounded-xl hover:border-indigo-200 hover:bg-indigo-50 transition">

                                        <span className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center text-lg">
                                            ◉
                                        </span>

                                        <div>
                                            <p className="text-sm font-bold text-slate-800">Sessions Live</p>
                                            <p className="text-xs text-slate-400">Voir les sessions</p>
                                        </div>

                                    </Link>

                                </div>

                            </section>

                            {/* PROFILE CARD */}
                            <section className="bg-white border border-slate-200 rounded-2xl p-6">

                                <h2 className="font-extrabold text-slate-900 mb-4">
                                    Mon compte
                                </h2>

                                <div className="flex items-center gap-3 mb-5">

                                    <div className="w-12 h-12 bg-violet-100 text-violet-700 rounded-full flex items-center justify-center font-extrabold">
                                        MD
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-slate-900">
                                            Moussa Diop
                                        </p>

                                        <p className="text-xs text-slate-400">
                                            Enseignant
                                        </p>
                                    </div>

                                </div>

                                <Link to="/teacher/profil" className="block text-center border border-slate-200 hover:bg-slate-50 rounded-xl py-3 text-sm font-bold text-slate-700 transition">
                                    Gérer mon profil
                                </Link>

                            </section>

                        </aside>

                    </div>

                    {/* RECENT ENROLLMENTS */}
                    <section className="mt-8 bg-white border border-slate-200 rounded-2xl overflow-hidden">

                        <div className="p-6 border-b border-slate-200 flex items-center justify-between gap-4">

                            <div>
                                <h2 className="font-extrabold text-slate-900">
                                    Inscriptions récentes
                                </h2>

                                <p className="text-xs text-slate-400 mt-1">
                                    Quelques inscriptions à vos formations.
                                </p>
                            </div>

                            <Link to="/teacher/apprenants" className="text-sm font-bold text-indigo-600 hover:text-indigo-800 whitespace-nowrap">
                                Voir tout →
                            </Link>

                        </div>

                        <div className="overflow-x-auto">

                            <table className="w-full text-left min-w-[600px]">

                                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400">
                                    <tr>
                                        <th className="px-6 py-4 font-bold">Apprenant</th>
                                        <th className="px-6 py-4 font-bold">Formation</th>
                                        <th className="px-6 py-4 font-bold">Date d'inscription</th>
                                        <th className="px-6 py-4 font-bold">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100 text-sm">

                                    <tr>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-xs">
                                                    FN
                                                </div>
                                                <span className="font-semibold">Fatou Ndiaye</span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-slate-500">
                                            Développement Web
                                        </td>

                                        <td className="px-6 py-4 text-slate-500">
                                            26 novembre 2026
                                        </td>

                                        <td className="px-6 py-4">
                                            <Link to="/teacher/apprenants" className="font-bold text-indigo-600 hover:text-indigo-800">
                                                Consulter
                                            </Link>
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center font-bold text-xs">
                                                    AM
                                                </div>
                                                <span className="font-semibold">Alioune Mbaye</span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-slate-500">
                                            Gestion de projet
                                        </td>

                                        <td className="px-6 py-4 text-slate-500">
                                            25 novembre 2026
                                        </td>

                                        <td className="px-6 py-4">
                                            <Link to="/teacher/apprenants" className="font-bold text-indigo-600 hover:text-indigo-800">
                                                Consulter
                                            </Link>
                                        </td>
                                    </tr>

                                    <tr>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-xs">
                                                    SD
                                                </div>
                                                <span className="font-semibold">Sokhna Diouf</span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-slate-500">
                                            Développement Web
                                        </td>

                                        <td className="px-6 py-4 text-slate-500">
                                            24 novembre 2026
                                        </td>

                                        <td className="px-6 py-4">
                                            <Link to="/teacher/apprenants" className="font-bold text-indigo-600 hover:text-indigo-800">
                                                Consulter
                                            </Link>
                                        </td>
                                    </tr>

                                </tbody>

                            </table>

                        </div>

                    </section>

                    {/* NOTICE */}
                    <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-5">

                        <div className="flex items-start gap-4">

                            <span className="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                                !
                            </span>

                            <div>
                                <h3 className="font-bold text-amber-900 mb-2">
                                    Données de démonstration
                                </h3>

                                <p className="text-sm text-amber-800 leading-6">
                                    Les chiffres, cours, inscriptions et activités présentés sont fictifs.
                                    Dans l'application réelle, les cours seront récupérés depuis les tables
                                    <strong> courses</strong>, <strong> modules</strong> et <strong> lessons</strong>,
                                    et les inscriptions depuis <strong> enrollments</strong>. Un enseignant
                                    ne pourra consulter et gérer que ses propres cours et les apprenants
                                    inscrits à ces cours.
                                </p>
                            </div>

                        </div>

                    </div>

                </main>

                {/* FOOTER */}
                <footer className="border-t border-slate-200 bg-white px-5 md:px-8 py-5">

                    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-3 text-xs text-slate-400">

                        <p>© 2026 GaydèleLearning. Tous droits réservés.</p>

                        <p>Espace enseignant · Tableau de bord.</p>

                    </div>

                </footer>

            </div>

        </div>
    )
}

export default Teacher
