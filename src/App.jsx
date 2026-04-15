import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Generate from './pages/Generate';
import History from './pages/History';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* 导航栏 */}
        <nav className="bg-white shadow-md">
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-primary">
              智能周边生成器
            </Link>
            <div className="flex space-x-4">
              <Link to="/" className="px-3 py-2 rounded-md text-gray-700 hover:text-primary transition-colors">
                首页
              </Link>
              <Link to="/generate" className="px-3 py-2 rounded-md text-gray-700 hover:text-primary transition-colors">
                生成
              </Link>
              <Link to="/history" className="px-3 py-2 rounded-md text-gray-700 hover:text-primary transition-colors">
                历史
              </Link>
            </div>
          </div>
        </nav>

        {/* 主内容 */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/generate" element={<Generate />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>

        {/* 页脚 */}
        <footer className="bg-gray-100 py-6">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>© 2024 智能周边生成器. 保留所有权利.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;