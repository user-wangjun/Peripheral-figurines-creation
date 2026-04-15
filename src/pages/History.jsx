import React, { useState } from 'react';

const History = () => {
  // 模拟历史数据
  const [history, setHistory] = useState([
    {
      id: 1,
      image: 'https://via.placeholder.com/200',
      text: '我的第一个贴纸',
      type: 'sticker',
      createdAt: '2024-01-01 10:00:00',
    },
    {
      id: 2,
      image: 'https://via.placeholder.com/200',
      text: '可爱玩偶',
      type: 'doll',
      createdAt: '2024-01-02 15:30:00',
    },
    {
      id: 3,
      image: 'https://via.placeholder.com/200',
      text: '个性化T恤',
      type: 'tshirt',
      createdAt: '2024-01-03 09:15:00',
    },
  ]);

  const getMerchIcon = (type) => {
    switch (type) {
      case 'sticker': return '📄';
      case 'doll': return '🧸';
      case 'tshirt': return '👕';
      case 'mug': return '☕';
      default: return '📦';
    }
  };

  const getMerchName = (type) => {
    switch (type) {
      case 'sticker': return '贴纸';
      case 'doll': return '玩偶';
      case 'tshirt': return 'T恤';
      case 'mug': return '杯子';
      default: return '周边';
    }
  };

  const handleDelete = (id) => {
    setHistory(history.filter(item => item.id !== id));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">历史记录</h1>
      
      {history.length === 0 ? (
        <div className="text-center py-16">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-gray-500">暂无历史记录</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item) => (
            <div key={item.id} className="card">
              <div className="relative">
                <img src={item.image} alt={item.text} className="w-full h-48 object-cover rounded-lg mb-4" />
                <div className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md">
                  <span className="text-xl">{getMerchIcon(item.type)}</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.text}</h3>
              <p className="text-gray-600 mb-2">{getMerchName(item.type)}</p>
              <p className="text-sm text-gray-500 mb-4">{item.createdAt}</p>
              <div className="flex space-x-2">
                <button className="btn btn-primary flex-1">
                  编辑
                </button>
                <button className="btn btn-secondary flex-1">
                  导出
                </button>
                <button 
                  className="btn bg-red-500 text-white"
                  onClick={() => handleDelete(item.id)}
                >
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;