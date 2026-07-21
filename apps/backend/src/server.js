import app from "./app.js";
import { config } from "./lib/config.js";
import { COPY } from "./lib/copy.js";

if (config.nodeEnv !== "test") {
  app.listen(config.port, config.host, () => {
    console.log(COPY.apiListening(config.port));
  });
}
