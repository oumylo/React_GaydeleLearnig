import { Link } from 'react-router'

function Admin() {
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

                {/* ADMIN IDENTITY */}
                <div className="px-6 py-6 border-b border-slate-800">

                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-3">
                        Administration
                    </p>

                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-rose-500 rounded-full flex items-center justify-center font-bold">
                            AD
                        </div>

                        <div>
                            <p className="font-bold text-sm">Administrateur</p>
                            <p className="text-xs text-rose-300">Accès administrateur</p>
                        </div>
                    </div>

                </div>

                {/* NAVIGATION */}
                <nav className="flex-1 px-4 py-6 space-y-2">

                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold px-3 mb-4">
                        Vue générale
                    </p>

                    <Link to="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm">
                        <span>▦</span>
                        Tableau de bord
                    </Link>

                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold px-3 pt-7 mb-4">
                        Gestion de la plateforme
                    </p>

                    <Link to="/admin/utilisateurs" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>♙</span>
                        Utilisateurs
                    </Link>

                    <Link to="/admin/cours" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>▤</span>
                        Cours
                    </Link>

                    <Link to="/admin/inscriptions" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>▣</span>
                        Inscriptions
                    </Link>

                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold px-3 pt-7 mb-4">
                        Suivi et contrôle
                    </p>

                    <Link to="/admin/audit" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>◷</span>
                        Journal d'audit
                    </Link>

                    <Link to="/admin/sessions" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>◈</span>
                        Sessions utilisateurs
                    </Link>

                    <Link to="/admin/sessions-live" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>◉</span>
                        Sessions Live
                    </Link>

                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold px-3 pt-7 mb-4">
                        Configuration
                    </p>

                    <Link to="/admin/parametres" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition text-sm">
                        <span>⚙</span>
                        Paramètres
                    </Link>

                </nav>

                {/* LOGOUT */}
                <div className="p-4 border-t border-slate-800">
                    <Link to="/connexion" className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-slate-800 transition text-sm font-semibold">
                        <span>↪</span>
                        Déconnexion
                    </Link>
                </div>

            </aside>

            {/* MAIN */}
            <div className="flex-1 lg:ml-64 min-w-0">

                {/* HEADER */}
                <header className="bg-white border-b border-slate-200 sticky top-0 z-20">

                    <div className="px-5 md:px-8 py-4 flex items-center justify-between gap-4">

                        <div>
                            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                                Administration
                            </p>

                            <h1 className="text-lg md:text-xl font-extrabold text-slate-900">
                                Tableau de bord
                            </h1>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="hidden sm:block text-xs text-slate-400">
                                Espace sécurisé
                            </span>

                            <div className="w-10 h-10 bg-rose-100 text-rose-700 rounded-full flex items-center justify-center font-extrabold text-sm">
                                AD
                            </div>
                        </div>

                    </div>

                </header>

                {/* CONTENT */}
                <main className="p-5 md:p-8 max-w-7xl mx-auto">

                    {/* WELCOME */}
                    <section className="mb-8">

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                            <div>
                                <p className="text-sm font-bold text-indigo-600 mb-2">
                                    VUE GLOBALE DE LA PLATEFORME
                                </p>

                                <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
                                    Bienvenue dans l'administration
                                </h2>

                                <p className="text-slate-500 leading-7 max-w-2xl">
                                    Supervisez les utilisateurs, les formations, les inscriptions
                                    et les activités de GaydèleLearning depuis un seul espace.
                                </p>
                            </div>

                            <Link to="/admin/utilisateurs" className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl text-sm font-bold transition">
                                Gérer les utilisateurs →
                            </Link>

                        </div>

                    </section>

                    {/* STATISTICS */}
                    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                        {/* USERS */}
                        <article className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="flex items-center justify-between">
                                <div className="w-11 h-11 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl">
                                    ♙
                                </div>

                                <span className="text-xs text-emerald-600 font-bold">
                                    +12 %
                                </span>
                            </div>

                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-5">
                                Utilisateurs
                            </p>

                            <p className="text-3xl font-extrabold text-slate-900 mt-2">
                                1 248
                            </p>

                            <p className="text-xs text-slate-400 mt-2">
                                Tous les rôles confondus
                            </p>

                        </article>

                        {/* COURSES */}
                        <article className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="flex items-center justify-between">
                                <div className="w-11 h-11 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center text-xl">
                                    ▤
                                </div>

                                <span className="text-xs text-emerald-600 font-bold">
                                    +8 %
                                </span>
                            </div>

                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-5">
                                Cours
                            </p>

                            <p className="text-3xl font-extrabold text-slate-900 mt-2">
                                86
                            </p>

                            <p className="text-xs text-slate-400 mt-2">
                                Formations enregistrées
                            </p>

                        </article>

                        {/* ENROLLMENTS */}
                        <article className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="flex items-center justify-between">
                                <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-xl">
                                    ▣
                                </div>

                                <span className="text-xs text-emerald-600 font-bold">
                                    +15 %
                                </span>
                            </div>

                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-5">
                                Inscriptions
                            </p>

                            <p className="text-3xl font-extrabold text-slate-900 mt-2">
                                3 520
                            </p>

                            <p className="text-xs text-slate-400 mt-2">
                                Inscriptions aux cours
                            </p>

                        </article>

                        {/* TEACHERS */}
                        <article className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="flex items-center justify-between">
                                <div className="w-11 h-11 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-xl">
                                    ♧
                                </div>

                                <span className="text-xs text-slate-400 font-bold">
                                    Comptes
                                </span>
                            </div>

                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-5">
                                Enseignants
                            </p>

                            <p className="text-3xl font-extrabold text-slate-900 mt-2">
                                42
                            </p>

                            <p className="text-xs text-slate-400 mt-2">
                                Comptes avec le rôle teacher
                            </p>

                        </article>

                    </section>

                    {/* USERS DISTRIBUTION + COURSE STATUS */}
                    <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

                        {/* USERS */}
                        <article className="bg-white border border-slate-200 rounded-2xl p-6">

                            <div className="flex items-center justify-between mb-6">

                                <div>
                                    <h3 className="font-extrabold text-slate-900">
                                        Répartition des utilisateurs
                                    </h3>

                                    <p className="text-xs text-slate-400 mt-1">
                                        Distribution fictive par rôle.
                                    </p>
                                </div>

                                <Link to="/admin/utilisateurs" className="text-xs font-bold text-indigo-600 hover:text-indigo-800">
                                    Voir tout →
                                </Link>

                            </div>

                            <div className="space-y-5">

                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="font-semibold text-slate-700">Apprenants</span>
                                        <span className="text-slate-500">1 180</span>
                                    </div>

                                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-indigo-600 rounded-full" style={{ width: '94%' }}></div>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="font-semibold text-slate-700">Enseignants</span>
                                        <span className="text-slate-500">42</span>
                                    </div>

                                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-violet-500 rounded-full" style={{ width: '4%' }}></div>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="font-semibold text-slate-700">Administrateurs</span>
                                        <span className="text-slate-500">26</span>
                                    </div>

                                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-amber-500 rounded-full" style={{ width: '2%' }}></div>
                                    </div>
                                </div>

                            </div>

                            <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between">
                                <span className="text-sm text-slate-500">
                                    Total des comptes
                                </span>

                                <span className="font-extrabold text-slate-900">
                                    1 248
                                </span>
                            </div>

                        </article>

                        {/* COURSES */}
                        <article className="bg-white border border-slate-200 rounded-2xl p-6">

                            <div className="flex items-center justify-between mb-6">

                                <div>
                                    <h3 className="font-extrabold text-slate-900">
                                        État des cours
                                    </h3>

                                    <p className="text-xs text-slate-400 mt-1">
                                        Répartition fictive des formations.
                                    </p>
                                </div>

                                <Link to="/admin/cours" className="text-xs font-bold text-indigo-600 hover:text-indigo-800">
                                    Voir tout →
                                </Link>

                            </div>

                            <div className="grid grid-cols-2 gap-4">

                                <div className="bg-emerald-50 rounded-xl p-5">
                                    <p className="text-xs font-bold text-emerald-700">
                                        Publiés
                                    </p>

                                    <p className="text-3xl font-extrabold text-emerald-800 mt-3">
                                        64
                                    </p>

                                    <p className="text-xs text-emerald-700 mt-2">
                                        Visibles au public
                                    </p>
                                </div>

                                <div className="bg-amber-50 rounded-xl p-5">
                                    <p className="text-xs font-bold text-amber-700">
                                        Brouillons
                                    </p>

                                    <p className="text-3xl font-extrabold text-amber-800 mt-3">
                                        22
                                    </p>

                                    <p className="text-xs text-amber-700 mt-2">
                                        Non publiés
                                    </p>
                                </div>

                            </div>

                            <div className="mt-5">
                                <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
                                    <span>Progression des publications</span>
                                    <span>74 %</span>
                                </div>

                                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '74%' }}></div>
                                </div>
                            </div>

                        </article>

                    </section>

                    {/* RECENT ACTIVITY + QUICK ACTIONS */}
                    <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

                        {/* RECENT USERS */}
                        <article className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden">

                            <div className="p-6 border-b border-slate-200 flex items-center justify-between">

                                <div>
                                    <h3 className="font-extrabold text-slate-900">
                                        Derniers utilisateurs
                                    </h3>

                                    <p className="text-xs text-slate-400 mt-1">
                                        Exemples de comptes récemment créés.
                                    </p>
                                </div>

                                <Link to="/admin/utilisateurs" className="text-xs font-bold text-indigo-600 hover:text-indigo-800">
                                    Voir tout →
                                </Link>

                            </div>

                            <div className="overflow-x-auto">

                                <table className="w-full text-left">

                                    <thead className="bg-slate-50 text-xs text-slate-400 uppercase tracking-wider">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold">Utilisateur</th>
                                            <th className="px-6 py-4 font-semibold">Rôle</th>
                                            <th className="px-6 py-4 font-semibold">Statut</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-slate-100 text-sm">

                                        <tr>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-xs">
                                                        AF
                                                    </div>

                                                    <div>
                                                        <p className="font-bold text-slate-800">Aminata Fall</p>
                                                        <p className="text-xs text-slate-400">aminata@example.com</p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-bold">
                                                    Apprenant
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="text-emerald-600 font-bold text-xs">
                                                    Actif
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 bg-violet-100 text-violet-700 rounded-full flex items-center justify-center font-bold text-xs">
                                                        SD
                                                    </div>

                                                    <div>
                                                        <p className="font-bold text-slate-800">Samba Diallo</p>
                                                        <p className="text-xs text-slate-400">samba@example.com</p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="bg-violet-50 text-violet-700 px-3 py-1.5 rounded-full text-xs font-bold">
                                                    Enseignant
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="text-emerald-600 font-bold text-xs">
                                                    Actif
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center font-bold text-xs">
                                                        MK
                                                    </div>

                                                    <div>
                                                        <p className="font-bold text-slate-800">Mariam Ka</p>
                                                        <p className="text-xs text-slate-400">mariam@example.com</p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-bold">
                                                    Apprenant
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="text-emerald-600 font-bold text-xs">
                                                    Actif
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 bg-rose-100 text-rose-700 rounded-full flex items-center justify-center font-bold text-xs">
                                                        IB
                                                    </div>

                                                    <div>
                                                        <p className="font-bold text-slate-800">Ibrahima Ba</p>
                                                        <p className="text-xs text-slate-400">ibrahima@example.com</p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-bold">
                                                    Apprenant
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="text-amber-600 font-bold text-xs">
                                                    Inactif
                                                </span>
                                            </td>
                                        </tr>

                                    </tbody>

                                </table>

                            </div>

                        </article>

                        {/* QUICK ACTIONS */}
                        <article className="bg-white border border-slate-200 rounded-2xl p-6">

                            <h3 className="font-extrabold text-slate-900 mb-2">
                                Accès rapides
                            </h3>

                            <p className="text-xs text-slate-400 mb-6">
                                Accédez aux principales fonctionnalités.
                            </p>

                            <div className="space-y-3">

                                <Link to="/admin/utilisateurs" className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-indigo-50 rounded-xl transition">
                                    <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center">
                                        ♙
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Utilisateurs</p>
                                        <p className="text-xs text-slate-400">Gérer les comptes</p>
                                    </div>
                                </Link>

                                <Link to="/admin/cours" className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-indigo-50 rounded-xl transition">
                                    <div className="w-10 h-10 bg-violet-100 text-violet-700 rounded-lg flex items-center justify-center">
                                        ▤
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Cours</p>
                                        <p className="text-xs text-slate-400">Consulter les formations</p>
                                    </div>
                                </Link>

                                <Link to="/admin/inscriptions" className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-indigo-50 rounded-xl transition">
                                    <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-lg flex items-center justify-center">
                                        ▣
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Inscriptions</p>
                                        <p className="text-xs text-slate-400">Suivre les inscriptions</p>
                                    </div>
                                </Link>

                                <Link to="/admin/audit" className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-indigo-50 rounded-xl transition">
                                    <div className="w-10 h-10 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center">
                                        ◷
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Journal d'audit</p>
                                        <p className="text-xs text-slate-400">Consulter les événements</p>
                                    </div>
                                </Link>

                            </div>

                        </article>

                    </section>

                    {/* AUDIT OVERVIEW */}
                    <section className="bg-white border border-slate-200 rounded-2xl p-6 mb-8">

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">

                            <div>
                                <h3 className="font-extrabold text-slate-900">
                                    Activité de sécurité
                                </h3>

                                <p className="text-xs text-slate-400 mt-1">
                                    Aperçu fictif des événements d'audit.
                                </p>
                            </div>

                            <Link to="/admin/audit" className="text-xs font-bold text-indigo-600 hover:text-indigo-800">
                                Consulter le journal →
                            </Link>

                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                            <div className="bg-emerald-50 rounded-xl p-5">
                                <p className="text-xs font-bold text-emerald-700">
                                    Connexions réussies
                                </p>

                                <p className="text-2xl font-extrabold text-emerald-800 mt-3">
                                    856
                                </p>
                            </div>

                            <div className="bg-red-50 rounded-xl p-5">
                                <p className="text-xs font-bold text-red-700">
                                    Connexions échouées
                                </p>

                                <p className="text-2xl font-extrabold text-red-800 mt-3">
                                    23
                                </p>
                            </div>

                            <div className="bg-indigo-50 rounded-xl p-5">
                                <p className="text-xs font-bold text-indigo-700">
                                    Événements enregistrés
                                </p>

                                <p className="text-2xl font-extrabold text-indigo-800 mt-3">
                                    1 024
                                </p>
                            </div>

                        </div>

                    </section>

                    {/* NOTICE */}
                    <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5">

                        <div className="flex items-start gap-4">

                            <div className="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                                !
                            </div>

                            <div>
                                <h3 className="font-bold text-amber-900 mb-2">
                                    Données de démonstration
                                </h3>

                                <p className="text-sm text-amber-800 leading-6">
                                    Les statistiques, utilisateurs et événements affichés sur ce tableau
                                    de bord sont fictifs. Dans la version connectée, les informations
                                    seront récupérées depuis les tables <strong>users</strong>,
                                    <strong>courses</strong>, <strong>enrollments</strong> et
                                    <strong>auth_audit_events</strong>. Les données seront calculées
                                    à partir des enregistrements réels de la plateforme.
                                </p>
                            </div>

                        </div>

                    </section>

                </main>

                {/* FOOTER */}
                <footer className="border-t border-slate-200 bg-white px-5 md:px-8 py-5">

                    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-3 text-xs text-slate-400">

                        <p>© 2026 GaydèleLearning. Tous droits réservés.</p>

                        <p>Espace administrateur · Tableau de bord.</p>

                    </div>

                </footer>

            </div>

        </div>
    )
}

export default Admin