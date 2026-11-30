import { Routes, Route, useLocation } from 'react-router'

import Headers from './components/head_foot/Headers'
import Footers from './components/head_foot/Footers'

import Accueil from './components/accueil/Accueil'
import Catalogue from './components/catalogue/Catalogue'
import Connexion from './components/auth/Connexion'
import Inscription from './components/auth/Inscription'
import Teacher from './components/dashboard/Teacher'
import Learner from './components/dashboard/Learner'
import Admin from './components/dashboard/Admin'
import DetailsCours from './components/details_cours/details-cours'

function App() {
    const location = useLocation()

    const isAuthPage =
        location.pathname === '/connexion' ||
        location.pathname === '/inscription'

    const isDashboardPage =
        location.pathname.startsWith('/teacher') ||
        location.pathname.startsWith('/admin') ||
        location.pathname.startsWith('/learner')

    const hideHeaderFooter = isAuthPage || isDashboardPage

    return (
        <>
            {!hideHeaderFooter && <Headers />}

            <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/catalogue" element={<Catalogue />} />
                <Route path="/connexion" element={<Connexion />} />
                <Route path="/inscription" element={<Inscription />} />

                <Route path="/teacher" element={<Teacher />} />
                <Route path="/learner" element={<Learner />} />
                <Route path="/admin" element={< Admin/>}/>
                <Route path="/details-cours/:id" element={<DetailsCours />} />
            </Routes>

            {!hideHeaderFooter && <Footers />}
        </>
    )
}

export default App
