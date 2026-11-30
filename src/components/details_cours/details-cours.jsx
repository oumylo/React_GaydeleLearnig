
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { getCourseDetails } from "../../services/courseService"

function DetailsCours() {
    const { id } = useParams()

    const [course, setCourse] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchCourse() {
            try {
                setLoading(true)
                setError('')

                const data = await getCourseDetails(id)
                setCourse(data)
            } catch (error) {
                console.error("Erreur chargement du cours :", error)
                setError(error.message || "Impossible de charger ce cours.")
            } finally {
                setLoading(false)
            }
        }

        fetchCourse()
    }, [id])

    if (loading) {
        return (
            <p className="py-20 text-center text-slate-500">
                Chargement du cours...
            </p>
        )
    }

    if (error || !course) {
        return (
            <p className="py-20 text-center text-red-600">
                {error || "Cours introuvable."}
            </p>
        )
    }

    const totalLessons = course.modules?.reduce(
        (total, module) => total + (module.lessons?.length || 0),
        0
    ) || 0

    return (
        <main className="bg-slate-50 text-slate-800">
            <div className="max-w-7xl mx-auto px-6 py-10">

                {/* Fil d'Ariane */}
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
                    <Link to="/" className="hover:text-indigo-600">
                        Accueil
                    </Link>

                    <span>/</span>

                    <Link to="/catalogue" className="hover:text-indigo-600">
                        Catalogue
                    </Link>

                    <span>/</span>

                    <span className="text-indigo-600 font-medium">
                        Détails du cours
                    </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* Contenu principal */}
                    <div className="lg:col-span-2">

                        {/* Image du cours */}
                        <div className="h-72 md:h-96 rounded-2xl overflow-hidden mb-8">
                            <img
                                src={course.photo || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85"}
                                alt={course.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Informations du cours */}
                        <div className="mb-8">

                            <div className="flex items-center gap-3 mb-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    course.status === 'published'
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-yellow-100 text-yellow-700'
                                }`}>
                                    {course.status === 'published' ? 'Publié' : course.status}
                                </span>

                                <span className="text-sm text-slate-500">
                                    Créé le {course.createdAt
                                        ? new Date(course.createdAt).toLocaleDateString('fr-FR')
                                        : 'Date indisponible'}
                                </span>
                            </div>

                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-5">
                                {course.title}
                            </h1>

                            <p className="text-slate-600 leading-8">
                                {course.description || "Aucune description disponible pour cette formation."}
                            </p>
                        </div>

                        {/* Informations sur l'enseignant */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-10">
                            <h2 className="text-xl font-bold text-slate-900 mb-5">
                                Votre enseignant
                            </h2>

                            <div className="flex items-center gap-4">
                                <img
                                    src="https://ui-avatars.com/api/?name=Enseignant&background=6366f1&color=fff"
                                    alt="Enseignant"
                                    className="w-16 h-16 rounded-full object-cover"
                                />

                                <div>
                                    <h3 className="font-bold text-slate-900">
                                        {course.creator?.name || "Enseignant"}
                                    </h3>

                                    <p className="text-sm text-slate-500">
                                        Enseignant
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Programme du cours */}
                        <div className="mb-10">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-slate-900">
                                    Programme du cours
                                </h2>

                                <span className="text-sm text-slate-500">
                                    {course.modules?.length || 0} modules · {totalLessons} leçons
                                </span>
                            </div>

                            {course.modules?.length > 0 ? (
                                <div className="space-y-4">
                                    {course.modules.map((module, index) => (
                                        <div
                                            key={module.id}
                                            className="bg-white rounded-xl border border-slate-200 p-5"
                                        >
                                            <div className="flex items-center justify-between gap-4 mb-4">
                                                <div className="flex items-center gap-4">
                                                    <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 font-bold">
                                                        {String(index + 1).padStart(2, '0')}
                                                    </span>

                                                    <div>
                                                        <h3 className="font-bold text-slate-900">
                                                            {module.title}
                                                        </h3>

                                                        <p className="text-sm text-slate-500">
                                                            {module.lessons?.length || 0} leçons
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {module.lessons?.length > 0 ? (
                                                <div className="border-t border-slate-100 pt-3 space-y-3">
                                                    {module.lessons.map((lesson) => (
                                                        <div
                                                            key={lesson.id}
                                                            className="flex items-center gap-3 text-sm text-slate-600"
                                                        >
                                                            <span className="text-indigo-600">
                                                                ▶
                                                            </span>

                                                            <span>{lesson.title}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-sm text-slate-400 border-t border-slate-100 pt-3">
                                                    Aucune leçon disponible dans ce module.
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
                                    <p className="text-slate-500">
                                        Aucun module disponible pour ce cours.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Barre latérale */}
                    
{/* SIDEBAR */}
<aside className="lg:col-span-1">

    <div className="bg-white border border-slate-200 rounded-3xl p-7 sticky top-28">

        <div className="mb-6">
            <span className="inline-flex items-center gap-2 text-emerald-600 text-xs font-bold bg-emerald-50 px-3 py-2 rounded-full">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                Formation disponible
            </span>
        </div>

        <h2 className="text-xl font-extrabold text-slate-900 mb-2">
            Prêt à commencer ?
        </h2>

        <p className="text-sm text-slate-500 leading-6 mb-7">
            Connectez-vous à votre compte pour accéder à cette formation
            et commencer votre apprentissage.
        </p>

        <Link
            to="/connexion"
            className="block text-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition mb-4"
        >
            S'inscrire au cours
        </Link>

        <Link
            to="/inscription"
            className="block text-center border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 text-slate-700 font-bold py-4 rounded-xl transition"
        >
            Créer un compte
        </Link>

        <div className="border-t border-slate-100 my-7"></div>

        <h3 className="font-bold text-slate-900 mb-5">
            Informations du cours
        </h3>

        <div className="space-y-4 text-sm">

            <div className="flex justify-between gap-3">
                <span className="text-slate-500">Enseignant</span>
                <span className="font-semibold text-slate-800">
                    {course.creator?.name || "Non renseigné"}
                </span>
            </div>

            <div className="flex justify-between gap-3">
                <span className="text-slate-500">Statut</span>
                <span className="font-semibold text-emerald-600">
                    {course.status === 'published' ? 'Publié' : course.status}
                </span>
            </div>

            <div className="flex justify-between gap-3">
                <span className="text-slate-500">Modules</span>
                <span className="font-semibold text-slate-800">
                    {course.modules?.length || 0}
                </span>
            </div>

            <div className="flex justify-between gap-3">
                <span className="text-slate-500">Leçons</span>
                <span className="font-semibold text-slate-800">
                    {totalLessons}
                </span>
            </div>

        </div>

    

    </div>

</aside>


                </div>
            </div>
        </main>
    )
}

export default DetailsCours
