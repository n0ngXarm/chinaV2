import GroupPortalApp from "../../shared/features/group-portal/GroupPortalApp.jsx";
import { surfaceConfig } from "./config.js";

export function Group5App() {
  return <GroupPortalApp groupId={surfaceConfig.groupId} config={surfaceConfig} />;
}

export default Group5App;
