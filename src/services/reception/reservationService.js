import api from '../../api/api';
const reservationService = {
    getAll: (params = {}) => api.get('/reception/reservations', { params }),
    show: (id) => api.get(`/reception/reservations/${id}`),
    create: (data) => api.post('/reception/reservations', data),
    update: (id, data) => api.put(`/reception/reservations/${id}`, data),
    updateStatus: (id, status) => api.patch(`/reception/reservations/${id}/status`, { status }),
    checkAvailability: (params) => api.get('/reception/reservations/check-availability', { params }),
};
export default reservationService;
