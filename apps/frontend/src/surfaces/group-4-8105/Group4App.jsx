import GroupPortalApp from "../../shared/features/group-portal/GroupPortalApp.jsx";
import { surfaceConfig } from "./config.js";

export function Group4App() {
  return <GroupPortalApp groupId={surfaceConfig.groupId} config={surfaceConfig} />;
}

export default Group4App;
