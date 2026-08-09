import React from "react";
import GroupPortalApp from "../../shared/features/group-portal/GroupPortalApp.jsx";
import { surfaceConfig } from "./config.js";
import { GameHub } from "./games/GameHub.jsx";

// ============================================================================
// MAIN ENTRY POINT: Group2App
// ============================================================================
export function Group2App() {
  return (
    <GroupPortalApp
      groupId={surfaceConfig.groupId}
      config={surfaceConfig}
      gameHub={<GameHub />}
    />
  );
}

export default Group2App;
