import axios from "axios";
import { normalizeName, toPercent } from "./utils.js";

async function main() {
    const name = normalizeName("  hello_from_ts_project  ");
    console.log("Name:", name);

    // Небольшой запрос (не критично для задания, но показывает реальную зависимость)
    const res = await axios.get("https://httpbin.org/get", { timeout: 5000 });
    console.log("Status:", res.status);

    console.log("Progress:", toPercent(0.42));
}

main().catch((e) => {
    console.error("Error:", e?.message ?? e);
    process.exitCode = 1;
});
