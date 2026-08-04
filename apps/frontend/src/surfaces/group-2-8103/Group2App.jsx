import GroupPortalApp from "../../shared/features/group-portal/GroupPortalApp.jsx";
import { GameHub } from "./games/GameHub.jsx";
import { surfaceConfig } from "./config.js";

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
