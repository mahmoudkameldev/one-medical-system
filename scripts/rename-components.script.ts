import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

function renameComponent() {
    const filename = fileURLToPath(import.meta.url);
    const dirname = path.join(path.dirname(filename), "../src/app/components/ui");

    fs.readdirSync(dirname).forEach((file) => {
        if (file.endsWith(".tsx")) {
            const newName = file.replace(".tsx", ".ui.tsx");
            fs.renameSync(path.join(dirname, file), path.join(dirname, newName));
        }
    });
}

renameComponent();
