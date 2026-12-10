import api from '../../api/api';
const clientService = {
    getAll: (params = {}) => api.get('/reception/clients', { params }),
    show: (id) => api.get(`/reception/clients/${id}`),
    create: (data) => api.post('/reception/clients', data),
    update: (id, data) => api.post(`/reception/clients/${id}`, data),
    toggleCniVerified: (id) => api.post(`/reception/clients/${id}/toggle-cni-verified`),
};
export default clientService;
