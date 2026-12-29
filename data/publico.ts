import { existsSync } from "node:fs";
import { join } from "node:path";

// Pasta pública do site. Nesta cópia de trabalho ela mora no repositório principal; dentro do site é a própria public/.
const daqui = join(process.cwd(), "public");
export const PUBLICO = existsSync(join(daqui, "index.html")) ? daqui : join(process.cwd(), "../../../../public");
