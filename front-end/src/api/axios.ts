import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    withCredentials: true, // 쿠키 전송을 위해 필수
});

// Request Interceptor: Access Token을 헤더에 추가
api.interceptors.request.use(
    (config) => {
        // AuthContext나 LocalStorage가 아닌, 여기서는 메모리에 저장된 토큰을 가져오는 방식이 필요함
        // 하지만 axios 인스턴스 자체는 상태를 모르므로, 외부에서 토큰을 주입받거나
        // AuthContext에서 api.defaults.headers.common['Authorization']을 설정하는 방식을 사용해야 함.
        // 여기서는 간단히 설정을 위한 기본 틀만 제공하고, 실제 토큰 주입은 AuthContext에서 처리하도록 함.
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor: 401 발생 시 토큰 갱신 시도
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // 401 에러이고, 재시도하지 않은 요청인 경우
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // 토큰 갱신 API 호출
                const { data } = await api.post('/auth/refresh');
                const newAccessToken = data.accessToken;

                // 새로운 토큰으로 헤더 설정 (이후 요청을 위해 defaults도 업데이트)
                api.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
                originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;

                // 원래 요청 재시도
                return api(originalRequest);
            } catch (refreshError) {
                // 갱신 실패 시 로그아웃 처리 등을 위해 에러 반환
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;
