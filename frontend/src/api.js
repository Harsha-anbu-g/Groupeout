const API_BASE = '/api';

async function request(url, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${url}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || `Request failed (${response.status})`);
    }

    return response.json();
}

export const api = {
    // Auth
    register: (data) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),

    // User
    getProfile: () => request('/users/me'),
    updateProfile: (data) => request('/users/me', { method: 'PUT', body: JSON.stringify(data) }),
    getNearbyUsers: () => request('/users/nearby'),

    // Activities
    getActivities: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return request(`/activities${query ? `?${query}` : ''}`);
    },
    getActivity: (id) => request(`/activities/${id}`),
    createActivity: (data) => request('/activities', { method: 'POST', body: JSON.stringify(data) }),
    joinActivity: (id) => request(`/activities/${id}/join`, { method: 'POST' }),
    leaveActivity: (id) => request(`/activities/${id}/leave`, { method: 'POST' }),
    getMyActivities: () => request('/activities/my'),
};
