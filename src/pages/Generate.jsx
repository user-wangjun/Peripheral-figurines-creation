import React, { useState, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Box } from '@react-three/drei';
import { TextureLoader } from 'three';

const Generate = () => {
  const [image, setImage] = useState(null);
  const [text, setText] = useState('');
  const [merchType, setMerchType] = useState('sticker');
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const merchTypes = [
    { id: 'sticker', name: '贴纸', icon: '📄' },
    { id: 'doll', name: '玩偶', icon: '🧸' },
    { id: 'tshirt', name: 'T恤', icon: '👕' },
    { id: 'mug', name: '杯子', icon: '☕' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">生成你的周边</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 左侧：输入区域 */}
        <div className="space-y-8">
          {/* 图片上传 */}
          <div>
            <h2 className="text-xl font-semibold mb-4">上传图片</h2>
            <div 
              className="upload-area" 
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden"
              />
              {image ? (
                <div className="relative">
                  <img src={image} alt="上传的图片" className="max-h-64 object-contain mx-auto" />
                  <button 
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center"
                    onClick={(e) => {
                      e.stopPropagation();
                      setImage(null);
                    }}
                  >
                    ×
                  </button>
                </div>
              ) : (
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-500">点击或拖拽上传图片</p>
                </div>
              )}
            </div>
          </div>

          {/* 文字输入 */}
          <div>
            <h2 className="text-xl font-semibold mb-4">添加文字</h2>
            <input 
              type="text" 
              value={text} 
              onChange={(e) => setText(e.target.value)}
              placeholder="输入文字..."
              className="input"
            />
          </div>

          {/* 样式选择 */}
          <div>
            <h2 className="text-xl font-semibold mb-4">选择周边类型</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {merchTypes.map((type) => (
                <div 
                  key={type.id}
                  className={`merch-type-card ${merchType === type.id ? 'active' : ''}`}
                  onClick={() => setMerchType(type.id)}
                >
                  <div className="text-4xl mb-2">{type.icon}</div>
                  <p className="font-medium">{type.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 生成按钮 */}
          <div className="pt-4">
            <button className="btn btn-primary w-full text-lg py-3">
              生成周边
            </button>
          </div>
        </div>

        {/* 右侧：预览区域 */}
        <div>
          <h2 className="text-xl font-semibold mb-4">预览效果</h2>
          <div className="preview-container h-96">
            {image ? (
              <Canvas>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <OrbitControls />
                <MerchPreview image={image} text={text} type={merchType} />
              </Canvas>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400">
                <p>请上传图片以预览效果</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 3D预览组件
const MerchPreview = ({ image, text, type }) => {
  const texture = useLoader(TextureLoader, image);
  
  // 根据周边类型渲染不同的3D模型
  const renderMerch = () => {
    switch (type) {
      case 'sticker':
        return (
          <Box args={[2, 2, 0.1]}>
            <meshBasicMaterial map={texture} />
          </Box>
        );
      case 'doll':
        return (
          <Box args={[1, 2, 1]}>
            <meshBasicMaterial map={texture} />
          </Box>
        );
      case 'tshirt':
        return (
          <Box args={[2, 2.5, 0.2]}>
            <meshBasicMaterial map={texture} />
          </Box>
        );
      case 'mug':
        return (
          <Box args={[1, 1.5, 1]}>
            <meshBasicMaterial map={texture} />
          </Box>
        );
      default:
        return (
          <Box args={[2, 2, 0.1]}>
            <meshBasicMaterial map={texture} />
          </Box>
        );
    }
  };

  return (
    <group>
      {renderMerch()}
    </group>
  );
};

export default Generate;