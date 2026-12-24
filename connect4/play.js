// Plays one turn of the README's Connect 4 game: the visitor's move, then the bot's reply.
// Run by .github/workflows/connect4.yml with the issue title in TITLE and its author in ACTOR.
const fs = require("fs");
const path = require("path");
const AI = require("./ai.js");

const HUMAN = 1, BOT = 2, S = 44;
const REPO = "marqlo-c/marqlo-c";
const DISC = { 1: ["#e5484d", "#b9373c"], 2: ["#f2c94c", "#c99a1e"] };

const fresh = (record) => ({ board: Array(6).fill("0000000"), result: null, last: [], player: null, record: record || { people: 0, bot: 0, draws: 0 } });
const toGrid = (b) => b.map((r) => Int8Array.from(r, Number));

function drop(grid, col, who) {
  const row = AI.getTopPositions(grid)[col];
  if (row < 0) return -1;
  grid[row][col] = who;
  return row;
}

function parse(title) {
  if (/^connect4: new game$/i.test(title.trim())) return { reset: true };
  const m = /^connect4: column ([1-7])$/i.exec(title.trim());
  return m ? { col: +m[1] - 1 } : null;
}

// Returns { state, message }. An illegal move leaves the state alone.
function turn(state, title, actor) {
  const move = parse(title);
  if (!move) return { state, message: "I couldn't read that move. Click a column on the board to play." };
  if (move.reset) {
    if (!state.result) return { state, message: "There's still a game going. Click a column to join in." };
    return { state: fresh(state.record), message: "New board. Red goes first." };
  }
  if (state.result) return { state, message: "That game is over. Start a new one from the profile." };

  const grid = toGrid(state.board), last = [], record = { ...state.record };
  const r1 = drop(grid, move.col, HUMAN);
  if (r1 < 0) return { state, message: `Column ${move.col + 1} is full. Try another one.` };
  last.push([r1, move.col]);

  let result = null, message;
  if (AI.checkWinAt(grid, r1, move.col, HUMAN)) result = "people";
  else if (AI.isBoardFull(AI.getTopPositions(grid))) result = "draws";
  else {
    const reply = AI.chooseMove(grid, BOT, "alphabeta", { depth: 5 });
    const r2 = drop(grid, reply.move, BOT);
    last.push([r2, reply.move]);
    message = `You played column ${move.col + 1}. The bot answered with column ${reply.move + 1}.`;
    if (AI.checkWinAt(grid, r2, reply.move, BOT)) result = "bot";
    else if (AI.isBoardFull(AI.getTopPositions(grid))) result = "draws";
  }
  if (result) {
    record[result]++;
    message = { people: "You beat the bot!", bot: `The bot wins with column ${last.at(-1)[1] + 1}.`, draws: "It's a draw." }[result];
  }
  const player = /^[a-z\d-]{1,39}$/i.test(actor || "") ? actor : null;
  return { state: { board: grid.map((r) => Array.from(r).join("")), result, last, player, record }, message };
}

// One SVG per column. Names describe their contents, so GitHub's image cache can't show an old board.
function column(state, c) {
  const grid = toGrid(state.board);
  const who = { people: HUMAN, bot: BOT }[state.result];
  const win = who ? AI.getWinningCells(grid, who) : null;
  const won = (r) => !!win && win.some(([a, b]) => a === r && b === c);
  const order = (r) => state.last.findIndex(([a, b]) => a === r && b === c);
  const open = !state.result && AI.getTopPositions(grid)[c] >= 0;
  const cells = grid.map((g) => g[c]).join("");
  const marks = [0, 1, 2, 3, 4, 5].map((r) => (won(r) ? "w" : "") + (order(r) >= 0 ? "ab"[order(r)] + r : "")).join("");
  const name = `${c + 1}-${cells}${marks ? "-" + marks : ""}${open ? "" : "-x"}.svg`;

  const top = 24, H = top + 6 * S + 6;
  let holes = "", discs = "", css = "";
  for (let r = 0; r < 6; r++) {
    const cy = top + 3 + r * S + S / 2, v = grid[r][c];
    holes += `<circle cx="22" cy="${cy}" r="17" fill="#0d1526"/>`;
    if (!v) continue;
    const i = order(r), [fill, edge] = DISC[v];
    if (i >= 0) css += `.d${r}{animation:f${r} .${4 + r}s cubic-bezier(.5,0,.9,.6) ${0.3 + i * 0.9}s both}@keyframes f${r}{from{transform:translateY(${-(cy + 20)}px)}}`;
    discs += `<g class="d${r}"><circle cx="22" cy="${cy}" r="17" fill="${fill}"/><circle cx="22" cy="${cy}" r="12" fill="none" stroke="${won(r) ? "#fff" : edge}" stroke-width="${won(r) ? 3 : 2}"/></g>`;
  }
  const x = c === 0 ? 0 : -20, w = c === 0 || c === 6 ? 64 : 84;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${H}" viewBox="0 0 ${S} ${H}">` +
    (css ? `<style>${css}@media(prefers-reduced-motion:reduce){g{animation:none!important}}</style>` : "") +
    (open ? `<path d="M15 7h14l-7 9z" fill="#e5484d"/>` : "") +
    `<rect x="${x}" y="${top}" width="${w}" height="${H - top}" rx="12" fill="#2b4c9b"/>${holes}<svg y="${top}" width="${S}" height="${H - top}" viewBox="0 ${top} ${S} ${H - top}">${discs}</svg></svg>\n`;
  return { name, svg, open };
}

function render(state) {
  const link = (t) => `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(t)}&body=${encodeURIComponent("Just hit Create. The board updates in about a minute.")}`;
  const cols = [0, 1, 2, 3, 4, 5, 6].map((c) => column(state, c));
  const board = cols.map((k, c) => {
    const img = `<img src="connect4/board/${k.name}" alt="Column ${c + 1}" width="${S}"/>`;
    return k.open ? `<a href="${link(`connect4: column ${c + 1}`)}">${img}</a>` : img;
  }).join("");
  const who = state.player || "Someone", again = `<a href="${link("connect4: new game")}">Start a new game</a>`;
  const status = state.result === "people" ? `${who} beat the bot. ${again}`
    : state.result === "bot" ? `The bot won that one. ${again}`
    : state.result === "draws" ? `A draw. ${again}`
    : "You're red. Click a column to drop a piece.";
  const { people, bot, draws } = state.record;
  return { cols, md: `<p align="center">${board}</p>\n<p align="center">${status}<br/><sub>People ${people} · Bot ${bot} · Draws ${draws}</sub></p>` };
}

function write(root, state) {
  const { cols, md } = render(state);
  const dir = path.join(root, "connect4/board"), file = path.join(root, "README.md");
  const old = fs.readFileSync(file, "utf8");
  const block = /(<!-- connect4:start -->\n)[\s\S]*?(\n<!-- connect4:end -->)/;
  if (!block.test(old)) throw new Error("README is missing the connect4 markers");
  fs.mkdirSync(dir, { recursive: true });
  // Keep the previous turn's images too, for pages that are still open.
  const keep = new Set(cols.map((k) => k.name));
  for (const f of fs.readdirSync(dir)) if (!keep.has(f) && !old.includes(`board/${f}`)) fs.unlinkSync(path.join(dir, f));
  for (const k of cols) fs.writeFileSync(path.join(dir, k.name), k.svg);
  fs.writeFileSync(file, old.replace(block, (_, a, b) => a + md + b));
  fs.writeFileSync(path.join(root, "connect4/state.json"), JSON.stringify(state, null, 2) + "\n");
}

module.exports = { fresh, turn, render, write };

if (require.main === module) {
  const root = path.join(__dirname, ".."), file = path.join(__dirname, "state.json");
  const state = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : fresh();
  const out = process.env.TITLE ? turn(state, process.env.TITLE, process.env.ACTOR) : { state, message: "Board drawn." };
  write(root, out.state);
  console.log(out.message);
}
