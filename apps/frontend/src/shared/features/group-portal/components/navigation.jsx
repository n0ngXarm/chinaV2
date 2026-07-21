import { GROUP_TEXT } from "../data/group-content.js";

export function GroupHeader({ groupId, meta, onGroupHome, onCentralHome, theme, onToggleTheme, language, onToggleLanguage }) {
  const text = GROUP_TEXT[language];
  const groupTitle = language === "zh" ? meta.labelZh : meta.labelTh;
  return (
    <header className="group-header">
      <button className="group-brand" type="button" onClick={onGroupHome} aria-label={text.groupHome(groupId)}>
        <span className="group-brand-seal" aria-hidden="true">华</span>
        <span><strong>华韵学堂</strong><small>HUAYUN LEARNING HUB</small></span>
      </button>
      <div className="group-header-title">
        <span className="group-number">{language === "zh" ? `${text.group} ${groupId} 组` : `${text.group} ${groupId}`}</span>
        <strong>{groupTitle}</strong>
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
          <span>{language === "zh" ? "TH" : "中"}</span>
        </button>
        <button className="group-home-button" type="button" onClick={onCentralHome}>
          <i className="fas fa-house" aria-hidden="true" /><span>{text.central}</span>
        </button>
      </div>
    </header>
  );
}


