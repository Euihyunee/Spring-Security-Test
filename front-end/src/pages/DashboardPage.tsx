import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import './DashboardPage.css';

const DashboardPage: React.FC = () => {
    const { userInfo, logout, accessToken } = useAuth();
    const [timeLeft, setTimeLeft] = useState<number>(0);
    const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

    // 토큰 만료 시간 타이머
    useEffect(() => {
        if (!userInfo?.exp) return;

        const interval = setInterval(() => {
            const now = Math.floor(Date.now() / 1000);
            const remaining = userInfo.exp - now;
            setTimeLeft(remaining > 0 ? remaining : 0);
        }, 1000);

        return () => clearInterval(interval);
    }, [userInfo]);

    const handleApiCall = async (role: string) => {
        try {
            setMessage(null);
            await api.get(`/test/${role}`);
            setMessage({ text: `${role} API 호출 성공!`, type: 'success' });
        } catch (error: any) {
            if (error.response?.status === 403) {
                setMessage({ text: '권한이 없습니다 (403 Forbidden)', type: 'error' });
            } else {
                setMessage({ text: 'API 호출 실패', type: 'error' });
            }
        }
    };

    const formatTime = (seconds: number) => {
        const min = Math.floor(seconds / 60);
        const sec = seconds % 60;
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Dashboard</h1>
                <div className="user-info">
                    <span>{userInfo?.sub} ({userInfo?.roles.join(', ')})</span>
                    <span className={`timer ${timeLeft < 60 ? 'warning' : ''}`}>
                        만료까지: {formatTime(timeLeft)}
                    </span>
                    <button onClick={logout} className="logout-btn">로그아웃</button>
                </div>
            </header>

            <main className="dashboard-content">
                <div className="api-controls">
                    <h3>권한 테스트</h3>
                    <div className="button-group">
                        <button onClick={() => handleApiCall('president')} className="role-btn president">
                            President API
                        </button>
                        <button onClick={() => handleApiCall('manager')} className="role-btn manager">
                            Manager API
                        </button>
                        <button onClick={() => handleApiCall('user')} className="role-btn user">
                            User API
                        </button>
                        <button onClick={() => handleApiCall('special')} className="role-btn special">
                            Special API
                        </button>
                    </div>
                </div>

                {message && (
                    <div className={`notification ${message.type}`}>
                        {message.text}
                    </div>
                )}

                <div className="token-display">
                    <h4>Access Token (Truncated)</h4>
                    <code>{accessToken?.substring(0, 50)}...</code>
                </div>
            </main>
        </div>
    );
};

export default DashboardPage;
