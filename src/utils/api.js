// Simple API wrapper for fake API. Configure BASE_URL to your mock API endpoint.
export const BASE_URL = 'https://6428a0a2b289b1dec4b6f7c0.mockapi.io/api' // <-- replace with your mock url or leave as example

async function request(path, options = {}){
  const url = `${BASE_URL}${path}`
  try {
    const res = await fetch(url, options)
    if (!res.ok) throw new Error('Network error')
    return await res.json()
  } catch (e) {
    // If API fails (no internet or CORS), throw so callers can fallback to LocalStorage
    throw e
  }
}

export const api = {
  listTasks: () => request('/tasks'),
  getTask: (id) => request(`/tasks/${id}`),
  createTask: (payload) => request('/tasks', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) }),
  updateTask: (id, payload) => request(`/tasks/${id}`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) }),
  deleteTask: (id) => request(`/tasks/${id}`, { method: 'DELETE' })
}
