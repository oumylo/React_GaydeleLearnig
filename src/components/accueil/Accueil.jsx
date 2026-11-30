import { useEffect, useState } from "react"
import { Link } from "react-router"
import { getCourses } from "../../services/courseService"

function Accueil() {
    const [courses, setCourses] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchCourses() {
            try {
                const data = await getCourses()

                // L'API renvoie un objet { courses, extra } (comme dans Catalogue),
                // pas directement un tableau
                const list = data.courses || []

                const publishedCourses = list.filter(
                    (course) => course.status === 'published'
                )

                setCourses(publishedCourses.slice(0, 3))
            } catch (error) {
                console.error("Erreur chargement des cours :", error)
                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Impossible de charger les cours."
                )
            }
        }

        fetchCourses()
    }, [])

    return (
        <main className="bg-white text-slate-800">

           
        {/* HERO SECTION */}
            <section className="overflow-hidden bg-slate-950 text-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">

                    {/* TEXTE À GAUCHE */}
                    <div className="min-w-0">
                        <span className="inline-block rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-indigo-200">
                            ✦ L'apprentissage sans limites
                        </span>

                        <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                            Développez vos compétences.
                            <span className="block text-indigo-300">
                                Construisez votre avenir.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                            Découvrez des formations conçues pour vous aider à apprendre,
                            développer de nouvelles compétences et atteindre vos objectifs.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <a href="/catalogue" className="rounded-xl bg-indigo-500 px-7 py-4 font-bold text-white transition hover:bg-indigo-600">
                                Découvrir les cours
                            </a>

                            <a href="/inscription" className="rounded-xl border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-slate-950">
                                Commencer gratuitement
                            </a>
                        </div>

                        {/* STATISTIQUES */}
                        <div className="mt-14 grid grid-cols-3 gap-5">
                            <div>
                                <p className="text-3xl font-extrabold">24+</p>
                                <p className="mt-1 text-sm text-slate-400">Cours publiés</p>
                            </div>

                            <div>
                                <p className="text-3xl font-extrabold">12+</p>
                                <p className="mt-1 text-sm text-slate-400">Enseignants</p>
                            </div>

                            <div>
                                <p className="text-3xl font-extrabold">450+</p>
                                <p className="mt-1 text-sm text-slate-400">Apprenants</p>
                            </div>
                        </div>
                    </div>

                    {/* IMAGE À DROITE */}
                    <div className="relative min-w-0">
                        <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl"></div>

                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85"
                            alt="Étudiants qui apprennent ensemble"
                            className="relative h-[350px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[420px]"
                        />

                        <div className="absolute -bottom-6 left-3 rounded-2xl bg-white p-5 text-slate-900 shadow-xl sm:-left-6">
                            <p className="text-xs font-semibold text-slate-500">
                                Votre progression commence ici
                            </p>
                            <p className="mt-1 text-lg font-extrabold">
                                Apprenez à votre rythme.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

        {/* COURS POPULAIRES */}
            <section className="mx-auto max-w-7xl px-6 py-24">
                <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-sm font-extrabold uppercase tracking-widest text-indigo-600">
                            Notre catalogue
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                            Explorez nos formations
                        </h2>

                        <p className="mt-4 max-w-xl text-slate-500">
                            Découvrez les cours publiés par nos enseignants
                            et développez vos connaissances.
                        </p>
                    </div>

                    <a href="/catalogue" className="font-bold text-indigo-600 hover:text-indigo-800">
                        Voir tous les cours →
                    </a>
                </div>

                    {error && (
                        <p className="mb-6 text-center text-red-600">
                            {error}
                        </p>
                    )}

                    {courses.length === 0 && !error && (
                        <p className="text-center text-slate-500">
                            Aucun cours disponible pour le moment.
                        </p>
                    )}

                <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                
              {courses.map((course) => (
    <article
        key={course.id}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >
        <img
            src={course.photo }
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
               {course.status === 'published' && (
                    <span className="text-xs font-medium text-green-600">
                        Publié
                    </span>
                )}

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
            </section>

            {/* POURQUOI NOUS CHOISIR */}
            <section className="bg-indigo-50 px-6 py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-14 max-w-2xl text-center">
                        <p className="text-sm font-extrabold uppercase tracking-widest text-indigo-600">
                            Pourquoi GaydèleLearning ?
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                            Une plateforme pensée pour apprendre
                        </h2>

                        <p className="mt-4 leading-7 text-slate-600">
                            Tout ce dont vous avez besoin pour découvrir,
                            apprendre et partager des connaissances.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        <div className="rounded-2xl bg-white p-7">
                            <div className="grid h-12 w-12 place-items-center rounded-xl bg-indigo-100 text-2xl">
                                📚
                            </div>

                            <h3 className="mt-5 text-xl font-extrabold">
                                Des cours structurés
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                Consultez des formations organisées en modules
                                et en leçons pour faciliter votre apprentissage.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white p-7">
                            <div className="grid h-12 w-12 place-items-center rounded-xl bg-teal-100 text-2xl">
                                👨‍🏫
                            </div>

                            <h3 className="mt-5 text-xl font-extrabold">
                                Des enseignants
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                Découvrez des contenus pédagogiques proposés
                                par des enseignants.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white p-7">
                            <div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-100 text-2xl">
                                💻
                            </div>

                            <h3 className="mt-5 text-xl font-extrabold">
                                Un accès flexible
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                Retrouvez vos cours depuis votre ordinateur,
                                votre tablette ou votre téléphone.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

       

            {/* NOS VALEURS */}
            <section className="bg-slate-50 px-6 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <p className="text-sm font-extrabold uppercase tracking-widest text-indigo-600">
                            Nos valeurs
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                            Ce qui guide notre approche
                        </h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        <article className="rounded-2xl border border-slate-200 bg-white p-7">
                            <div className="text-3xl">🤝</div>

                            <h3 className="mt-4 text-xl font-extrabold">
                                Partage
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                Favoriser la transmission des connaissances entre
                                enseignants et apprenants.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-slate-200 bg-white p-7">
                            <div className="text-3xl">🚀</div>

                            <h3 className="mt-4 text-xl font-extrabold">
                                Progression
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                Encourager l'apprentissage continu et le développement
                                de nouvelles compétences.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-slate-200 bg-white p-7">
                            <div className="text-3xl">✨</div>

                            <h3 className="mt-4 text-xl font-extrabold">
                                Accessibilité
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                Proposer un environnement simple pour consulter
                                les formations depuis différents appareils.
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            {/* CONTACT */}
            <section id="contact" className="scroll-mt-24 bg-slate-50 px-6 py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-16 max-w-2xl text-center">
                        <span className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-indigo-600">
                            Contact
                        </span>


                    </div>

                    <div className="mx-auto max-w-4xl">
                        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-12">
                            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-100/70 blur-3xl"></div>

                            <div className="relative z-10">
                                <h3 className="text-2xl font-extrabold text-slate-900">
                                    Restons en contact
                                </h3>

                                <p className="mt-4 max-w-2xl leading-7 text-slate-500">
                                    Que vous soyez apprenant ou enseignant, vous pouvez
                                    nous contacter pour obtenir des informations
                                    sur GaydèleLearning.
                                </p>

                                <div className="mt-10 grid gap-5 sm:grid-cols-2">
                                    <div className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5 transition duration-300 hover:border-indigo-200 hover:bg-indigo-50">
                                        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-indigo-600 text-2xl text-white shadow-lg shadow-indigo-600/20 transition group-hover:scale-105">
                                            ✉️
                                        </div>

                                        <div className="min-w-0">
                                            <h4 className="font-extrabold text-slate-900">
                                                Adresse e-mail
                                            </h4>

                                            <p className="mt-1 break-all text-sm text-slate-500">
                                                contact@gaydellelearning.com
                                            </p>
                                        </div>
                                    </div>

                                    <div className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5 transition duration-300 hover:border-indigo-200 hover:bg-indigo-50">
                                        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-indigo-600 text-2xl text-white shadow-lg shadow-indigo-600/20 transition group-hover:scale-105">
                                            📍
                                        </div>

                                        <div className="min-w-0">
                                            <h4 className="font-extrabold text-slate-900">
                                                Localisation
                                            </h4>

                                            <p className="mt-1 text-sm text-slate-500">
                                                Sénégal Yeumbeul Ben Baraque
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* APPEL À L'ACTION */}
            <section className="mx-auto max-w-7xl px-6 py-24">
                <div className="rounded-[2rem] bg-slate-950 px-8 py-16 text-center text-white sm:px-16">
                    <p className="text-sm font-bold uppercase tracking-widest text-indigo-300">
                        C'est le moment de commencer
                    </p>

                    <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold sm:text-4xl">
                        Faites le premier pas vers vos nouveaux objectifs.
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
                        Rejoignez GaydèleLearning et découvrez un nouvel espace
                        pour développer vos compétences.
                    </p>

                    <a href="/inscription" className="mt-8 inline-block rounded-xl bg-indigo-500 px-8 py-4 font-bold text-white hover:bg-indigo-600">
                        Créer mon compte
                    </a>
                </div>
            </section>

        </main>
    )
}

export default Accueil