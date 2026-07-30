import { useEffect } from "react";
import Icon from "./Icon.jsx";
import { circleCheckIcon } from "./iconPaths.js";

export default function Toast({ message, visible, onClose }) {
  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="toast-wrap">
      <div className="toast-content">
        <Icon paths={circleCheckIcon} />
        <span className="text-sm font-medium">{message}</span>
      </div>
    </div>
  );
}
