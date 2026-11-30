
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

const api = axios.create({
    baseURL: API_URL
})

// Renouveler les tokens (axios "nu", sans intercepteurs, pour éviter une boucle)
async function refreshAccessToken() {

    const refreshToken = sessionStorage.getItem('refresh_token')

    if (!refreshToken) {
        throw new Error('Session expirée. Veuillez vous reconnecter.')
    }

    try {
        const response = await axios.post(`${API_URL}/auth/refresh`, {
            refresh_token: refreshToken
        })

        // Récupérer les nouveaux tokens
        const tokens = response.data.data

        sessionStorage.setItem('access_token', tokens.access_token)
        sessionStorage.setItem('refresh_token', tokens.refresh_token)

        return tokens.access_token

    } catch (error) {
        sessionStorage.removeItem('access_token')
        sessionStorage.removeItem('refresh_token')

        throw new Error(
            error.response?.data?.error?.message ||
            'Votre session a expiré. Veuillez vous reconnecter.'
        )
    }
}

// Avant chaque requête : ajouter l'access token
api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem('access_token')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

// Après chaque réponse : retourner data, et renouveler le token si 401
api.interceptors.response.use(
    (response) => response.data,

    async (error) => {
        const original = error.config

        // On exclut /auth/login et /auth/refresh
        if (
            error.response?.status === 401 &&
            original &&
            !original._retry &&
            original.url !== '/auth/login' &&
            original.url !== '/auth/refresh'
        ) {
            original._retry = true

            const newAccessToken = await refreshAccessToken()

            original.headers.Authorization = `Bearer ${newAccessToken}`

            // Recommencer la requête initiale
            return api(original)
        }

        // Conserver les informations de l'erreur Axios
        if (error.response?.data?.error?.message) {
            error.message = error.response.data.error.message
        }

        throw error
    }
)

export default api
