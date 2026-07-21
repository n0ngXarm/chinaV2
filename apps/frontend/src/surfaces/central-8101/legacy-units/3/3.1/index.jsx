// ยูนิตย่อย 3/3.1 — ยูนิตย่อย 3.1
// ผู้รับผิดชอบ: ณนน  |  กลุ่มที่ 3: ครอบครัวและเครือญาติ
// รหัสบทเรียน: lesson-3

import React, { useState } from 'react';

const Unit3_3_1 = () => {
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
        <span className="unit-badge">ยูนิต 3/3.1</span>
        <h2>ยูนิตย่อย 3.1</h2>
        <p className="unit-owner">ผู้รับผิดชอบ: ณนน</p>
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
            <p>🚧 เพิ่มคำศัพท์ของยูนิต 3/3.1 ที่นี่</p>
          </div>
        )}
        {activeTab === 'grammar' && (
          <div className="grammar-section">
            <p>🚧 เพิ่มเนื้อหาไวยากรณ์ของยูนิต 3/3.1 ที่นี่</p>
          </div>
        )}
        {activeTab === 'exercise' && (
          <div className="exercise-section">
            <p>🚧 เพิ่มแบบฝึกหัดของยูนิต 3/3.1 ที่นี่</p>
          </div>
        )}
        {activeTab === 'culture' && (
          <div className="culture-section">
            <p>🚧 เพิ่มข้อมูลวัฒนธรรมของยูนิต 3/3.1 ที่นี่</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Unit3_3_1;
