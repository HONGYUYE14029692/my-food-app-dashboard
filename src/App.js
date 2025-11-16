// src/App.js (Dashboard App - Final)

import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { useTranslation } from 'react-i18next';

// 1. (新) 导入我们的新页面
import DashboardPage from './pages/DashboardPage/DashboardPage';

function App() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'zh' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    // 2. (新) 添加 Suspense，这是 i18n 从服务器加载文件所必需的
    <Suspense fallback="Loading...">
      <Router>
        <div className="App">
          {/* 3. 添加一个简单的切换语言按钮 */}
          <nav style={{ padding: '10px', background: '#fff', borderBottom: '1px solid #ccc', textAlign: 'right' }}>
            <button onClick={toggleLanguage}>
              {i18n.language === 'en' ? '切换到中文' : 'Switch to English'}
            </button>
          </nav>

          {/* 4. (新) 设置真实路由 */}
          <Routes>
            <Route path="/" element={<DashboardPage />} />
          </Routes>
        </div>
      </Router>
    </Suspense>
  );
}

export default App;