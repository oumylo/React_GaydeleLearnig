
import { useEffect, useState } from "react"
import { Link } from "react-router"
import { getCourses } from "../../services/courseService"

function Catalogue() {
    const [courses, setCourses] = useState([])
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [pagination, setPagination] = useState({})

    useEffect(() => {
        async function fetchCourses() {
            try {
                setLoading(true)
                setError('')

                const data = await getCourses(currentPage)

                setCourses(data.courses)
                setPagination(data.extra)

            } catch (error) {
    console.error("Erreur chargement des cours :", error)
    console.log("Réponse du serveur :", error.response?.data)
    console.log("URL appelée :", error.config?.baseURL, error.config?.url)

    setError(
        error.response?.data?.message ||
        error.message ||
        "Impossible de charger les cours."
    )
} finally {
                setLoading(false)
            }
        }

        fetchCourses()
    }, [currentPage])

    const filteredCourses = courses.filter((course) =>
        course.title?.toLowerCase().includes(search.toLowerCase()) ||
        course.description?.toLowerCase().includes(search.toLowerCase()) ||
        course.creator?.name?.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <main className="min-h-screen bg-slate-50 text-slate-800">

            {/* TITRE ET STATISTIQUE */}
            <div className="mx-auto max-w-7xl px-6 py-16">

                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                    <div>
                        <p className="text-sm font-extrabold uppercase tracking-widest text-indigo-600">
                            Toutes les formations
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold">
                            Trouvez votre prochain cours
                        </h2>

                        <p className="mt-3 text-sm text-slate-500">
                            Découvrez les formations actuellement publiées.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50 px-6 py-4">
                        <p className="text-2xl font-extrabold text-indigo-700">
                            {pagination.total || 0}
                        </p>

                        <p className="text-xs font-semibold text-slate-500">
                            Cours publiés
                        </p>
                    </div>

                </div>

                {/* RECHERCHE ET FILTRES */}
                <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="grid gap-4 lg:grid-cols-4">

                        <div className="lg:col-span-2">
                            <label className="mb-2 block text-sm font-bold">
                                Rechercher une formation
                            </label>

                            <div className="flex items-center rounded-xl border border-slate-200 px-4">
                                <span className="mr-3 text-slate-400">
                                    🔎
                                </span>

                                <input
                                    type="search"
                                    placeholder="Ex. Développement web..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full border-0 py-3 text-sm outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold">
                                Enseignant
                            </label>

                            <select className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500">
                                <option value="">
                                    Tous les enseignants
                                </option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold">
                                Trier par
                            </label>

                            <select className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500">
                                <option>Plus récents</option>
                                <option>Plus anciens</option>
                                <option>Ordre alphabétique</option>
                            </select>
                        </div>

                    </div>

                </section>

                {/* RÉSULTATS */}
                <div className="mb-7 flex items-center justify-between">
                    <p className="text-sm text-slate-500">
                        Affichage de <strong className="text-slate-800">{filteredCourses.length} formations</strong>
                    </p>

                    <span className="text-xs font-semibold text-emerald-700">
                        ● Formations publiées
                    </span>
                </div>

                {/* CHARGEMENT */}
                {loading && (
                    <p className="py-8 text-center text-sm text-slate-500">
                        Chargement des formations...
                    </p>
                )}

                {/* ERREUR */}
                {!loading && error && (
                    <p className="py-8 text-center text-sm text-red-600">
                        {error}
                    </p>
                )}

                {/* GRILLE DES COURS */}
                {!loading && !error && (
                    <>
                        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

                            {filteredCourses.map((course) => (
                                <article
                                    key={course.id}
                                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <img
                                        src={course.photo}
                                        alt={course.title}
                                        className="h-52 w-full object-cover"
                                    />

                                    <div className="p-6">
                                        <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                                            {course.creator?.name || "Enseignant"}
                                        </p>

                                        <h3 className="mt-3 text-xl font-extrabold">
                                            {course.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-6 text-slate-500">
                                            {course.description}
                                        </p>

                                        <div className="mt-6 flex items-center justify-between border-t pt-5">
                                            <span className="text-xs font-medium text-green-600">
                                                Publié
                                            </span>

                                            <Link
                                                to={`/details-cours/${course.id}`}
                                                className="text-sm font-bold text-indigo-600"
                                            >
                                                Voir le cours →
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}

                        </div>

                        {filteredCourses.length === 0 && (
                            <p className="py-8 text-center text-sm text-slate-500">
                                Aucun cours trouvé.
                            </p>
                        )}

                        {/* PAGINATION */}
                        {pagination.totalPage > 1 && (
                            <div className="mt-14 flex flex-wrap items-center justify-center gap-2">

                                <button
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-400 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Précédent
                                </button>

                                {Array.from(
                                    { length: pagination.totalPage },
                                    (_, index) => index + 1
                                ).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`rounded-xl px-4 py-3 text-sm font-bold ${
                                            currentPage === page
                                                ? 'bg-indigo-600 text-white'
                                                : 'border border-slate-200 bg-white hover:bg-indigo-50'
                                        }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage === pagination.totalPage}
                                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Suivant →
                                </button>

                            </div>
                        )}
                    </>
                )}

                <p className="mt-8 text-center text-xs text-slate-400">
                    Les formations affichées proviennent de notre catalogue.
                </p>

            </div>
        </main>
    )
}

export default Catalogue
