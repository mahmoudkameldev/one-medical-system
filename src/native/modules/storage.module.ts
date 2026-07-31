import Store from "electron-store";
import { env } from "@native/config";

const store = new Store({
    name: "settings",
    encryptionKey: env.STORE_KEY,
});

export { store };
