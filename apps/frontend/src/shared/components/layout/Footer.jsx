import { useMemo } from "react";
import { CREDIT_GROUPS, TEXT } from "../../data/constants.js";
import Icon from "../ui/Icon.jsx";
import { usersIcon } from "../ui/iconPaths.js";

export default function Footer({ language, unitId = null }) {
  const text = TEXT[language];
  const visibleCreditGroups = useMemo(() => {
    if (unitId) {
      return [CREDIT_GROUPS[unitId - 1]].filter(Boolean);
    }
    return CREDIT_GROUPS;
  }, [unitId]);
  const isUnitFooter = Boolean(unitId);

  return (
    <footer className="relative z-10 border-t border-gold/15 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="board-kicker"><Icon paths={usersIcon} />{text.creditsTitle}</p>
          <p className="mt-2 max-w-xl text-sm text-muted">
            {isUnitFooter ? `${text.creditsDesc}: ${visibleCreditGroups[0]?.group ?? ""}` : text.creditsDesc}
          </p>
        </div>

        <div className={`grid gap-4 ${isUnitFooter ? "max-w-2xl" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {visibleCreditGroups.map((creditGroup) => {
            const groupNumber = CREDIT_GROUPS.indexOf(creditGroup) + 1;
            const groupLabel = {
              th: creditGroup.group,
              zh: `第 ${groupNumber} 组`,
              en: `Group ${groupNumber}`,
            }[language];
            return (
            <section key={creditGroup.group} className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
              <h2 className="mb-3 text-sm font-bold text-gold">{groupLabel}</h2>
              <ol className="space-y-2 text-sm text-muted">
                {creditGroup.members.map((member, index) => (
                  <li key={member} className="flex gap-2 leading-relaxed">
                    <span className="text-gold">{index + 1}.</span>
                    <span>{member}</span>
                  </li>
                ))}
              </ol>
            </section>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-vermillion font-serif text-xs font-bold text-parchment">华</span>
            <span className="text-sm text-muted">华韵 HuaYun</span>
          </div>
          <p className="text-xs text-muted/70">{text.footer}</p>
        </div>
      </div>
    </footer>
  );
}
