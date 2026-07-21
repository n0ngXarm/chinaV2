// ยูนิตย่อย 5/5.3 — ยูนิตย่อย 5.3
// ผู้รับผิดชอบ: เคเบิ้ล  |  กลุ่มที่ 5: อาหารและการสั่งอาหาร
// รหัสบทเรียน: lesson-5

import React, { useState } from 'react';

const Unit5_5_3 = () => {
  const [activeTab, setActiveTab] = useState('vocabulary');

  const tabNames = {
    vocabulary: 'คำศัพท์',
    grammar: 'ไวยากรณ์',
    exercise: 'แบบฝึกหัด',
    culture: 'วัฒนธรรม'
  };

  return (
    <div className="unit-container">
      <div className="unit-header">
        <span className="unit-badge">ยูนิต 5/5.3</span>
        <h2>ยูนิตย่อย 5.3</h2>
        <p className="unit-owner">ผู้รับผิดชอบ: เคเบิ้ล</p>
      </div>

      <div className="tab-bar">
        {['vocabulary', 'grammar', 'exercise', 'culture'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tabNames[tab]}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === 'vocabulary' && (
          <div className="vocabulary-section">
            <p>🚧 เพิ่มคำศัพท์ของยูนิต 5/5.3 ที่นี่</p>
          </div>
        )}
        {activeTab === 'grammar' && (
          <div className="grammar-section">
            <p>🚧 เพิ่มเนื้อหาไวยากรณ์ของยูนิต 5/5.3 ที่นี่</p>
          </div>
        )}
        {activeTab === 'exercise' && (
          <div className="exercise-section">
            <p>🚧 เพิ่มแบบฝึกหัดของยูนิต 5/5.3 ที่นี่</p>
          </div>
        )}
        {activeTab === 'culture' && (
          <div className="culture-section">
            <p>🚧 เพิ่มข้อมูลวัฒนธรรมของยูนิต 5/5.3 ที่นี่</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Unit5_5_3;
