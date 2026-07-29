import { GROUP_TEXT } from "../data/group-content.js";
import { surfaceAssetPath, surfaceHref } from "../../../lib/surface-url.js";

const GROUP_MENU = [
  { id: 1, icon: "fa-comments", label: { th: "กลุ่ม 1: การทักทาย", zh: "第一组: 问候", en: "Group 1: Greetings" } },
  { id: 2, icon: "fa-house-chimney", label: { th: "กลุ่ม 2: ครอบครัว", zh: "第二组: 家庭", en: "Group 2: Family" } },
  { id: 3, icon: "fa-basket-shopping", label: { th: "กลุ่ม 3: ช้อปปิ้ง", zh: "第三组: 购物", en: "Group 3: Shopping" } },
  { id: 4, icon: "fa-clock", label: { th: "กลุ่ม 4: เวลา", zh: "第四组: 时间", en: "Group 4: Time" } },
  { id: 5, icon: "fa-route", label: { th: "กลุ่ม 5: เดินทาง", zh: "第五组: 出行", en: "Group 5: Travel" } },
];

export function GroupHeader({ groupId, meta, onGroupHome, onCentralHome, theme, onToggleTheme, language, onToggleLanguage }) {
  const text = GROUP_TEXT[language];
  const groupTitle = { th: meta.labelTh, zh: meta.labelZh, en: meta.labelEn }[language];
  const groupNumber = { th: `กลุ่ม ${groupId}`, zh: `第 ${groupId} 组`, en: `Group ${groupId}` }[language];
  return (
    <header className="group-header">
      <button className="group-brand" type="button" onClick={onGroupHome} aria-label={text.groupHome(groupId)}>
        <span className="group-brand-seal" aria-hidden="true"><img src={surfaceAssetPath(groupId, "/assets/huayun-logo.webp")} width="128" height="128" alt="" decoding="async" /></span>
        <span><strong>华韵学堂</strong><small>HUAYUN LEARNING HUB</small></span>
      </button>

      <div className="group-title-dropdown-wrap">
        <button className="group-title-trigger-btn" type="button">
          <div className="group-header-title">
            <span className="group-number">
              {groupNumber}
              <i className="fas fa-chevron-down ml-1 text-[10px] opacity-70" aria-hidden="true" />
            </span>
            <strong>{groupTitle}</strong>
          </div>
        </button>
        <div className="group-title-dropdown-menu">
          <a href={surfaceHref("central", "/", { sourceGroupId: groupId, theme })} className="dropdown-item">
            <i className="fas fa-circle-nodes" /> {{ th: "ศูนย์กลางการเรียนรู้ (Hub)", zh: "学习中心", en: "Learning Hub" }[language]}
          </a>
          <div className="dropdown-divider" />
          {GROUP_MENU.map((item) => (
            <a
              href={surfaceHref(item.id, "/home/", { sourceGroupId: groupId, theme })}
              className={`dropdown-item ${Number(groupId) === item.id ? "active" : ""}`}
              key={item.id}
            >
              <i className={`fas ${item.icon}`} /> {item.label[language]}
            </a>
          ))}
        </div>
      </div>

      <div className="group-access-note">
        <i className="fas fa-door-open" aria-hidden="true" />
        <span><strong>{text.openNow}</strong><small>{text.noLogin}</small></span>
      </div>
      <div className="group-header-actions">
        <button className="group-theme-button" type="button" onClick={onToggleTheme} aria-label={theme === "dark" ? text.lightTheme : text.darkTheme}>
          <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`} aria-hidden="true" />
        </button>
        <button className="group-language-button" type="button" onClick={onToggleLanguage} aria-label={text.switchLanguage} title={text.switchLanguage}>
          <i className="fas fa-language" aria-hidden="true" />
          <span>{{ th: "TH", zh: "中", en: "EN" }[language]}</span>
        </button>
        <button className="group-home-button" type="button" onClick={onCentralHome}>
          <i className="fas fa-house" aria-hidden="true" /><span>{text.central}</span>
        </button>
      </div>
    </header>
  );
}
