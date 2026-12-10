import api from '../../api/api';
const roomService = {
    getAll: (params = {}) => api.get('/reception/rooms', { params }),
    show: (id) => api.get(`/reception/rooms/${id}`),
    updateStatus: (id, status) => api.patch(`/reception/rooms/${id}/status`, { status }),
};
export default roomService;
