# lifepilot

I paste my messy task list and it builds a day schedule out of it: what goes first, when the breaks land, and what doesn't fit.

It works from plain text, in English or Spanish. Each line is one task, and the app guesses the category (study, work, messages, errands, health, rest) by matching keywords — "estudiar python", "ir al gimnasio", "comprar el súper" all classify now, which the old version couldn't do because the lists were English-only. There is no model behind it, just those lists.

## Fixed times

A task only gets a fixed time when you say it explicitly: `at`, `a las`, `am`/`pm`, or `HH:MM`.

```text
class at 10
gym at 2pm
call 9:30
clase a las 10
```

That was a real bug: before, any number counted as a time, so "buy 2 coffees" became a 14:00 appointment and "study python for 2 hours" lost its duration to a phantom hour. Now "buy 2 coffees" has no fixed time and "study python for 2 hours" lasts 2 hours.

Hours from 1 to 6 without am/pm are read as PM ("class at 3" → 15:00). If that's wrong for you, write the am/pm.

## Durations are estimates

When a task doesn't say how long it takes, the app uses a default per category:

| Category | Default |
| --- | --- |
| Study | 90m |
| Work | 75m |
| Messages | 25m |
| Errands | 45m |
| Health | 60m |
| Rest | 45m |
| Personal | 40m |

Those are guesses, and the app shows them as such: `~45m (estimado)` in the web view, `durationEstimated: true` in the JSON. Change them per plan with `--durations '{"study": 60}'` in the CLI, or `options.durations` in the web/JS API.

## The load number

Next to the load percentage the app prints its formula, because a number without one is decoration:

```text
task minutes / day minutes × 100 + 3 per focus block (energy 3+), capped at 140
```

A focus block is a task with energy 3 or more. 105 and up means overloaded, 82 full, 50 steady, below that light.

## Two languages, one source of truth

The planner exists twice: `src/planner.js` for the web and the Node CLI, and `lifepilot.py` for people who prefer Python. **JS is the source of truth.** The Python file mirrors it line by line, and `tests/parity.test.js` runs the same input through both and compares the tasks and the load. If you change the logic in one, change it in the other, or that test will catch it.

## Run The Web App

```bash
npm start
```

Open:

```text
http://localhost:5174
```

You can also open `index.html` directly.

## Run The Terminal App

Install from a clone:

```bash
git clone https://github.com/Alfredo-ctrl/lifepilot.git
cd lifepilot
npm link
```

Then run:

```bash
lifepilot --demo
```

Plan from a text file:

```bash
lifepilot --file examples/day.txt
```

Or the same in Spanish:

```bash
lifepilot --file examples/dia.txt
```

Interactive mode (Python):

```bash
python lifepilot.py
```

Plan from a text file and export JSON:

```bash
python lifepilot.py --file examples/day.txt --json
```

Example input:

```text
class at 10
study python for 2 hours
send my resume
go to the gym
reply to emails
sleep early
```

## Tests

```bash
npm test
```

## Project Structure

```text
lifepilot/
  index.html
  package.json
  bin/
    lifepilot.js
  lifepilot.py
  src/
    app.js
    planner.js
    styles.css
  examples/
    day.txt
    dia.txt
  tests/
    planner.test.js
    parity.test.js
```

## License

See [LICENSE](LICENSE).

## Author

Alfredo Ramos Olivan
