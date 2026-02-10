import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api/axios';

interface UserInfo {
    sub: string; // username
    roles: string[];
    exp: number;
}

interface AuthContextType {
    accessToken: string | null;
    userInfo: UserInfo | null;
    login: (token: string) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

    // 토큰 변경 시 axios 헤더 업데이트 및 사용자 정보 디코딩
    useEffect(() => {
        if (accessToken) {
            api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
            try {
                const decoded: any = jwtDecode(accessToken);
                // JJWT의 'auth' 클레임을 'roles'로 매핑 (백엔드 TokenProvider 참고)
                // 백엔드 TokenProvider에서 'auth'라는 키로 권한을 넣었다면 여기서 맞게 처리해야 함.
                // 백엔드 코드: .claim(AUTHORITIES_KEY, authorities) -> AUTHORITIES_KEY가 "auth"인지 확인 필요.
                // 여기서는 일반적인 "auth" 또는 "roles"를 가정하고, 백엔드 로직에 맞춰 수정 가능하도록 함.
                const roles = decoded.auth ? decoded.auth.split(',') : [];

                setUserInfo({
                    sub: decoded.sub,
                    roles: roles,
                    exp: decoded.exp,
                });
            } catch (error) {
                console.error("Token decode failed", error);
                logout();
            }
        } else {
            delete api.defaults.headers.common['Authorization'];
            setUserInfo(null);
        }
    }, [accessToken]);

    const login = (token: string) => {
        setAccessToken(token);
    };

    const logout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error("Logout failed", error);
        } finally {
            setAccessToken(null);
        }
    };

    return (
        <AuthContext.Provider value={{ accessToken, userInfo, login, logout, isAuthenticated: !!accessToken }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
