(function () {
  const SAVE = "piper-sage-ch1-v4";
  const app = document.getElementById("app");
  const story = window.PIPER_STORY;
  const PIN = '<img class="pin-head" src="public/art/brass-head.png" alt="">';

  const fresh = () => ({
    screen: "board",
    scene: "splash",
    path: null,
    clues: [],
    flags: {},
    found: {},
    puzzle: {},
    solved: false,
    started: false,
    panel: 0
  });

  if (new URLSearchParams(location.search).has("fresh")) {
    localStorage.removeItem(SAVE);
    history.replaceState({}, "", location.pathname);
  }

  let state = load();

  function load() {
    try {
      return Object.assign(fresh(), JSON.parse(localStorage.getItem(SAVE) || "{}"));
    } catch (err) {
      return fresh();
    }
  }

  function save() {
    localStorage.setItem(SAVE, JSON.stringify(state));
  }

  function give(ids) {
    (ids || []).forEach((id) => {
      if (id && !state.clues.includes(id)) state.clues.push(id);
    });
  }

  function hasProofs() {
    return story.proofs.every((id) => state.clues.includes(id));
  }

  function missingProofNote() {
    const missing = story.proofs.filter((id) => !state.clues.includes(id));
    if (!missing.length) return "";
    return missing.map((id) => `${story.clues[id].title}: ${story.proofHelp[id]}`).join(" ");
  }

  function hasClue(id) {
    return state.clues.includes(id);
  }

  function caseBrief() {
    const lines = [
      "Tomorrow night the Lantern will read Vale's lost chapter. Shop legend says it was hidden with the collar.",
      "Big Dog photographed the empty velvet at 12:14 and brought Piper the case."
    ];
    if (hasClue("tigerRefuse")) {
      lines.push("By morning a collar was back on the velvet. Tiger refused it.");
    }
    if (hasClue("pasteScratch")) {
      lines.push("The gems scratched the velvet. The collar that came home is a paste copy.");
    }
    if (hasClue("insideLock")) {
      lines.push("The window lock turns from the inside. Someone with a shop key opened it.");
    }
    if (hasClue("helenLetter")) {
      lines.push("The lost chapter was the public story. A letter in the collar names Helen's old sale of a Vale page. The jewels were never the prize.");
    }
    if (hasClue("helenNight")) {
      lines.push("Helen took that letter at 9:15 and put Vale's collar back. She did not empty the window.");
    }
    if (hasClue("realCollar")) {
      lines.push("Vale's real collar was in a hollow Christmas annual. A green thread is caught in the lining.");
    }
    return `
      <section class="case-brief">
        <h2>The case so far</h2>
        ${lines.map((line) => `<p>${line}</p>`).join("")}
      </section>
    `;
  }

  function proofChecklist(compact) {
    if (compact) {
      return `
        <section class="proof-chips" aria-label="The four proofs">
          ${story.proofs.map((id) => {
            const found = state.clues.includes(id);
            return `<p class="${found ? "have" : "need"}">${found ? "Found" : "Missing"}: ${story.clues[id].title}</p>`;
          }).join("")}
        </section>
      `;
    }
    return `
      <section class="proof-check">
        <h2>The four proofs</h2>
        <p class="proof-lead">These four cards must be in the case file before an accusation can be pinned.</p>
        ${story.proofs.map((id) => {
          const found = state.clues.includes(id);
          const clue = story.clues[id];
          return `<p class="${found ? "have" : "need"}">${found ? "Found" : "Still missing"}: ${clue.title}. ${found ? clue.text : story.proofHelp[id]}</p>`;
        }).join("")}
      </section>
    `;
  }

  function foundSet(sceneId) {
    if (!state.found[sceneId]) state.found[sceneId] = [];
    return state.found[sceneId];
  }

  function go(sceneId) {
    if (sceneId === "board") {
      state.screen = "board";
      save();
      render();
      return;
    }
    if (sceneId === "replay") {
      const keepSolved = state.solved;
      state = fresh();
      state.solved = keepSolved;
      state.started = true;
      state.screen = "scene";
      state.scene = "splash";
      save();
      render();
      return;
    }
    if (sceneId === "accuse") {
      state.returnScene = state.scene;
      state.screen = "accuse";
      save();
      render();
      return;
    }
    if (sceneId === "clues") {
      state.returnScene = state.scene === "accuse" ? "accusePrep" : state.scene;
      state.screen = "clues";
      save();
      render();
      return;
    }
    if (sceneId === "resume") {
      const back = state.returnScene && story.scenes[state.returnScene] ? state.returnScene : "board";
      if (back === "board") {
        state.screen = "board";
        save();
        render();
        return;
      }
      sceneId = back;
    }
    const scene = story.scenes[sceneId];
    if (!scene) return;
    state.screen = scene.type === "accuse" ? "accuse" : "scene";
    state.scene = sceneId;
    state.panel = 0;
    if (scene.onEnter) give(scene.onEnter);
    if (scene.give) give(scene.give);
    save();
    render();
  }

  function choose(choice) {
    if (choice.need && !state.clues.includes(choice.need)) return;
    if (choice.setPath) state.path = choice.setPath;
    if (choice.give) give(choice.give);
    go(choice.next);
  }

  function startCase() {
    state.started = true;
    state.screen = "scene";
    if (!state.scene || state.scene === "opening") state.scene = "splash";
    save();
    render();
  }

  function rail() {
    return `
      <nav class="rail">
        <button type="button" data-rail="board">CASE BOARD</button>
        <button type="button" data-rail="chapters">CHAPTERS</button>
        <button type="button" data-rail="clues">CASE FILE</button>
      </nav>
    `;
  }

  function bindRail() {
    app.querySelectorAll("[data-rail]").forEach((btn) => {
      btn.onclick = () => {
        if (btn.dataset.rail === "clues") {
          if (state.screen === "accuse" || state.scene === "accusePrep") state.returnScene = "accusePrep";
          else if (state.screen === "scene") state.returnScene = state.scene;
          else state.returnScene = "";
          state.screen = "clues";
          save();
          render();
        } else if (btn.dataset.rail === "chapters") {
          state.flags.chapterNote = true;
          renderBoard();
        } else {
          go("board");
        }
      };
    });
  }

  function holes() {
    const spots = [
      [8, 18], [86, 22], [14, 48], [78, 52], [22, 74], [70, 78], [48, 36], [54, 88]
    ];
    return spots.map(([x, y]) => `<span class="hole" style="left:${x}%;top:${y}%"></span>`).join("");
  }

  function renderBoard() {
    app.innerHTML = `
      <main class="board">
        ${holes()}
        <header class="masthead pin-drop">
          <div class="masthead-plate">
            <img class="pin-head left" src="public/art/brass-head.png" alt="">
            <img class="pin-head right" src="public/art/brass-head.png" alt="">
            <img class="masthead-art" src="public/art/masthead-cut.png" alt="Adventures of Piper Sage, Private Detectives">
          </div>
          <h1>Adventures of Piper Sage</h1>
        </header>
        <section class="portraits">
          <figure class="photo left pin-drop">${PIN}<img class="shot piper-crop" src="public/art/piper-sage-portrait.jpg" alt="Piper Sage"><span>Piper Sage</span></figure>
          <figure class="photo right pin-drop">${PIN}<img class="shot tiger-crop" src="public/art/tiger-portrait.jpg" alt="Tiger"><span>Tiger</span></figure>
        </section>
        <div class="yarn yarn-draw" aria-hidden="true"><img src="public/art/red-yarn-cut.png" alt=""></div>
        <section class="memory-row">
          <figure class="photo tilt-a pin-drop">${PIN}<img class="shot lantern-crop" src="public/art/couple-lantern.jpg" alt="Piper, Big Dog, and Tiger at the Lantern"><span>The Lantern</span></figure>
          <figure class="photo tilt-b pin-drop">${PIN}<img class="shot comic-crop" src="public/art/couple-comic.jpg" alt="Piper, Big Dog, and Tiger"><span>The comic</span></figure>
        </section>
        <section class="cast-row">
          <figure class="photo tilt-a pin-drop">${PIN}<img class="shot home-crop" src="public/art/piper-tiger-home.jpg" alt="Piper and Tiger at home"><span>Home</span></figure>
          <figure class="photo left pin-drop">${PIN}<img class="shot piper-crop" src="public/art/piper-sage-portrait.jpg" alt="Piper Sage"><span>Piper Sage</span></figure>
          <figure class="photo right pin-drop">${PIN}<img class="shot tiger-crop" src="public/art/tiger-portrait.jpg" alt="Tiger"><span>Tiger</span></figure>
          <figure class="photo tilt-a pin-drop">${PIN}<img class="shot lantern-crop" src="public/art/couple-lantern.jpg" alt="Piper, Big Dog, and Tiger at the Lantern"><span>The Lantern</span></figure>
          <figure class="photo tilt-b pin-drop">${PIN}<img class="shot comic-crop" src="public/art/couple-comic.jpg" alt="Piper, Big Dog, and Tiger"><span>The comic</span></figure>
        </section>
        <section class="case-row">
          <figure class="photo dog-pin pin-drop">${PIN}<img class="shot dog-crop" src="public/art/big-dog-portrait.jpg" alt="Big Dog"><span>Big Dog</span></figure>
          <article class="case-card pin-drop">
            ${PIN}
            <h2>Chapter One:<br>The Midnight Collar</h2>
          </article>
        </section>
        <button class="open-case pin-drop" id="openCase">
          ${PIN}
          <img class="pin-head corner left" src="public/art/brass-head.png" alt="">
          <img class="pin-head corner right" src="public/art/brass-head.png" alt="">
          <img class="gift" src="public/art/gift-magnifier-cut.png" alt="Christmas gift and magnifying glass">
          <span>
            <strong>${state.solved ? "Replay Case" : state.started ? "Continue Case" : "Open Case"}</strong>
            <span class="sub">Unwrap Christmas Detective Gift</span>
          </span>
        </button>
        ${state.flags.chapterNote ? '<p class="chapter-note">Chapter Two is still an empty pin.</p>' : ""}
        ${state.solved ? '<div class="stamp slam">SOLVED</div>' : ""}
        ${rail()}
      </main>
    `;
    document.getElementById("openCase").onclick = () => {
      if (state.solved) {
        go("replay");
        return;
      }
      startCase();
    };
    bindRail();
  }

  function choicesHtml(choices) {
    return (choices || []).map((choice, i) => {
      const locked = choice.need && !state.clues.includes(choice.need);
      return `<button class="choice" data-i="${i}" ${locked ? "disabled" : ""}>${choice.label}${locked ? " (need the photo)" : ""}</button>`;
    }).join("");
  }

  function bindChoices(choices) {
    app.querySelectorAll(".choice").forEach((btn) => {
      btn.onclick = () => choose(choices[Number(btn.dataset.i)]);
    });
    const back = document.getElementById("toBoard");
    if (back) back.onclick = () => go("board");
  }

  function renderComic(scene) {
    const panels = scene.panels || [];
    const i = Math.min(state.panel, Math.max(panels.length - 1, 0));
    const panel = panels[i] || { image: scene.image, caption: "", speaker: scene.who, line: scene.text };
    const last = i >= panels.length - 1;
    app.innerHTML = `
      <main class="scene comic-scene cork-scene">
        <div class="comic-frame panel-in">
          <div class="hero-clip">
            <img class="hero ken" src="${panel.image}" alt="">
          </div>
          ${panel.caption ? `<p class="caption caption-in">${panel.caption}</p>` : ""}
          <div class="balloon balloon-pop">
            <p class="who">${panel.speaker || ""}</p>
            <p>${panel.line || ""}</p>
          </div>
        </div>
        <div class="comic-nav">
          ${last ? `<div class="choices">${choicesHtml(scene.choices)}<button class="ghost" id="toBoard">Back to the corkboard</button></div>` : `<button class="primary" id="nextPanel">Turn the page</button>`}
          ${i > 0 ? `<button class="ghost prev-page" id="prevPanel">Previous page</button>` : ""}
        </div>
        <p class="page-count">${i + 1} / ${panels.length}</p>
        ${rail()}
      </main>
    `;
    bindRail();
    if (!last) {
      document.getElementById("nextPanel").onclick = () => {
        state.panel = i + 1;
        save();
        render();
      };
    } else {
      bindChoices(scene.choices || []);
    }
    const prev = document.getElementById("prevPanel");
    if (prev) {
      prev.onclick = () => {
        state.panel = Math.max(0, i - 1);
        save();
        render();
      };
    }
  }

  function renderCutscene(scene) {
    const panels = scene.panels || [];
    const i = Math.min(state.panel, Math.max(panels.length - 1, 0));
    const panel = panels[i] || {};
    const last = i >= panels.length - 1;
    app.innerHTML = `
      <main class="scene cutscene-scene">
        <div class="cutscene panel-in">
          <button class="cutscene-stage" id="cutAdvance" type="button" aria-label="${last ? (scene.doneLabel || "Back to the case") : "Continue the scene"}">
            ${panel.stamp ? `<p class="time-stamp slam">${panel.stamp}</p>` : ""}
            <img class="cutscene-art ken" src="${panel.image}" alt="">
          </button>
          ${panel.caption ? `<p class="caption cut-caption caption-in">${panel.caption}</p>` : ""}
          <div class="balloon cut-balloon balloon-pop">
            <p class="who">${panel.speaker || ""}</p>
            <p>${panel.line || ""}</p>
          </div>
        </div>
        <div class="comic-nav">
          <button class="primary" id="nextCut">${last ? (scene.doneLabel || "Back to the case") : "Continue"}</button>
          ${i > 0 ? `<button class="ghost prev-page" id="prevPanel">Previous page</button>` : ""}
          <button class="ghost" id="toBoard">Back to the corkboard</button>
        </div>
        <p class="page-count">${i + 1} / ${panels.length}</p>
        ${rail()}
      </main>
    `;
    bindRail();
    const advance = () => {
      if (!last) {
        state.panel = i + 1;
        save();
        render();
        return;
      }
      go(scene.next);
    };
    document.getElementById("nextCut").onclick = advance;
    document.getElementById("cutAdvance").onclick = advance;
    document.getElementById("toBoard").onclick = () => go("board");
    const prev = document.getElementById("prevPanel");
    if (prev) {
      prev.onclick = () => {
        state.panel = Math.max(0, i - 1);
        save();
        render();
      };
    }
  }

  function renderTalk(scene) {
    app.innerHTML = `
      <main class="scene comic-scene cork-scene">
        <div class="comic-frame panel-in">
          <div class="hero-clip">
            <img class="hero talk-hero ken" src="${scene.image || scene.portrait}" alt="">
          </div>
          <div class="talk-card">
            <img src="${scene.portrait}" alt="${scene.speaker}">
            <div class="balloon balloon-pop">
              <p class="who">${scene.speaker}</p>
              <p>${scene.line}</p>
            </div>
          </div>
        </div>
        <div class="choices">${choicesHtml(scene.choices)}<button class="ghost" id="toBoard">Back to the corkboard</button></div>
        ${rail()}
      </main>
    `;
    bindChoices(scene.choices || []);
    bindRail();
  }

  function renderSearch(scene) {
    const found = foundSet(state.scene);
    const ready = (scene.need || []).every((id) => found.includes(id));
    const lastNote = state.flags.searchNote || "Look more carefully at the picture.";
    app.innerHTML = `
      <main class="scene comic-scene cork-scene">
        <div class="search-stage panel-in">
          <img class="hero search-hero" src="${scene.image}" alt="The Lantern window">
          <button class="hotspot miss" type="button" data-id="miss" aria-label="The rest of the window"></button>
          ${(scene.hotspots || []).map((spot) => `
            <button class="hotspot ${found.includes(spot.id) ? "found" : ""} ${spot.id === "tag" ? "" : "answer"}" data-id="${spot.id}" aria-label="${spot.label}" style="left:${spot.x}%;top:${spot.y}%;width:${spot.w}%;height:${spot.h}%">${found.includes(spot.id) ? PIN : ""}</button>
          `).join("")}
        </div>
        <article class="panel">
          <p class="who">SEARCH THE WINDOW</p>
          <p>${scene.prompt}</p>
          <p class="search-note">${lastNote}</p>
          <p class="page-count">${(scene.need || []).filter((id) => found.includes(id)).length} / ${(scene.need || []).length} found</p>
          <div class="choices">
            ${ready ? `<button class="primary" id="searchNext">The gems look wrong. Test them.</button>` : ""}
            <button class="ghost" id="toBoard">Back to the corkboard</button>
          </div>
        </article>
        ${rail()}
      </main>
    `;
    bindRail();
    app.querySelectorAll(".hotspot").forEach((btn) => {
      btn.onclick = () => {
        if (btn.dataset.id === "miss") {
          state.flags.searchNote = "Nothing there. Try another part of the window.";
          save();
          render();
          return;
        }
        const spot = scene.hotspots.find((item) => item.id === btn.dataset.id);
        if (!found.includes(spot.id)) found.push(spot.id);
        give(spot.give);
        state.flags.searchNote = spot.note;
        save();
        render();
      };
    });
    const next = document.getElementById("searchNext");
    if (next) next.onclick = () => go(scene.next);
    document.getElementById("toBoard").onclick = () => go("board");
  }

  function miss(key, note) {
    state.puzzle[key] = (state.puzzle[key] || 0) + 1;
    if (note) state.flags.puzzleNote = note;
    save();
    return state.puzzle[key];
  }

  function clearPuzzleNote() {
    state.flags.puzzleNote = "";
  }

  function renderPuzzle(scene) {
    const kind = scene.puzzle;
    if (kind === "photoFlip") return renderPhotoFlip(scene);
    if (kind === "paste") return renderPaste(scene);
    if (kind === "paws") return renderPaws(scene);
    if (kind === "catalog") return renderCatalog(scene);
    if (kind === "contradict") return renderContradict(scene);
    if (kind === "timeline") return renderTimeline(scene);
    if (kind === "shelf") return renderShelf(scene);
  }

  function picturePuzzle(image, title, prompt, stageHtml, extra, hint) {
    app.innerHTML = `
      <main class="scene comic-scene cork-scene">
        <div class="picture-stage panel-in ${state.flags.shake ? "shake" : ""}">
          <img class="hero" src="${image}" alt="">
          ${stageHtml}
        </div>
        <article class="panel puzzle-panel">
          <p class="who">${title}</p>
          <p>${prompt}</p>
          ${extra || ""}
          ${state.flags.puzzleNote ? `<p class="hint">${state.flags.puzzleNote}</p>` : ""}
          ${hint ? `<p class="hint">${hint}</p>` : ""}
          <button class="ghost" id="toBoard">Back to the corkboard</button>
        </article>
        ${rail()}
      </main>
    `;
    state.flags.shake = false;
    document.getElementById("toBoard").onclick = () => go("board");
    bindRail();
  }

  function renderPhotoFlip(scene) {
    const flipped = !!state.puzzle.photoFlipped;
    app.innerHTML = `
      <main class="scene comic-scene cork-scene">
        <article class="panel puzzle-panel panel-in">
          <p class="who">THE FACE-DOWN PHOTO</p>
          <button class="polaroid-flip ${flipped ? "flipped" : ""}" id="flipPhoto" aria-label="${flipped ? "Midnight photo, 12:14" : "Turn the photo over"}">
            <span class="polaroid-inner">
              <span class="polaroid-face back">Turn me over</span>
              <span class="polaroid-face front">
                <img src="${scene.image}" alt="Midnight photo, empty velvet">
                <span class="when">12:14</span>
              </span>
            </span>
          </button>
          <p>${flipped ? "The cushion is empty. No collar. No jewels. Big Dog saw this, photographed it, and brought it to you." : "Tiger will not leave the pin alone. Tap the photo."}</p>
          ${flipped ? `<button class="primary" id="puzzleDone">Keep the photo. Go to the shop.</button>` : ""}
          <button class="ghost" id="toBoard">Back to the corkboard</button>
        </article>
        ${rail()}
      </main>
    `;
    document.getElementById("toBoard").onclick = () => go("board");
    bindRail();
    if (!flipped) {
      document.getElementById("flipPhoto").onclick = () => {
        state.puzzle.photoFlipped = true;
        give(scene.give);
        save();
        render();
      };
    } else {
      document.getElementById("puzzleDone").onclick = () => go(scene.next);
    }
  }

  function renderPaste(scene) {
    const step = state.puzzle.pasteStep || 0;
    const hint = (state.puzzle.pasteMiss || 0) >= 2 ? "Tiger is staring at the collar, then at the velvet under it." : "";
    const prompt = step === 0
      ? "Tap the place that looks too eager to be believed."
      : step === 1
        ? "Now tap the velvet where the collar has been sitting."
        : "A scratch. The velvet kept the mark.";
    picturePuzzle(
      scene.image,
      "TEST THE COLLAR",
      prompt,
      `
        <button class="hotspot" data-paste="lamp" aria-label="Lamp" style="left:1%;top:1%;width:23%;height:24%"></button>
        <button class="hotspot" data-paste="card" aria-label="Due card" style="left:54%;top:8%;width:44%;height:70%"></button>
        <button class="hotspot answer ${step > 0 ? "found" : ""}" data-paste="gem" aria-label="Collar gems" style="left:7%;top:54%;width:44%;height:18%">${step > 0 ? PIN : ""}</button>
        <button class="hotspot answer ${step > 1 ? "found" : ""}" data-paste="velvet" aria-label="Velvet scratch" style="left:36%;top:70%;width:22%;height:18%">${step > 1 ? PIN : ""}</button>
      `,
      step > 1 ? `<button class="primary" id="puzzleDone">Pin the scratch. Choose a path.</button>` : "",
      hint
    );
    app.querySelectorAll("[data-paste]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.paste;
        if (step === 0 && id === "gem") {
          state.puzzle.pasteStep = 1;
          clearPuzzleNote();
          save();
          render();
          return;
        }
        if (step === 1 && id === "velvet") {
          state.puzzle.pasteStep = 2;
          give(scene.give);
          clearPuzzleNote();
          save();
          render();
          return;
        }
        miss("pasteMiss", step === 0 ? "Not that. Look at the collar itself." : "Not that. Look at the velvet under the collar.");
        state.flags.shake = true;
        render();
      };
    });
    const done = document.getElementById("puzzleDone");
    if (done) done.onclick = () => go(scene.next);
  }

  function renderPaws(scene) {
    const order = state.puzzle.pawStep || 0;
    const hint = (state.puzzle.pawMiss || 0) >= 2 ? "Follow the prints from the drain toward the fire escape, one after another." : "";
    const prints = [
      { n: 1, x: 52.4, y: 80.6 },
      { n: 2, x: 56.8, y: 74.0 },
      { n: 3, x: 66.9, y: 64.1 },
      { n: 4, x: 75.6, y: 56.8 }
    ];
    picturePuzzle(
      scene.image,
      "FOLLOW TIGER",
      "Tiger left a trail on the wet stones. Start at the drain, then follow him toward the fire escape.",
      prints.map((print) => `
        <button class="paw-print ${order >= print.n ? "picked" : ""}" data-n="${print.n}" aria-label="Paw print ${print.n}" style="left:${print.x}%;top:${print.y}%">${order >= print.n ? PIN : ""}</button>
      `).join(""),
      order >= 4 ? `<button class="primary" id="puzzleDone">The prints reach the fire escape.</button>` : "",
      hint
    );
    const stage = app.querySelector(".picture-stage");
    const pickPrint = (clientX, clientY) => {
      let best = null;
      let bestD = 30;
      prints.forEach((print) => {
        const btn = stage.querySelector(`.paw-print[data-n="${print.n}"]`);
        if (!btn) return;
        const box = btn.getBoundingClientRect();
        const d = Math.hypot(clientX - (box.left + box.width / 2), clientY - (box.top + box.height / 2));
        if (d < bestD) {
          bestD = d;
          best = print.n;
        }
      });
      return best;
    };
    stage.onclick = (ev) => {
      const n = pickPrint(ev.clientX, ev.clientY);
      if (!n) {
        miss("pawMiss", "Tap the prints themselves, starting at the drain.");
        state.flags.shake = true;
        render();
        return;
      }
      if (n === order + 1) {
        state.puzzle.pawStep = n;
        clearPuzzleNote();
        save();
        render();
      } else {
        miss("pawMiss", "Start at the drain. One print at a time, toward the fire escape.");
        state.flags.shake = true;
        render();
      }
    };
    const done = document.getElementById("puzzleDone");
    if (done) done.onclick = () => go(scene.next);
  }

  function renderCatalog(scene) {
    const want = ["COMPARTMENT", "PASTE", "MIDNIGHT"];
    const step = state.puzzle.catalogStep || 0;
    const cards = ["JEWELS", "COMPARTMENT", "MIRACLE", "PASTE", "MIDNIGHT"];
    const hint = (state.puzzle.catalogMiss || 0) >= 2 ? "Read the night in order: where it was hidden, what came back, then the hour." : "";
    picturePuzzle(
      scene.image,
      "CATALOG DRAWER",
      "Three cards are missing. File the ones that belong to this night, in the order the night happened.",
      `<div class="slot-row">${want.map((card, i) => `<div class="drawer-slot ${i < step ? "filled pin-drop" : ""}">${i < step ? card : ""}</div>`).join("")}</div>`,
      `
        <div class="card-row">
          ${cards.map((card) => `<button class="index-card ${want.slice(0, step).includes(card) ? "picked" : ""}" data-card="${card}" ${want.slice(0, step).includes(card) ? "disabled" : ""}>${card}</button>`).join("")}
        </div>
        <p class="page-count">${step} / 3 filed</p>
        ${step >= 3 ? `<button class="primary" id="puzzleDone">The drawer opens.</button>` : ""}
      `,
      hint
    );
    app.querySelectorAll(".index-card").forEach((btn) => {
      btn.onclick = () => {
        if (btn.disabled) return;
        if (btn.dataset.card === want[step]) {
          state.puzzle.catalogStep = step + 1;
          if (state.puzzle.catalogStep >= 3) give(scene.give);
          clearPuzzleNote();
          save();
          render();
        } else {
          miss("catalogMiss", "Not that card, or not yet. Read the night, then file again.");
          state.flags.shake = true;
          render();
        }
      };
    });
    const done = document.getElementById("puzzleDone");
    if (done) done.onclick = () => go(scene.next);
  }

  function renderContradict(scene) {
    const solved = !!state.puzzle.contradict;
    const hint = (state.puzzle.contradictMiss || 0) >= 2 ? "If the photo shows empty velvet at 12:14, one of Helen's sentences cannot stand." : "";
    const lines = [
      { id: "a", text: "The glass was never broken." },
      { id: "b", text: "The collar never left the window." },
      { id: "c", text: "The reading is tomorrow night." }
    ];
    app.innerHTML = `
      <main class="scene comic-scene cork-scene ${state.flags.shake ? "shake" : ""}">
        <div class="proof-pair panel-in">
          <figure class="photo polaroid-mini">${PIN}<img class="shot" src="public/art/midnight-polaroid.jpg" alt="Midnight photo, empty velvet, 12:14"><span>12:14</span></figure>
          <figure class="photo polaroid-mini">${PIN}<img class="shot helen-crop" src="${scene.image}" alt="Helen Voss"><span>Helen Voss</span></figure>
        </div>
        <article class="panel puzzle-panel statement">
          <p class="who">HELEN'S STATEMENT</p>
          <p>Tap the sentence that cannot stand beside the photograph.</p>
          <div class="statement-lines">
            ${lines.map((line) => `<button class="line-pick ${solved && line.id === "b" ? "struck" : ""}" data-id="${line.id}">${line.text}</button>`).join("")}
          </div>
          ${solved ? `<p>The miracle has a hole in it.</p><button class="primary" id="puzzleDone">Look at Mara again.</button>` : ""}
          ${state.flags.puzzleNote ? `<p class="hint">${state.flags.puzzleNote}</p>` : ""}
          ${hint ? `<p class="hint">${hint}</p>` : ""}
          <button class="ghost" id="toBoard">Back to the corkboard</button>
        </article>
        ${rail()}
      </main>
    `;
    state.flags.shake = false;
    document.getElementById("toBoard").onclick = () => go("board");
    bindRail();
    app.querySelectorAll(".line-pick").forEach((btn) => {
      btn.onclick = () => {
        if (solved) return;
        if (btn.dataset.id === "b") {
          state.puzzle.contradict = true;
          clearPuzzleNote();
          save();
          render();
        } else {
          miss("contradictMiss", "That sentence can still stand. Look at what the photograph shows.");
          state.flags.shake = true;
          render();
        }
      };
    });
    const done = document.getElementById("puzzleDone");
    if (done) done.onclick = () => go(scene.next);
  }

  function renderTimeline(scene) {
    const events = [
      { id: "close", time: "8:40", label: "Mara closes the shop. Vale's collar is still in the window.", image: "public/art/shop-window-collar.jpg" },
      { id: "helen", time: "9:15", label: "Helen is still inside. She takes the letter and puts the collar back.", image: "public/art/shop-interior-morning.jpg" },
      { id: "julian", time: "10:50", label: "Julian bangs on the glass for the collar. Helen refuses.", image: "public/art/shop-window-collar.jpg" },
      { id: "swap", time: "12:05", label: "After Helen has gone home, the inside lock turns.", image: "public/art/paste-collar.jpg" },
      { id: "photo", time: "12:14", label: "Big Dog photographs the empty velvet from across the street.", image: "public/art/midnight-polaroid.jpg" }
    ];
    if (!state.puzzle.timelineOrder) {
      state.puzzle.timelineOrder = events.map((item) => item.id).sort(() => Math.random() - 0.5);
      save();
    }
    const step = state.puzzle.timelineStep || 0;
    const hint = (state.puzzle.timelineMiss || 0) >= 2 ? "Start when the shop closed. End with the photograph." : "";
    const shown = state.puzzle.timelineOrder.map((id) => events.find((item) => item.id === id));
    app.innerHTML = `
      <main class="scene comic-scene cork-scene ${state.flags.shake ? "shake" : ""}">
        <article class="panel puzzle-panel">
          <p class="who">PUT THE NIGHT IN ORDER</p>
          <p>Tap the photographs from first to last. The hour is written on each one.</p>
        </article>
        <div class="timeline-board panel-in">
          ${shown.map((item) => {
            const placed = events.findIndex((ev) => ev.id === item.id) < step;
            return `<button class="time-polaroid ${placed ? "picked pin-drop" : ""}" data-id="${item.id}">
              ${placed ? PIN : ""}
              <img src="${item.image}" alt="">
              <strong>${item.time}</strong>
              <span>${item.label}</span>
            </button>`;
          }).join("")}
        </div>
        <p class="page-count">${step} / 5 pinned</p>
        ${state.flags.puzzleNote ? `<p class="hint">${state.flags.puzzleNote}</p>` : ""}
        ${hint ? `<p class="hint">${hint}</p>` : ""}
        ${step >= 5 ? `<button class="primary" id="puzzleDone">The hour holds. Search the shelf.</button>` : ""}
        <button class="ghost board-ghost" id="toBoard">Back to the corkboard</button>
        ${rail()}
      </main>
    `;
    state.flags.shake = false;
    document.getElementById("toBoard").onclick = () => go("board");
    bindRail();
    app.querySelectorAll(".time-polaroid").forEach((btn) => {
      btn.onclick = () => {
        if (btn.classList.contains("picked")) return;
        if (btn.dataset.id === events[step].id) {
          state.puzzle.timelineStep = step + 1;
          clearPuzzleNote();
          save();
          render();
        } else {
          miss("timelineMiss", "Not that hour yet. Start with the earliest time still unpinned.");
          state.flags.shake = true;
          render();
        }
      };
    });
    const done = document.getElementById("puzzleDone");
    if (done) done.onclick = () => go(scene.next);
  }

  function renderShelf(scene) {
    const solved = !!state.puzzle.shelf;
    const hint = (state.puzzle.shelfMiss || 0) >= 2 ? "Tiger is staring at the book that does not sit flush." : "";
    picturePuzzle(
      scene.image,
      "THE STAFF SHELF",
      solved ? "The book is hollow." : "One book is not sitting with the others. Tap it.",
      `
        <button class="hotspot miss" type="button" data-book="miss" aria-label="The rest of the staff shelf"></button>
        <button class="hotspot answer ${solved ? "found" : ""}" data-book="red" aria-label="The red Christmas annual" style="left:47.5%;top:13.5%;width:27%;height:75%">${solved ? PIN : ""}</button>
      `,
      solved ? `<button class="primary" id="puzzleDone">Open it.</button>` : "",
      hint
    );
    app.querySelectorAll("[data-book]").forEach((btn) => {
      btn.onclick = () => {
        if (btn.dataset.book === "red") {
          state.puzzle.shelf = true;
          clearPuzzleNote();
          save();
          render();
        } else {
          miss("shelfMiss", "That one sits flush. Look for the book that stands proud.");
          state.flags.shake = true;
          state.flags.shelfNote = true;
          render();
        }
      };
    });
    const done = document.getElementById("puzzleDone");
    if (done) done.onclick = () => go(scene.next);
  }

  function renderScene() {
    const scene = story.scenes[state.scene] || story.scenes.splash;
    if (scene.onEnter) give(scene.onEnter);
    if (scene.type === "search") return renderSearch(scene);
    if (scene.type === "puzzle") return renderPuzzle(scene);
    if (scene.type === "talk") return renderTalk(scene);
    if (scene.type === "cutscene") return renderCutscene(scene);
    if (scene.type === "accuse") return renderAccuse();
    renderComic(scene);
  }

  function renderClues() {
    const ids = Object.keys(story.clues).filter((id) => state.clues.includes(id));
    const groups = (story.clueGroups || []).map((group) => {
      const cards = ids.filter((id) => {
        if (story.clues[id].group !== group.id || group.id === "proof") return false;
        if (id === "emptyPhoto" && ids.includes("photoTruth")) return false;
        return true;
      });
      if (!cards.length) return "";
      return `
        <section class="clue-group">
          <h2>${group.title}</h2>
          ${cards.map((id) => {
            const clue = story.clues[id];
            return `<article class="clue-pin pin-drop">${PIN}<h3>${clue.title}</h3><p>${clue.text}</p></article>`;
          }).join("")}
        </section>
      `;
    }).join("");
    const backLabel = state.returnScene === "accusePrep"
      ? "Back to the accusation"
      : state.returnScene && story.scenes[state.returnScene]
        ? "Back to the case"
        : "Back to the corkboard";
    app.innerHTML = `
      <main class="board-play">
        ${holes()}
        <header class="masthead"><h1>Case file</h1></header>
        <p class="board-back"><button class="primary" id="toBoardTop">${backLabel}</button></p>
        ${caseBrief()}
        ${proofChecklist()}
        ${ids.length ? groups : `<article class="clue-pin empty"><span class="hole-lg"></span><h3>Empty pin</h3><p>Keep looking. The case will fill these cards.</p></article>`}
        <p class="board-back"><button class="primary" id="toBoard">${backLabel}</button></p>
        ${rail()}
      </main>
    `;
    const leaveFile = () => {
      if (state.returnScene === "accusePrep") {
        go("accusePrep");
        return;
      }
      if (state.returnScene && story.scenes[state.returnScene]) {
        state.screen = "scene";
        state.scene = state.returnScene;
        save();
        render();
        return;
      }
      go("board");
    };
    document.getElementById("toBoard").onclick = leaveFile;
    document.getElementById("toBoardTop").onclick = leaveFile;
    bindRail();
  }

  function accuseChoice(group, options) {
    const current = state.puzzle[group] || "";
    return `
      <div class="accuse-grid">
        ${options.map((opt) => `
          <button class="suspect-pin ${current === opt.id ? "picked pin-drop" : ""}" data-group="${group}" data-id="${opt.id}">
            ${current === opt.id ? PIN : ""}
            <img src="${opt.image}" alt="">
            <span>${opt.label}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  function renderAccuse() {
    app.innerHTML = `
      <main class="board-play accuse-board">
        ${holes()}
        <header class="masthead"><h1>Accusation</h1></header>
        <p class="chapter-note">Helen took the letter and went home. Pin three answers about what happened after that.</p>
        ${proofChecklist(true)}
        <p class="accuse-label">1. Who emptied the window after Helen went home?</p>
        <p class="accuse-help">Helen took the letter. She did not take the collar.</p>
        ${accuseChoice("culprit", [
          { id: "mara", label: "Mara Ellison", image: "public/art/mara-portrait.jpg" },
          { id: "helen", label: "Helen Voss", image: "public/art/helen-portrait.jpg" },
          { id: "julian", label: "Julian Peck", image: "public/art/julian-portrait.jpg" }
        ])}
        <p class="accuse-label">2. What was the real prize?</p>
        <p class="accuse-help">The lost chapter was the public story. Look at what was hidden in the collar.</p>
        ${accuseChoice("prize", [
          { id: "letter", label: "The letter in the collar", image: "public/art/dust-jacket-letter.jpg" },
          { id: "jewels", label: "The jewels", image: "public/art/paste-collar.jpg" },
          { id: "chapter", label: "The lost chapter", image: "public/art/torn-page-book.jpg" }
        ])}
        <p class="accuse-label">3. What proves the collar left the window?</p>
        <p class="accuse-help">Helen said it never left. One of these breaks that story.</p>
        ${accuseChoice("proof", [
          { id: "photoTruth", label: "Big Dog's 12:14 photo", image: "public/art/midnight-polaroid.jpg" },
          { id: "replica", label: "Julian's collar", image: "public/art/paste-collar.jpg" },
          { id: "baker", label: "The green coat", image: "public/art/bakery-night.jpg" }
        ])}
        <div class="choices accuse-actions">
          <button class="primary" id="makeAccuse">${hasProofs() ? "Pin the three answers" : "Find the four proofs first"}</button>
          <button class="ghost" id="openFile">Open the case file</button>
          <button class="ghost" id="toBoard">Back to the corkboard</button>
        </div>
        <p class="chapter-note" id="accuseNote">${hasProofs() ? "The four proofs are in. Pin one answer in each question." : missingProofNote()}</p>
        ${rail()}
      </main>
    `;
    app.querySelectorAll(".suspect-pin").forEach((btn) => {
      btn.onclick = () => {
        state.puzzle[btn.dataset.group] = btn.dataset.id;
        save();
        render();
      };
    });
    document.getElementById("toBoard").onclick = () => go("board");
    document.getElementById("openFile").onclick = () => go("clues");
    document.getElementById("makeAccuse").onclick = () => {
      if (!hasProofs()) {
        state.returnScene = "accusePrep";
        go("clues");
        return;
      }
      if (!state.puzzle.culprit || !state.puzzle.prize || !state.puzzle.proof) {
        document.getElementById("accuseNote").textContent = "Pin one answer in each of the three questions.";
        return;
      }
      const ok = state.puzzle.culprit === "mara" && state.puzzle.prize === "letter" && state.puzzle.proof === "photoTruth" && hasProofs();
      if (ok) {
        state.solved = true;
        go("solved");
      } else {
        go("wrong");
      }
    };
    bindRail();
  }

  function render() {
    document.body.classList.toggle("reduce-ready", true);
    if (state.screen === "clues") return renderClues();
    if (state.screen === "accuse") return renderAccuse();
    if (state.screen === "scene") return renderScene();
    renderBoard();
  }

  render();
})();
