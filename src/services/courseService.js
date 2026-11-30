import api from './api.js'

export async function getCourses(page = 1) {
    const data = await api.get(`/courses/paginated?page=${page}`)
    return data
}

export async function getCourseDetails(id) {
    const response = await api.get(`/courses/${id}/details`)
    return response.data
}