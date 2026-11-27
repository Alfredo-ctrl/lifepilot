const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { planDay } = require("../src/planner");

// JS es la fuente de verdad y lifepilot.py es su espejo: el mismo input tiene que dar el mismo plan en los dos.
// Si cambias la logica en un lado y no en el otro, este test lo nota.
describe("JS/Python parity", () => {
  it("same input, same tasks and same load", (t) => {
    const input = "clase a las 10\nestudiar python por 2 horas\ncomprar el súper\ndormir temprano";
    const root = path.join(__dirname, "..");
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lifepilot-parity-"));
    const file = path.join(dir, "dia.txt");
    fs.writeFileSync(file, input);

    const res = spawnSync("python3", ["lifepilot.py", "--file", file, "--json"], { encoding: "utf8", cwd: root });
    if (res.error) t.skip(`python3 not available: ${res.error.message}`);
    assert.equal(res.status, 0, res.stderr);
    const py = JSON.parse(res.stdout);

    const js = planDay(input, { start: "08:00", end: "22:30", mode: "balanced", breaks: "normal" });
    const fields = ["category", "duration", "fixedTime", "priority", "energy", "best"];
    assert.equal(py.tasks.length, js.tasks.length);
    py.tasks.forEach((task, index) => {
      for (const field of fields) assert.equal(task[field], js.tasks[index][field], `task ${index + 1} ${field}`);
    });
    assert.equal(py.summary.load, js.summary.load);
    fs.rmSync(dir, { recursive: true, force: true });
  });
});
