const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { planDay, detectTime, defaultDurations } = require("../src/planner");

describe("detectTime", () => {
  it("a bare number is a quantity, not a fixed time", () => {
    assert.equal(detectTime("buy 2 coffees"), null);
    assert.equal(detectTime("study python for 2 hours"), null);
  });

  it("accepts an explicit time: at, a las, am/pm or HH:MM", () => {
    assert.equal(detectTime("class at 10"), "10:00");
    assert.equal(detectTime("gym at 2pm"), "14:00");
    assert.equal(detectTime("call at 9:30"), "09:30");
    assert.equal(detectTime("clase a las 10"), "10:00");
  });
});

describe("planDay", () => {
  it("classifies Spanish tasks", () => {
    const plan = planDay("estudiar python\nir al gimnasio\ncomprar el súper");
    assert.deepEqual(plan.tasks.map(task => task.category), ["study", "health", "errand"]);
  });

  it("marks default durations as estimated and lets you change them", () => {
    assert.equal(defaultDurations.study, 90);
    const estimated = planDay("estudiar python", { durations: { study: 30 } }).tasks[0];
    assert.equal(estimated.duration, 30);
    assert.equal(estimated.durationEstimated, true);
    const explicit = planDay("study python for 2 hours").tasks[0];
    assert.equal(explicit.duration, 120);
    assert.equal(explicit.durationEstimated, false);
  });

  it("explains the load number next to it", () => {
    const { summary } = planDay("study python");
    assert.match(summary.loadFormula, /task minutes/);
    assert.equal(typeof summary.load, "number");
  });

  it("a fixed-time task keeps its time and outranks the rest", () => {
    const plan = planDay("buy groceries\nclass at 10");
    const fixed = plan.tasks.find(task => task.fixedTime === "10:00");
    assert.ok(fixed);
    assert.equal(fixed.category, "study");
  });
});
