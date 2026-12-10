import api from '../../api/api';

const profileService = {
    get: () => api.get('/reception/profile'),
    update: (data) => api.post('/reception/profile', data),
    updatePassword: (data) => api.post('/reception/profile/password', data),
};

export default profileService;
