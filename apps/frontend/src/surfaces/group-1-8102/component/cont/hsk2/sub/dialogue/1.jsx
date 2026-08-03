import React from "react";
import { VirtualChatRoom } from "../../../hsk1/sub/chat/VirtualChatRoom.jsx";

export function Dialogue1Page({ onBack, speak }) {
  return <VirtualChatRoom onBack={onBack} speak={speak} />;
}

export default Dialogue1Page;
