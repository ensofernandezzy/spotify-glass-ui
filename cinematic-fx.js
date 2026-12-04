// Cinematic Artist Universe Engine (BC,NR, Playboi Carti, Kanye West, Lil Wayne, Young Thug, Travis Scott, Don Toliver)
// Full-stage background layers + foreground characters + signature progress bars + per-song variation. 100% local, 0 tokens.

(function () {
  const bats = [];
  const fgParts = [];
  const stars = Array.from({ length: 50 }, () => ({
    ang: Math.random() * Math.PI * 2,
    dist: Math.random(),
    spd: 0.24 + Math.random() * 0.56,
    col: ["#f472b6", "#38bdf8", "#facc15", "#c084fc", "#ffffff"][Math.floor(Math.random() * 5)],
  }));
  const drips = Array.from({ length: 14 }, (_, i) => ({
    pos: 0.06 + (i / 14) * 0.88 + (Math.random() - 0.5) * 0.03,
    phase: Math.random() * Math.PI * 2,
    len: 8 + Math.random() * 14,
    w: 3.4 + Math.random() * 3.4,
  }));
  const asapBokeh = Array.from({ length: 18 }, () => ({
    x: Math.random(), y: Math.random(), r: 16 + Math.random() * 34,
    vx: (Math.random() - 0.5) * 0.04, vy: (Math.random() - 0.5) * 0.04,
    col: ["#f472b6", "#38bdf8", "#a855f7", "#facc15", "#34d399"][Math.floor(Math.random() * 5)],
  }));
  const futureBlobs = Array.from({ length: 12 }, (_, i) => ({
    x: (i * 0.19 + 0.1) % 1,
    y: (i * 0.31 + 0.15) % 1,
    r: 70 + (i % 4) * 34,
    vx: ((i % 2 === 0 ? 1 : -1) * (0.015 + (i % 3) * 0.008)),
    vy: ((i % 3 === 0 ? 1 : -1) * (0.012 + (i % 4) * 0.006)),
    ph: i * 1.1,
  }));
  const futureDrops = Array.from({ length: 36 }, (_, i) => ({
    x: (i * 0.097 + 0.03) % 1,
    y: (i * 0.173) % 1,
    spd: 0.25 + (i % 5) * 0.11,
    len: 10 + (i % 4) * 7,
    s: 1 + (i % 3) * 0.55,
  }));

  // Curated Beat-Switch & Drop Scene Transition Engine (exact millisecond switch timestamps!)
  const bsState = { trackId: null, phase: -1, flash: 0, flashCol: "#ffffff", ringR: 0, lastLabel: "", labelTimer: 0 };
  function getBeatSwitchConfig(meta) {
    if (!meta) return null;
    const t = (meta.name || "").toLowerCase();
    const a = (meta.artists || "").toLowerCase();
    if (a.includes("future") && t.includes("throw away")) {
      return { switches: [218000], phases: [{ fx: "bs_rage_fire", col: "#ef4444" }, { fx: "bs_heartbreak_rain", col: "#38bdf8", label: "⚡ BEAT SWITCH · 3:38" }] };
    }
    if (a.includes("travis scott") && t.includes("sicko mode")) {
      return { switches: [60000, 174000], phases: [{ fx: "bs_astro_gold", col: "#facc15" }, { fx: "bs_violet_overdrive", col: "#a855f7", label: "⚡ BEAT SWITCH · 1:00" }, { fx: "bs_crimson_storm", col: "#ef4444", label: "⚡ FINAL SWITCH · 2:54" }] };
    }
    if (a.includes("travis scott") && t.includes("90210")) {
      return { switches: [162000], phases: [{ fx: "bs_midnight_mist", col: "#818cf8" }, { fx: "bs_heaven_gold", col: "#fde047", label: "⚡ BEAT SWITCH · 2:42" }] };
    }
    if (a.includes("travis scott") && t.includes("stargazing")) {
      return { switches: [166000], phases: [{ fx: "bs_psychedelic_stars", col: "#a855f7" }, { fx: "bs_hyper_warp", col: "#f97316", label: "⚡ BEAT SWITCH · 2:46" }] };
    }
    if (a.includes("travis scott") && t.includes("oh my dis side")) {
      return { switches: [187000], phases: [{ fx: "bs_amber_storm", col: "#f59e0b" }, { fx: "bs_neon_sunset", col: "#c084fc", label: "⚡ DIS SIDE · 3:07" }] };
    }
    if (a.includes("frank ocean") && (t === "nights" || t.startsWith("nights "))) {
      return { switches: [210000], phases: [{ fx: "bs_day_amber", col: "#fb923c" }, { fx: "bs_night_rain_bokeh", col: "#38bdf8", label: "⚡ NIGHTS SWITCH · 3:30" }] };
    }
    if (a.includes("kendrick lamar") && t.includes("m.a.a.d city")) {
      return { switches: [162000], phases: [{ fx: "bs_siren_red", col: "#ef4444" }, { fx: "bs_westcoast_gold", col: "#facc15", label: "⚡ BEAT SWITCH · 2:42" }] };
    }
    if (a.includes("kendrick lamar") && (t === "dna." || t === "dna")) {
      return { switches: [125000], phases: [{ fx: "bs_rage_fire", col: "#ef4444" }, { fx: "bs_voltage_overdrive", col: "#ffffff", label: "⚡ BEAT SWITCH · 2:05" }] };
    }
    if (a.includes("playboi carti") && (t === "flex" || t.startsWith("flex "))) {
      return { switches: [122000], phases: [{ fx: "bs_rose_haze", col: "#f472b6" }, { fx: "bs_heartbreak_rain", col: "#a855f7", label: "⚡ BEAT SWITCH · 2:02" }] };
    }
    if ((a.includes("kanye west") || /\bye\b/.test(a)) && t.includes("new slaves")) {
      return { switches: [172000], phases: [{ fx: "bs_voltage_overdrive", col: "#ef4444" }, { fx: "bs_heaven_gold", col: "#fef08a", label: "⚡ HEAVEN OUTRO · 2:52" }] };
    }
    if ((a.includes("a$ap rocky") || a.includes("asap rocky")) && (t === "l$d" || t.includes("l$d"))) {
      return { switches: [150000], phases: [{ fx: "bs_psychedelic_stars", col: "#f472b6" }, { fx: "bs_mono_strobe", col: "#ffffff", label: "⚡ EXCUSE ME · 2:30" }] };
    }
    if (a.includes("future") && (t === "f&n" || t.includes("f&n"))) {
      return { switches: [100000], phases: [{ fx: "bs_emerald_radar", col: "#10b981" }, { fx: "bs_crimson_storm", col: "#ef4444", label: "⚡ BEAT SWITCH · 1:40" }] };
    }
    if (a.includes("future") && t.includes("baptiize")) {
      return { switches: [122000], phases: [{ fx: "bs_emerald_radar", col: "#10b981" }, { fx: "bs_violet_overdrive", col: "#a855f7", label: "⚡ SLAVE MASTER · 2:02" }] };
    }
    if (a.includes("black country, new road") && t.includes("basketball shoes")) {
      return { switches: [545000], phases: [{ fx: "bs_day_amber", col: "#fbbf24" }, { fx: "bs_heaven_gold", col: "#fde047", label: "⚡ FINALE · 9:05" }] };
    }
    return null;
  }

  function drawBeatSwitchOverlay(ctx, W, H, cx, cy, dt, time, state) {
    const cfg = getBeatSwitchConfig(state.trackMeta);
    if (!cfg) { bsState.trackId = null; bsState.phase = -1; return; }
    const ms = state.progressMs || 0;
    let phaseIdx = 0;
    for (let i = 0; i < cfg.switches.length; i++) {
      if (ms >= cfg.switches[i]) phaseIdx = i + 1;
    }
    if (bsState.trackId !== state.trackId) {
      bsState.trackId = state.trackId;
      bsState.phase = phaseIdx;
      bsState.flash = 0;
      bsState.labelTimer = 0;
    } else if (phaseIdx !== bsState.phase) {
      const target = cfg.phases[phaseIdx] || cfg.phases[0];
      bsState.phase = phaseIdx;
      bsState.flash = 1.0;
      bsState.flashCol = target.col || "#ffffff";
      bsState.ringR = 20;
      if (target.label) {
        bsState.lastLabel = target.label;
        bsState.labelTimer = 3.2;
      }
    }

    const active = cfg.phases[phaseIdx] || cfg.phases[0];
    const t = state.isPlaying ? time : 1.0;
    const fx = active.fx;

    // Phase-specific living cinematic atmosphere
    if (fx === "bs_rage_fire" || fx === "bs_crimson_storm") {
      const g = ctx.createLinearGradient(0, H * 0.25, 0, H);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(220,38,38,0.34)");
      ctx.fillStyle = g; ctx.fillRect(0, H * 0.25, W, H * 0.75);
      for (let i = 0; i < 16; i++) {
        const px = ((i * 0.068 + Math.sin(t * 2 + i) * 0.03) % 1 + 1) % 1 * W;
        const py = H - ((t * 140 + i * 52) % (H + 20));
        ctx.fillStyle = i % 2 === 0 ? "#ef4444" : "#fb923c";
        ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (fx === "bs_heartbreak_rain" || fx === "bs_night_rain_bokeh") {
      const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(W, H) * 0.7);
      bg.addColorStop(0, "rgba(29,78,216,0.26)"); bg.addColorStop(1, "rgba(6,182,212,0.08)");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      if (fx === "bs_night_rain_bokeh") {
        [[0.2, 0.52, 46, "rgba(56,189,248,0.26)"], [0.78, 0.45, 52, "rgba(244,114,182,0.22)"], [0.55, 0.72, 40, "rgba(45,212,191,0.24)"]].forEach(([bx, by, br, bc], idx) => {
          ctx.fillStyle = bc; ctx.beginPath(); ctx.arc(bx * W + Math.sin(t + idx) * 20, by * H, br, 0, Math.PI * 2); ctx.fill();
        });
      }
      ctx.strokeStyle = "rgba(186,230,253,0.42)"; ctx.lineWidth = 1.25;
      for (const d of futureDrops) {
        if (state.isPlaying) { d.y = (d.y + d.spd * dt * 1.4) % 1; }
        ctx.beginPath(); ctx.moveTo(d.x * W, d.y * H); ctx.lineTo(d.x * W - 3, d.y * H + d.len * 1.3); ctx.stroke();
      }
    } else if (fx === "bs_heaven_gold" || fx === "bs_westcoast_gold") {
      ctx.save(); ctx.translate(cx, -20);
      for (let i = -3; i <= 3; i++) {
        const g = ctx.createLinearGradient(i * 65, 0, i * 115, H);
        g.addColorStop(0, "rgba(254,240,138,0.26)"); g.addColorStop(1, "rgba(250,204,21,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(i * 65 - 16, 0); ctx.lineTo(i * 65 + 16, 0); ctx.lineTo(i * 120 + 60, H); ctx.lineTo(i * 120 - 60, H); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    } else if (fx === "bs_violet_overdrive" || fx === "bs_hyper_warp") {
      const col = fx === "bs_hyper_warp" ? "rgba(249,115,22,0.34)" : "rgba(168,85,247,0.34)";
      for (let i = 0; i < 18; i++) {
        const y = (i / 18) * H;
        const len = 70 + (i % 4) * 45;
        const x = W - (((t * (420 + (i % 3) * 140) + i * 89) % (W + len)));
        ctx.strokeStyle = col; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
      }
    } else if (fx === "bs_voltage_overdrive" || fx === "bs_mono_strobe") {
      if (state.isPlaying && Math.sin(t * 16) > 0.72) {
        ctx.fillStyle = fx === "bs_mono_strobe" ? "rgba(255,255,255,0.12)" : "rgba(239,68,68,0.14)";
        ctx.fillRect(0, 0, W, H);
      }
    } else if (fx === "bs_day_amber" || fx === "bs_amber_storm") {
      const g = ctx.createRadialGradient(W * 0.25, H * 0.25, 20, cx, cy, Math.max(W, H) * 0.72);
      g.addColorStop(0, "rgba(251,146,60,0.28)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    } else if (fx === "bs_siren_red") {
      const p = Math.sin(t * 8);
      const g = ctx.createRadialGradient(p > 0 ? W * 0.15 : W * 0.85, H * 0.2, 10, cx, cy, W * 0.65);
      g.addColorStop(0, p > 0 ? "rgba(239,68,68,0.32)" : "rgba(59,130,246,0.28)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    } else if (fx === "bs_neon_sunset" || fx === "bs_rose_haze") {
      const g = ctx.createRadialGradient(cx, H * 0.8, 20, cx, cy, W * 0.7);
      g.addColorStop(0, "rgba(244,114,182,0.28)"); g.addColorStop(1, "rgba(124,58,237,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    // Cinematic transition shockwave + flash right at the Beat Switch moment!
    if (bsState.flash > 0.01) {
      bsState.flash = Math.max(0, bsState.flash - dt * 0.95);
      bsState.ringR += dt * Math.max(W, H) * 0.95;
      ctx.save();
      ctx.globalAlpha = bsState.flash * 0.34;
      ctx.fillStyle = bsState.flashCol;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = bsState.flash * 0.85;
      ctx.strokeStyle = bsState.flashCol;
      ctx.lineWidth = 4 * bsState.flash;
      ctx.shadowColor = bsState.flashCol; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.arc(cx, cy, bsState.ringR, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    if (bsState.labelTimer > 0) {
      bsState.labelTimer = Math.max(0, bsState.labelTimer - dt);
    }
  }

  function drawBeatSwitchMarkers(canvas, durationMs, progressMs, time, meta) {
    const cfg = getBeatSwitchConfig(meta);
    if (!cfg || !durationMs) return null;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(dpr, dpr);
    const w = rect.width, mid = rect.height / 2;
    cfg.switches.forEach((swMs, idx) => {
      if (swMs <= 0 || swMs >= durationMs) return;
      const sx = (swMs / durationMs) * w;
      const passed = progressMs >= swMs;
      const col = (cfg.phases[idx + 1] && cfg.phases[idx + 1].col) || "#fde047";
      const pulse = 0.7 + 0.3 * Math.sin(time * 5 + idx);
      ctx.save();
      ctx.translate(sx, mid);
      ctx.fillStyle = passed ? "#ffffff" : col;
      ctx.shadowColor = col; ctx.shadowBlur = passed ? 10 : 7 * pulse;
      // Glowing diamond marker on the progress track
      ctx.beginPath();
      ctx.moveTo(0, -6.5); ctx.lineTo(4.2, 0); ctx.lineTo(0, 6.5); ctx.lineTo(-4.2, 0);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    });
    ctx.restore();
    return bsState.labelTimer > 0 ? { label: bsState.lastLabel, alpha: Math.min(1, bsState.labelTimer) } : null;
  }

  function drawPlutoPlanet(ctx, cx, cy, r, rot, col1, col2, ringCol) {
    ctx.save();
    ctx.translate(cx, cy);
    // Back ring half
    ctx.save();
    ctx.rotate(-0.32 + Math.sin(rot * 0.3) * 0.06);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.95, r * 0.44, 0, Math.PI, Math.PI * 2);
    ctx.strokeStyle = ringCol; ctx.lineWidth = Math.max(1.4, r * 0.11); ctx.stroke();
    ctx.restore();
    // Planet sphere
    const g = ctx.createRadialGradient(-r * 0.32, -r * 0.32, r * 0.1, 0, 0, r);
    g.addColorStop(0, col1); g.addColorStop(0.65, col2); g.addColorStop(1, "#090714");
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = g; ctx.shadowColor = col1; ctx.shadowBlur = r * 0.6; ctx.fill();
    // Subtle surface craters / bands
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = Math.max(0.8, r * 0.05);
    ctx.beginPath(); ctx.arc(r * 0.12, -r * 0.08, r * 0.52, -0.4, 1.3); ctx.stroke();
    // Front ring half
    ctx.save();
    ctx.rotate(-0.32 + Math.sin(rot * 0.3) * 0.06);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.95, r * 0.44, 0, 0, Math.PI);
    ctx.strokeStyle = ringCol; ctx.lineWidth = Math.max(1.5, r * 0.12); ctx.shadowColor = ringCol; ctx.shadowBlur = 10; ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function drawDiamondPrism(ctx, x, y, r, rot, col) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(r * 0.72, -r * 0.18); ctx.lineTo(0, r); ctx.lineTo(-r * 0.72, -r * 0.18); ctx.closePath();
    const g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.5, col); g.addColorStop(1, "rgba(255,255,255,0.25)");
    ctx.fillStyle = g; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-r * 0.72, -r * 0.18); ctx.lineTo(r * 0.72, -r * 0.18);
    ctx.moveTo(0, -r); ctx.lineTo(0, r);
    ctx.stroke();
    ctx.restore();
  }

  function drawBurningRose(ctx, x, y, r, time, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    // Layered burning crimson petals
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + Math.sin(time * 1.6 + k) * 0.08;
      ctx.save(); ctx.rotate(a);
      const pg = ctx.createRadialGradient(0, -r * 0.35, 1, 0, -r * 0.35, r * 0.72);
      pg.addColorStop(0, "#fb923c"); pg.addColorStop(0.45, "#dc2626"); pg.addColorStop(1, "#450a0a");
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.42, r * 0.36, r * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = "#fef08a";
    ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Complete 16-Album Solo Future Universe Picker (all solo studio albums, mixtapes & EP + 40+ bespoke song animations!)
  function pickFutureTheme(track, album, seed, seedVar) {
    const variant = seed % 4;
    // Detect exact song-specific motif first
    let songFx = "album_sig";
    if (track.includes("codeine crazy")) songFx = "codeine_crazy";
    else if (track.includes("throw away")) songFx = "throw_away";
    else if (track.includes("march madness")) songFx = "march_madness";
    else if (track.includes("56 nights")) songFx = "56_nights";
    else if (track.includes("diamonds from africa") || track.includes("solitaires") || track.includes("crushed up")) songFx = "diamonds";
    else if (track.includes("thought it was a drought")) songFx = "drought";
    else if (track.includes("i serve the base")) songFx = "serve_base";
    else if (track.includes("where ya at")) songFx = "where_ya_at";
    else if (track.includes("blood on the money")) songFx = "blood_money";
    else if (track.includes("percocet") || track.includes("stripper joint")) songFx = "stripper_joint";
    else if (/\b(commas|blow a bag|racks blue|gold stacks|rent money|poppin'? tags|fetti|trillionaires|tycoon)\b/.test(track)) songFx = "money_rain";
    else if (track.includes("perkys calling")) songFx = "perkys_calling";
    else if (track.includes("low life")) songFx = "low_life";
    else if (track.includes("seven rings")) songFx = "seven_rings";
    else if (track.includes("photo copied") || track.includes("lie to me")) songFx = "photo_copied";
    else if (track.includes("mask off")) songFx = "mask_off";
    else if (track.includes("feds did a sweep")) songFx = "feds_sweep";
    else if (/\b(draco|stick talk|tony montana|100 shooters|shotgun|f&n)\b/.test(track)) songFx = "tracers";
    else if (track === "solo" || track.startsWith("solo ")) songFx = "solo";
    else if (track.includes("xanax damage") || track.includes("love thy enemies") || track.includes("please tell me")) songFx = "vhs_rain";
    else if (/\b(my collection|damage|sorry|hate the real me|accepting my flaws)\b/.test(track)) songFx = "shattered_glass";
    else if (/\b(selfish|incredible|fresh air|hallucinating|turn on the lights|i won)\b/.test(track)) songFx = "warm_silk";
    else if (track.includes("wifi lit")) songFx = "wifi_lit";
    else if (track.includes("red light")) songFx = "red_light";
    else if (track.includes("jumpin on a jet") || track.includes("rocket ship") || track.includes("outer space") || track.includes("touch the sky") || track.includes("astronaut")) songFx = "jet_rocket";
    else if (track.includes("unicorn purp")) songFx = "unicorn_purp";
    else if (track.includes("st. lucia")) songFx = "st_lucia";
    else if (track.includes("life is good")) songFx = "life_is_good";
    else if (track.includes("trapped in the sun")) songFx = "trapped_sun";
    else if (/\b(posted with demons|lil demon|monster|radical|my savages|brazzier)\b/.test(track)) songFx = "demon_eyes";
    else if (track.includes("wait for u")) songFx = "wait_for_u";
    else if (track.includes("712pm") || track.includes("zoom") || track.includes("too fast") || track.includes("ridin strikers")) songFx = "speed_night";
    else if (track.includes("puffin on zootiez") || track.includes("good dope") || track.includes("we jus wanna get high")) songFx = "smoke_plume";
    else if (track.includes("keep it burnin")) songFx = "keep_burnin";
    else if (track.includes("tsunami") || track.includes("ocean") || track.includes("up the rivers")) songFx = "tsunami";
    else if (track.includes("south of france") || track.includes("lookin exotic")) songFx = "south_france";
    else if (track === "ski" || track.includes("peacoat") || track.includes("lady ice")) songFx = "snow_blizzard";
    else if (track.includes("lost my dog") || track.includes("love you better") || track.includes("holy ghost")) songFx = "sky_lanterns";
    else if (track.includes("benz friendz") || track.includes("in her car")) songFx = "headlights";
    else if (track.includes("karate chop")) songFx = "katana";
    else if (track.includes("purple reign") || track.includes("purple comin")) songFx = "purple_crown";

    // Match ALL 16 Future solo albums / mixtapes / EP (ordered carefully so "Mixtape Pluto" doesn't collide with "Pluto", "Beast Mode 2" before "Beast Mode", etc.)
    if (album.includes("mixtape pluto") || /\b(teflon don|plutoski|surfing a tsunami|south of france|lil demon|brazzier|lost my dog|aye say gang|press the button|made my hoe faint)\b/.test(track)) {
      return { scene: "future_mixtapepluto", songFx, specialBar: "future_pluto", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("i never liked you") || /\b(712pm|puffin on zootiez|wait for u|keep it burnin|gold stacks|holy ghost|love you better|massaging me|i'm dat|back to the basics)\b/.test(track)) {
      return { scene: "future_inly", songFx, specialBar: "future_chrome", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("high off life") || /\b(trapped in the sun|solitaires|life is good|posted with demons|too comfortable|accepting my flaws|hitek tek|ridin strikers|outer space bih|pray for a key|tycoon)\b/.test(track)) {
      return { scene: "future_highofflife", songFx, specialBar: "future_gold", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("save me") || /\b(xanax damage|st\. lucia|please tell me|government official|love thy enemies)\b/.test(track)) {
      return { scene: "future_saveme", songFx, specialBar: "future_saveme", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("wizrd") || /\b(jumpin on a jet|rocket ship|crushed up|unicorn purp|never stop|stick to the models|call the coroner|f&n|temptation|promise u that|baptiize)\b/.test(track)) {
      return { scene: "future_wizrd", songFx, specialBar: "future_wizrd", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("beast mode 2") || album.includes("beastmode 2") || /\b(wifi lit|cuddle my wrist|racks blue|31 days|red light|doh doh|hate the real me)\b/.test(track)) {
      return { scene: "future_bm2", songFx, specialBar: "future_keys", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("hndrxx") || /\b(my collection|comin out strong|lookin exotic|selfish|hallucinating|fresh air|testify|turn on me|sorry|incredible|keep quiet)\b/.test(track) || track === "solo") {
      return { scene: "future_hndrxx", songFx, specialBar: "future_hndrxx", plasticSheen: false, seedVar, variant };
    }
    if (album === "future" || album.startsWith("future (") || /\b(mask off|draco|rent money|super trapper|feds did a sweep|i'm so groovy|might as well|poppin'? tags|when i was broke|massage in my room|outta time)\b/.test(track)) {
      return { scene: "future_future", songFx, specialBar: "future_flute", plasticSheen: false, seedVar, variant };
    }
    if (album === "evol" || album.startsWith("evol ") || /\b(low life|xanny family|lil haiti baby|seven rings|photo copied|fly shit only|in her mouth|ain't no time|maybach)\b/.test(track)) {
      return { scene: "future_evol", songFx, specialBar: "future_evol", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("purple reign") || /\b(perkys calling|purple reign|news or something|inside the mattress|drippin'|wicked|salute|bye bye)\b/.test(track)) {
      return { scene: "future_purplereign", songFx, specialBar: "future_lean", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("ds2") || album.includes("dirty sprite") || /\b(thought it was a drought|i serve the base|where ya at|stick talk|slave master|blow a bag|colossal|blood on the money|percocet & stripper|real sisters|kno the meaning|freak hoe|rotation|groupies|rich \$ex)\b/.test(track)) {
      return { scene: "future_ds2", songFx, specialBar: "future_lean", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("56 nights") || /\b(march madness|56 nights|diamonds from africa|purple comin in|never gon lose|no compadre|trap niggas)\b/.test(track)) {
      return { scene: "future_56nights", songFx, specialBar: "future_56", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("beast mode") || album.includes("beastmode") || /\b(peacoat|lay up|aintchu|no basic|just like bruddas|forever eva|oooooh)\b/.test(track)) {
      return { scene: "future_beastmode", songFx, specialBar: "future_keys", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("monster") || /\b(codeine crazy|throw away|my savages|wesley presley|gangland|hardly|mad luv|fuck up some commas|2pac|showed up|radical)\b/.test(track)) {
      return { scene: "future_monster", songFx, specialBar: songFx === "codeine_crazy" ? "future_lean" : "future_monster", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("honest") || /\b(move that dope|i won|benz friendz|blood, sweat, tears|karate chop|look ahead|t-shirt|never satisfied|side effects|honest)\b/.test(track)) {
      return { scene: "future_honest", songFx, specialBar: "future_gold", plasticSheen: false, seedVar, variant };
    }
    if (album.includes("pluto") || /\b(turn on the lights|tony montana|same damn time|astronaut chick|neva end|parachute|magic|truth gonna hurt|straight up|permanent scar)\b/.test(track)) {
      return { scene: "future_pluto", songFx, specialBar: "future_pluto", plasticSheen: false, seedVar, variant };
    }
    // Fallback for any other Future solo release / single / collab
    return { scene: "future_ds2", songFx, specialBar: "future_lean", plasticSheen: false, seedVar, variant };
  }

  // Pre-rendered 50-star monochrome American Flag texture for 3D cloth-shaded waving
  let flagTexture = null;
  let colorFlagTexture = null;
  function getColorFlagTexture() {
    if (colorFlagTexture) return colorFlagTexture;
    const c = document.createElement("canvas");
    c.width = 520; c.height = 280;
    const ctx = c.getContext("2d"), W = 520, H = 280, sh = H / 13;
    for (let i = 0; i < 13; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#c81e2b" : "#f1f5f9";
      ctx.fillRect(0, i * sh, W, sh + 0.6);
    }
    const cw = W * 0.42, ch = sh * 7;
    ctx.fillStyle = "#162d6e";
    ctx.fillRect(0, 0, cw, ch);
    for (let r = 0; r < 9; r++) {
      const cols = r % 2 === 0 ? 6 : 5, y = (r + 0.78) * (ch / 9.5);
      for (let col = 0; col < cols; col++) {
        const x = (r % 2 === 0 ? col + 0.55 : col + 1.05) * (cw / 6.1);
        drawFiveStar(ctx, x, y, 4.6, "#ffffff", 0);
      }
    }
    colorFlagTexture = c;
    return c;
  }

  function drawColorAmericanFlag(canvas, time, playing) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    const src = getColorFlagTexture();
    ctx.save();
    ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height;
    ctx.clearRect(0, 0, W, H);
    const slices = 90, sSrcW = src.width / slices, sDstW = (W + 20) / slices;
    const tw = playing ? time * 2.2 : 1.0;
    const fadePulse = 0.58 + Math.sin(playing ? time * 0.9 : 0.6) * 0.14;
    for (let i = 0; i < slices; i++) {
      const u = i / slices, env = 0.25 + u * 0.75, ph = u * 7.5 - tw;
      const yOff = (Math.sin(ph) * 8.5 + Math.sin(u * 14 - tw * 1.55) * 2.4) * env;
      const slope = (Math.cos(ph) * 0.72 + Math.cos(u * 14 - tw * 1.55) * 0.28) * env;
      const dx = -10 + i * sDstW, dy = -12 + yOff, dh = H + 24;
      ctx.globalAlpha = fadePulse;
      ctx.drawImage(src, i * sSrcW, 0, sSrcW + 0.8, src.height, dx, dy, sDstW + 0.8, dh);
      ctx.globalAlpha = 1;
      ctx.fillStyle = slope > 0 ? `rgba(255,255,255,${slope * 0.16})` : `rgba(0,0,0,${-slope * 0.34})`;
      ctx.fillRect(dx, dy, sDstW + 0.8, dh);
    }
    ctx.restore();
  }
  function getFlagTexture() {
    if (flagTexture) return flagTexture;
    const c = document.createElement("canvas");
    c.width = 480; c.height = 260;
    const ctx = c.getContext("2d"), W = 480, H = 260, sh = H / 13;
    for (let i = 0; i < 13; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#18181b" : "#d4d4d8";
      ctx.fillRect(0, i * sh, W, sh + 0.5);
    }
    const cw = W * 0.41, ch = sh * 7;
    ctx.fillStyle = "#09090b";
    ctx.fillRect(0, 0, cw, ch);
    for (let r = 0; r < 9; r++) {
      const cols = r % 2 === 0 ? 6 : 5, y = (r + 0.8) * (ch / 9.6);
      for (let col = 0; col < cols; col++) {
        const x = (r % 2 === 0 ? col + 0.55 : col + 1.05) * (cw / 6.1);
        drawFiveStar(ctx, x, y, 4.2, "#f4f4f5", 0);
      }
    }
    flagTexture = c;
    return c;
  }

  function drawFiveStar(ctx, cx, cy, r, col, blur) {
    ctx.save(); ctx.fillStyle = col;
    if (blur) { ctx.shadowColor = col; ctx.shadowBlur = blur; }
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const rad = k % 2 === 0 ? r : r * 0.42, a = -Math.PI / 2 + (k * Math.PI) / 5;
      k === 0 ? ctx.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad)
              : ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  function drawCrashTarget(ctx, x, y, r, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = "#facc15"; ctx.fill();
    ctx.fillStyle = "#09090b";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, 0, Math.PI / 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, Math.PI, Math.PI * 1.5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#09090b"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function drawWavingFlag(ctx, W, H, time, playing, windSpeed, amp, alpha) {
    const src = getFlagTexture();
    const slices = 100, srcW = src.width, srcH = src.height;
    const sliceSrcW = srcW / slices, sliceDstW = (W + 24) / slices;
    const tw = playing ? time * windSpeed : 1.1;
    for (let i = 0; i < slices; i++) {
      const u = i / slices, env = 0.35 + u * 0.65, ph = u * 8.5 - tw;
      const yOff = (Math.sin(ph) * amp + Math.sin(u * 15 - tw * 1.6) * (amp * 0.28)) * env;
      const slope = (Math.cos(ph) * 0.7 + Math.cos(u * 15 - tw * 1.6) * 0.3) * env;
      const dx = -12 + i * sliceDstW, dy = -16 + yOff, dh = H + 32;
      ctx.globalAlpha = alpha;
      ctx.drawImage(src, i * sliceSrcW, 0, sliceSrcW + 0.8, srcH, dx, dy, sliceDstW + 0.8, dh);
      ctx.fillStyle = slope > 0 ? `rgba(255,255,255,${slope * 0.14})` : `rgba(0,0,0,${-slope * 0.32})`;
      ctx.fillRect(dx, dy, sliceDstW + 0.8, dh);
    }
    ctx.globalAlpha = 1;
  }

  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }

  function ptOnRect(u, x, y, w, h, r) {
    const sw = Math.max(1, w - 2 * r), sh = Math.max(1, h - 2 * r), arc = (Math.PI / 2) * r;
    const per = 2 * sw + 2 * sh + 4 * arc;
    let d = (((u % 1) + 1) % 1) * per;
    if (d < sw) return { x: x + r + d, y }; d -= sw;
    if (d < arc) { const a = -Math.PI / 2 + d / r; return { x: x + w - r + Math.cos(a) * r, y: y + r + Math.sin(a) * r }; } d -= arc;
    if (d < sh) return { x: x + w, y: y + r + d }; d -= sh;
    if (d < arc) { const a = d / r; return { x: x + w - r + Math.cos(a) * r, y: y + h - r + Math.sin(a) * r }; } d -= arc;
    if (d < sw) return { x: x + w - r - d, y: y + h }; d -= sw;
    if (d < arc) { const a = Math.PI / 2 + d / r; return { x: x + r + Math.cos(a) * r, y: y + h - r + Math.sin(a) * r }; } d -= arc;
    if (d < sh) return { x, y: y + h - r - d }; d -= sh;
    const a = Math.PI + d / r; return { x: x + r + Math.cos(a) * r, y: y + r + Math.sin(a) * r };
  }

  function drawRealisticBat(ctx, x, y, size, flap, color, tilt, eyes) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt || 0);
    const wBeat = Math.sin(flap);
    const tipY = wBeat * size * 0.72;
    const midY = wBeat * size * 0.36;
    const spread = 1 - Math.abs(wBeat) * 0.15;
    const s = size;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-s * 0.14, -s * 0.08);
    ctx.quadraticCurveTo(-s * 0.46 * spread, -s * 0.58 + midY, -s * 0.64 * spread, -s * 0.44 + midY);
    ctx.quadraticCurveTo(-s * 0.94 * spread, -s * 0.38 + tipY, -s * 1.18 * spread, -s * 0.04 + tipY);
    ctx.quadraticCurveTo(-s * 0.9 * spread, s * 0.06 + tipY * 0.6, -s * 0.78 * spread, s * 0.26 + midY * 0.5);
    ctx.quadraticCurveTo(-s * 0.58 * spread, s * 0.1 + midY * 0.3, -s * 0.44 * spread, s * 0.3);
    ctx.quadraticCurveTo(-s * 0.26 * spread, s * 0.15, -s * 0.12, s * 0.36);
    ctx.lineTo(0, s * 0.48);
    ctx.lineTo(s * 0.12, s * 0.36);
    ctx.quadraticCurveTo(s * 0.26 * spread, s * 0.15, s * 0.44 * spread, s * 0.3);
    ctx.quadraticCurveTo(s * 0.58 * spread, s * 0.1 + midY * 0.3, s * 0.78 * spread, s * 0.26 + midY * 0.5);
    ctx.quadraticCurveTo(s * 0.9 * spread, s * 0.06 + tipY * 0.6, s * 1.18 * spread, -s * 0.04 + tipY);
    ctx.quadraticCurveTo(s * 0.94 * spread, -s * 0.38 + tipY, s * 0.64 * spread, -s * 0.44 + midY);
    ctx.quadraticCurveTo(s * 0.46 * spread, -s * 0.58 + midY, s * 0.14, -s * 0.08);
    ctx.lineTo(s * 0.19, -s * 0.38);
    ctx.lineTo(s * 0.06, -s * 0.2);
    ctx.lineTo(-s * 0.06, -s * 0.2);
    ctx.lineTo(-s * 0.19, -s * 0.38);
    ctx.closePath();
    ctx.fill();

    if (eyes && s > 10) {
      ctx.fillStyle = "#ff1a1a";
      ctx.beginPath();
      ctx.arc(-s * 0.06, -s * 0.08, 1.1, 0, Math.PI * 2);
      ctx.arc(s * 0.06, -s * 0.08, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawConcorde(ctx, x, y, sc, color) {
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(17, 0.5); ctx.lineTo(6, -1.7); ctx.lineTo(-6, -1.7);
    ctx.lineTo(-13.5, -6.5); ctx.lineTo(-16, -6); ctx.lineTo(-13.5, -1.2);
    ctx.lineTo(-16, 0.5); ctx.lineTo(-13, 1.9); ctx.lineTo(-11, 2.3);
    ctx.quadraticCurveTo(-4.5, 3.8, -10.5, 6.4); ctx.lineTo(-2.5, 2.1); ctx.lineTo(9.5, 1.6);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawCornerWeb(ctx, cx, cy, sx, sy, col) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sx, sy);
    ctx.strokeStyle = col; ctx.lineWidth = 1.1; ctx.globalAlpha = 0.65;
    for (let a = 0; a <= 5; a++) {
      const ang = (a / 5) * (Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * 36, Math.sin(ang) * 36); ctx.stroke();
    }
    for (let r = 9; r <= 32; r += 7.5) {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI / 2); ctx.stroke();
    }
    ctx.restore();
  }

  // Returns { scene, specialBar, plasticSheen, seedVar } or null if not one of the special artist universes
  function pickCinematicTheme(meta) {
    const track = (meta.name || "").toLowerCase();
    const album = (meta.album || "").toLowerCase();
    const artist = (meta.artists || "").toLowerCase();
    const primary = (meta.primaryArtist || "").toLowerCase().trim();
    const seed = hashStr(`${track}|${album}|${artist}`);
    const seedVar = (seed % 100) / 100; // 0..0.99 unique per-song variation!

    // 0. FUTURE (Primary artist check FIRST so Future's own albums with features stay in Future's 16-album universe!)
    if (primary === "future") {
      return pickFutureTheme(track, album, seed, seedVar);
    }

    // 1. BLACK COUNTRY, NEW ROAD (Every album, special love for Ants From Up There / Basketball Shoes!)
    if (artist.includes("black country, new road")) {
      if (album.includes("ants from up there") || track.includes("basketball shoes") || track.includes("concorde")) {
        if (track.includes("snow globes")) return { scene: "bcnr_snow", specialBar: "concorde", plasticSheen: true, seedVar };
        if (track.includes("concorde") || track.includes("chaos space")) return { scene: "bcnr_concorde", specialBar: "concorde", plasticSheen: true, seedVar };
        return { scene: "bcnr_shoes", specialBar: "concorde", plasticSheen: true, seedVar };
      }
      if (album.includes("for the first time")) {
        return { scene: "bcnr_shoes", specialBar: null, plasticSheen: false, seedVar };
      }
      return { scene: "ye_mbdtf", specialBar: null, plasticSheen: false, seedVar };
    }

    // 2. PLAYBOI CARTI (Every album + per-song Opium / Vamp / Rage / Die Lit / MUSIC distinction!)
    if (artist.includes("playboi carti")) {
      if (album.includes("whole lotta red") || track.includes("vamp") || track.includes("king vamp")) {
        if (/\b(stop breathing|rockstar made|on that time|new tank|jumpoutthehouse|meh|no sl33p)\b/.test(track)) {
          return { scene: "carti_rage", specialBar: "carti_rage", plasticSheen: false, seedVar };
        }
        if (/\b(sky|over|control|iloveuihateu|place|f33l lik3 dyin)\b/.test(track)) {
          return { scene: "carti_sky", specialBar: "vamp_fangs", plasticSheen: false, seedVar };
        }
        return { scene: "carti_vamp", specialBar: "vamp_fangs", plasticSheen: false, seedVar };
      }
      if (album.includes("die lit") || track.includes("r.i.p.") || track.includes("long time")) {
        return { scene: "carti_dielit", specialBar: null, plasticSheen: false, seedVar };
      }
      const iamHit = pickIamMusicTheme(track, album, seed, seedVar);
      if (iamHit) return iamHit;
      return { scene: seed % 2 === 0 ? "carti_vamp" : "carti_sky", specialBar: "vamp_fangs", plasticSheen: false, seedVar };
    }

    // 2.5. DON TOLIVER — NEW LIFE (NITROUS 2026) 7-LAYER LIGHT-ASH × TITANIUM × CALIPER YELLOW MASTERPIECE!
    const isDonNewLife = (/new\s+life/i.test(track)) && (
      artist.includes("don toliver") || album.includes("nitrous")
    );
    if (isDonNewLife) {
      return { scene: "don_new_life", specialBar: "don_new_life", plasticSheen: false, seedVar };
    }

    // 3. KANYE WEST / YE (Every single album + museum-grade ALL THE LOVE 7-layer masterpiece for BULLY & BULLY DELUXE!)
    const isYeAllTheLove = (/all\s+the\s+love|gas\s+chambers/i.test(track)) && (
      artist.includes("kanye") || artist.includes("troutman") || artist.includes("¥$") || artist.includes("yzy") || /\bye\b/.test(artist) || album.includes("bully")
    );
    if (isYeAllTheLove) {
      return { scene: "ye_all_the_love", specialBar: "ye_all_the_love", plasticSheen: false, seedVar };
    }
    if (artist.includes("kanye west") || artist.includes("kids see ghosts") || artist.includes("troutman") || /\bye\b/.test(artist)) {
      if (album.includes("graduation")) return { scene: "ye_grad", specialBar: null, plasticSheen: false, seedVar };
      if (album.includes("808s") || album.includes("heartbreak")) return { scene: "ye_808", specialBar: null, plasticSheen: false, seedVar };
      if (album.includes("dark twisted fantasy") || album.includes("watch the throne")) return { scene: "ye_mbdtf", specialBar: null, plasticSheen: false, seedVar };
      if (album.includes("yeezus")) return { scene: "ye_yeezus", specialBar: "carti_rage", plasticSheen: false, seedVar };
      if (album.includes("life of pablo")) return { scene: "ye_tlop", specialBar: null, plasticSheen: false, seedVar };
      if (album.includes("college dropout") || album.includes("late registration")) return { scene: "ye_mbdtf", specialBar: null, plasticSheen: false, seedVar };
      if (album.includes("vultures")) return { scene: seed % 2 === 0 ? "carti_music" : "ye_yeezus", specialBar: null, plasticSheen: false, seedVar };
      // Donda & ye handled cleanly by BorderFX per-track + subtle bg layer
      return null;
    }

    // 4. LIL WAYNE (Lighter Flick flames + Martian UFO tractor beam!)
    if (artist.includes("lil wayne")) {
      if (album.includes("human being") || album.includes("rebirth") || /\b(phone home|martian|space|alien|et)\b/.test(track)) {
        return { scene: "wayne_martian", specialBar: null, plasticSheen: false, seedVar };
      }
      return { scene: seed % 3 === 0 ? "wayne_martian" : "wayne_lighter", specialBar: null, plasticSheen: false, seedVar };
    }

    // 5. YOUNG THUG (Swinging iced-out Slatt gold chain + Snake-tongue progress bar + 3 per-song variations!)
    if (artist.includes("young thug")) {
      if (album.includes("so much fun") || album.includes("slime") || /\b(slime|hot|surf|bad bad bad|ski)\b/.test(track)) {
        return { scene: "thug_slime", specialBar: "thug_snake", plasticSheen: false, seedVar, variant: seed % 3 };
      }
      if (album.includes("jeffery") || album.includes("punk") || album.includes("business") || /\b(wyclef|sp5der|harambe|kanye west)\b/.test(track)) {
        return { scene: "thug_sp5der", specialBar: "thug_snake", plasticSheen: false, seedVar, variant: (seed % 3) };
      }
      const scenes = ["thug_slatt_king", "thug_slime", "thug_sp5der"];
      return { scene: scenes[seed % 3], specialBar: "thug_snake", plasticSheen: false, seedVar, variant: seed % 3 };
    }

    // 6. TRAVIS SCOTT (Astroworld portal vortex, Utopia desert storm, Rodeo/Birds!)
    if (artist.includes("travis scott")) {
      if (album.includes("astroworld")) return { scene: "travis_astro", specialBar: null, plasticSheen: false, seedVar };
      if (album.includes("utopia")) return { scene: "travis_utopia", specialBar: null, plasticSheen: false, seedVar };
      return { scene: seed % 2 === 0 ? "travis_astro" : "travis_utopia", specialBar: null, plasticSheen: false, seedVar };
    }

    // 7. DON TOLIVER (OCTANE / Hardstone / Love Sick midnight highway + nitrous afterburner!)
    if (artist.includes("don toliver")) {
      return { scene: "don_octane", specialBar: "octane", plasticSheen: false, seedVar };
    }

    // 8. A$AP ROCKY (Complete 5-album cinematic universe + song-specific animations!)
    if (artist.includes("a$ap rocky") || artist.includes("asap rocky")) {
      if (track.includes("fashion killa")) {
        return { scene: "asap_fashion", specialBar: "asap_star", plasticSheen: false, seedVar };
      }
      if (album.includes("long.live") || album.includes("long live")) {
        if (/\b(wild for the night|f\*\*kin|fuckin|pmw|hell|angels)\b/.test(track)) {
          return { scene: "asap_wild", specialBar: "asap_star", plasticSheen: false, seedVar };
        }
        return { scene: "asap_longlive", specialBar: "asap_star", plasticSheen: false, seedVar };
      }
      if (album.includes("live.love") || album.includes("live love") || /\b(peso|purple swag|wassup|palace|houston old head)\b/.test(track)) {
        return { scene: track.includes("purple") ? "asap_purple" : "asap_livelove", specialBar: "asap_star", plasticSheen: false, seedVar };
      }
      if (album.includes("at.long.last") || album.includes("at long last")) {
        if (/\b(l\$d|lsd|fine whine|excuse me|west side|pharsyde|dreams)\b/.test(track)) {
          return { scene: "asap_lsd", specialBar: "asap_lsd", plasticSheen: false, seedVar };
        }
        if (/\b(electric body|lpFJ2|lord pretty|m'\$|m's)\b/.test(track)) {
          return { scene: "asap_electric", specialBar: null, plasticSheen: false, seedVar };
        }
        return { scene: "asap_jukebox", specialBar: "asap_star", plasticSheen: false, seedVar };
      }
      if (album.includes("testing") || /\b(praise the lord|tony tone|a\$ap forever|buck shots|distorted|hun43rd|purity)\b/.test(track)) {
        return { scene: /\b(tony tone|buck shots|distorted|gunz)\b/.test(track) ? "asap_testing_hard" : "asap_testing", specialBar: "asap_testing", plasticSheen: false, seedVar };
      }
      if (album.includes("don't be dumb") || album.includes("dont be dumb") || /\b(whiskey|ruby rosary|highjack|tailor swif)\b/.test(track)) {
        return { scene: track.includes("ruby") ? "asap_ruby" : "asap_whiskey", specialBar: "asap_star", plasticSheen: false, seedVar };
      }
      return { scene: "asap_longlive", specialBar: "asap_star", plasticSheen: false, seedVar };
    }

    // 9. KENDRICK LAMAR — TO PIMP A BUTTERFLY ONLY (exclusive flowing poop/sludge progress bar)
    if (artist.includes("kendrick lamar") && album.includes("to pimp a butterfly")) {
      return { scene: null, specialBar: "tpab_poop", plasticSheen: false, seedVar };
    }

    // 10. FUTURE fallback when listed as co-artist on a Future project
    if (/(^|,\s*)future(\s*,|$)/.test(artist)) {
      return pickFutureTheme(track, album, seed, seedVar);
    }

    return null;
  }

  function clear() {
    bats.length = 0;
    fgParts.length = 0;
  }

  // Full-stage cinematic background layer
  function drawBackground(canvas, dt, time, state) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height, cx = W / 2, cy = H / 2;
    ctx.clearRect(0, 0, W, H);

    const cin = state.cinematic;
    if (cin) {
      const sc = cin.scene;
      const v = cin.seedVar || 0.5;
      const playing = state.isPlaying;

      if (sc === "bcnr_shoes" || sc === "bcnr_concorde") {
      const swell = 0.5 + Math.sin(time * (1.0 + v * 0.5)) * 0.5;
      const lines = sc === "bcnr_shoes" ? 5 : 3;
      for (let l = 0; l < lines; l++) {
        const y0 = H * (0.14 + l * (0.72 / Math.max(1, lines - 1)));
        ctx.beginPath();
        for (let x = 0; x <= W; x += 6) {
          const env = Math.sin((x / W) * Math.PI);
          const y = y0 + Math.sin(x * (0.02 + v * 0.01) - time * (3.2 + l * 0.7) + l) * (4 + swell * 11) * env;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = l % 2 === 0 ? `rgba(252,211,77,${0.14 + swell * 0.18})` : `rgba(248,113,113,${0.1 + swell * 0.15})`;
        ctx.lineWidth = 1.2; ctx.stroke();
      }
    } else if (sc === "ye_grad") {
      for (const st of stars) {
        if (playing) { st.dist += dt * st.spd * (0.85 + v * 0.4); if (st.dist > 1) st.dist = 0.04; }
        const r1 = st.dist * Math.max(W, H) * 0.62;
        const r2 = Math.max(0, st.dist - 0.08) * Math.max(W, H) * 0.62;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(st.ang) * r2, cy + Math.sin(st.ang) * r2);
        ctx.lineTo(cx + Math.cos(st.ang) * r1, cy + Math.sin(st.ang) * r1);
        ctx.strokeStyle = st.col; ctx.globalAlpha = st.dist * 0.72; ctx.lineWidth = 1.4 + st.dist * 1.4; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (sc === "carti_vamp" || sc === "carti_sky") {
      const pulse = 0.5 + Math.sin(time * (2.6 + v)) * 0.5;
      const col = sc === "carti_sky" ? "192,38,211" : "220,38,38";
      for (let i = -2; i <= 2; i++) {
        const g = ctx.createLinearGradient(cx + i * 80, 0, cx + i * 130, H);
        g.addColorStop(0, `rgba(${col},${0.14 + pulse * 0.1})`); g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx + i * 75 - 14, 0); ctx.lineTo(cx + i * 75 + 14, 0);
        ctx.lineTo(cx + i * 135 + 38, H); ctx.lineTo(cx + i * 135 - 38, H);
        ctx.closePath(); ctx.fill();
      }
    } else if (sc === "ye_mbdtf" || sc === "ye_tlop") {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(time * (0.07 + v * 0.05));
      const rgb = sc === "ye_tlop" ? "249,115,22" : "250,204,21";
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        const g = ctx.createLinearGradient(0, 0, 0, -W * 0.6);
        g.addColorStop(0, `rgba(${rgb},0.16)`); g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(30, -W * 0.6); ctx.lineTo(-30, -W * 0.6); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    } else if (sc === "ye_yeezus") {
      const sy = ((time * (0.45 + v * 0.3)) % 1) * H;
      const g = ctx.createLinearGradient(0, sy - 20, 0, sy + 20);
      g.addColorStop(0, "rgba(239,68,68,0)"); g.addColorStop(0.5, "rgba(239,68,68,0.42)"); g.addColorStop(1, "rgba(239,68,68,0)");
      ctx.fillStyle = g; ctx.fillRect(0, sy - 20, W, 40);
    } else if (sc === "travis_astro") {
      ctx.save(); ctx.translate(cx, cy);
      for (let r = 0; r < 5; r++) {
        const rad = 85 + r * 48 + ((time * (20 + v * 14)) % 48);
        ctx.beginPath(); ctx.ellipse(0, 0, rad * 1.45, rad * 0.62, time * 0.14 + r * 0.3, 0, Math.PI * 2);
        ctx.strokeStyle = r % 2 === 0 ? "rgba(245,158,11,0.22)" : "rgba(99,102,241,0.22)";
        ctx.lineWidth = 1.4; ctx.stroke();
      }
      ctx.restore();
    } else if (sc === "don_octane") {
      for (let i = 0; i < 20; i++) {
        const y = (i / 20) * H;
        const len = 65 + (i % 4) * 38;
        const x = W - (((time * (360 + (i % 3) * 140 + v * 90) + i * 97) % (W + len)));
        const g = ctx.createLinearGradient(x, y, x + len, y);
        g.addColorStop(0, "rgba(56,189,248,0)"); g.addColorStop(1, i % 2 === 0 ? "rgba(56,189,248,0.26)" : "rgba(240,171,252,0.22)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
      }
    } else if (sc === "asap_fashion") {
      drawWavingFlag(ctx, W, H, time, playing, 2.2 + v * 0.4, 10, 0.28);
      for (let i = 0; i < 3; i++) {
        const ang = Math.sin(time * (0.9 + i * 0.35) + i * 2) * 0.45;
        ctx.save(); ctx.translate(W * (0.2 + i * 0.3), -10); ctx.rotate(ang);
        const g = ctx.createLinearGradient(0, 0, 0, H * 1.2);
        g.addColorStop(0, "rgba(255,255,255,0.26)"); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(70, H * 1.2); ctx.lineTo(-70, H * 1.2); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    } else if (sc === "asap_longlive" || sc === "asap_wild") {
      drawWavingFlag(ctx, W, H, time, playing, sc === "asap_wild" ? 3.6 + v * 0.6 : 2.5 + v * 0.5, sc === "asap_wild" ? 15 : 12, 0.44);
    } else if (sc === "asap_livelove" || sc === "asap_purple") {
      drawWavingFlag(ctx, W, H, time, playing, 1.8 + v * 0.4, 10, 0.35);
      const mg = ctx.createRadialGradient(cx, H * 0.72, 15, cx, cy, W * 0.7);
      mg.addColorStop(0, sc === "asap_purple" ? "rgba(168,85,247,0.42)" : "rgba(147,51,234,0.24)");
      mg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = mg; ctx.fillRect(0, 0, W, H);
    } else if (sc === "asap_lsd") {
      for (const b of asapBokeh) {
        if (playing) { b.x = (b.x + b.vx * dt + 1) % 1; b.y = (b.y + b.vy * dt + 1) % 1; }
        const g = ctx.createRadialGradient(b.x * W, b.y * H, 2, b.x * W, b.y * H, b.r);
        g.addColorStop(0, b.col); g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = 0.34; ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(b.x * W, b.y * H, b.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (sc === "asap_jukebox") {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(playing ? time * (0.22 + v * 0.08) : 0);
      for (let r = 60; r < W * 0.56; r += 16) {
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(252,211,77,0.12)"; ctx.lineWidth = 1.2; ctx.stroke();
      }
      ctx.restore();
    } else if (sc === "asap_testing" || sc === "asap_testing_hard") {
      const stripeW = 38;
      const shift = playing ? (time * (sc === "asap_testing_hard" ? 68 : 38 + v * 12)) % (stripeW * 2) : 0;
      ctx.save(); ctx.globalAlpha = 0.18;
      for (let x = -H - stripeW * 2; x < W + H; x += stripeW * 2) {
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.moveTo(x + shift, 0); ctx.lineTo(x + shift + stripeW, 0);
        ctx.lineTo(x + shift + stripeW - H * 0.6, H); ctx.lineTo(x + shift - H * 0.6, H);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    } else if (sc === "asap_whiskey" || sc === "asap_ruby") {
      const g = ctx.createRadialGradient(cx, H * 0.85, 20, cx, cy, W * 0.7);
      g.addColorStop(0, sc === "asap_ruby" ? "rgba(225,29,72,0.28)" : "rgba(217,119,6,0.28)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      if (playing) {
        ctx.strokeStyle = "rgba(255,255,255,0.13)"; ctx.lineWidth = 1;
        for (let i = 0; i < 24; i++) {
          const rx = (i * 47 + time * 30) % W;
          const ry = (time * 280 + i * 71) % H;
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 18); ctx.stroke();
        }
      }
    } else if (sc === "ye_all_the_love") {
      drawAllTheLoveBg(ctx, W, H, cx, cy, dt, time, state);
    } else if (sc === "don_new_life") {
      drawNewLifeBg(ctx, W, H, cx, cy, dt, time, state);
    } else if (sc === "iam_music") {
      drawIamMusicBg(ctx, W, H, cx, cy, dt, time, state);
    } else if (sc && sc.startsWith("future_")) {
      drawFutureBackground(ctx, W, H, cx, cy, dt, time, cin, playing);
    }
    }
    drawBeatSwitchOverlay(ctx, W, H, cx, cy, dt, time, state);
    ctx.restore();
  }

  function drawFutureBackground(ctx, W, H, cx, cy, dt, time, cin, playing) {
    const sc = cin.scene;
    const sf = cin.songFx || "album_sig";
    const v = cin.seedVar || 0.5;
    const t = playing ? time : 1.4;

    // 1. ALBUM-SPECIFIC BASE WORLDS (All 16 Future solo albums distinct!)
    if (sc === "future_ds2") {
      // Iconic DS2 Living Fluid Ink Explosion (cyan, ultraviolet, hot magenta, cobalt swirling in water!)
      const inkCols = ["#06b6d4", "#9333ea", "#ec4899", "#2563eb", "#a855f7", "#22d3ee"];
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < futureBlobs.length; i++) {
        const b = futureBlobs[i];
        if (playing) {
          b.x = (b.x + b.vx * dt * (0.9 + v * 0.4) + 1) % 1;
          b.y = (b.y + b.vy * dt * (0.9 + v * 0.4) + 1) % 1;
        }
        const bx = b.x * W + Math.sin(t * 0.7 + b.ph) * 34;
        const by = b.y * H + Math.cos(t * 0.6 + b.ph) * 26;
        const br = b.r * (0.95 + Math.sin(t * 1.1 + b.ph) * 0.22);
        const g = ctx.createRadialGradient(bx, by, 4, bx, by, br);
        g.addColorStop(0, inkCols[i % inkCols.length]);
        g.addColorStop(0.5, i % 2 === 0 ? "rgba(147,51,234,0.22)" : "rgba(6,182,212,0.22)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = 0.36;
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    } else if (sc === "future_pluto" || sc === "future_mixtapepluto") {
      // Cosmic starfield + glowing ringed Pluto planet + nebula
      const isMix = sc === "future_mixtapepluto";
      const neb = ctx.createRadialGradient(W * 0.78, H * 0.25, 10, W * 0.78, H * 0.25, W * 0.6);
      neb.addColorStop(0, isMix ? "rgba(168,85,247,0.34)" : "rgba(56,189,248,0.28)");
      neb.addColorStop(0.55, isMix ? "rgba(220,38,38,0.16)" : "rgba(124,58,237,0.16)");
      neb.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = neb; ctx.fillRect(0, 0, W, H);
      for (const st of stars) {
        if (playing) { st.dist += dt * st.spd * (isMix ? 0.55 : 0.32); if (st.dist > 1) st.dist = 0.05; }
        const sx = cx + Math.cos(st.ang + t * 0.04) * st.dist * W * 0.58;
        const sy = cy + Math.sin(st.ang + t * 0.04) * st.dist * H * 0.58;
        ctx.fillStyle = isMix ? (st.spd > 0.5 ? "#f472b6" : "#c084fc") : "#e0f2fe";
        ctx.globalAlpha = 0.25 + st.dist * 0.65;
        ctx.beginPath(); ctx.arc(sx, sy, 0.9 + st.dist * 1.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 0.82;
      drawPlutoPlanet(
        ctx,
        W * (isMix ? 0.82 : 0.16),
        H * (isMix ? 0.24 : 0.24) + Math.sin(t * 0.8) * 6,
        isMix ? 44 : 40,
        t,
        isMix ? "#c084fc" : "#38bdf8",
        isMix ? "#4c1d95" : "#1e1b4b",
        isMix ? "rgba(244,63,94,0.65)" : "rgba(125,211,252,0.65)"
      );
      ctx.globalAlpha = 1;
    } else if (sc === "future_honest" || sc === "future_highofflife") {
      // Molten 24k Gold Sheen (Honest) / Golden Penthouse Sunburst (High Off Life)
      const isHol = sc === "future_highofflife";
      ctx.save(); ctx.translate(cx, isHol ? H * 0.9 : cy);
      ctx.rotate(t * (0.05 + v * 0.04));
      for (let i = 0; i < (isHol ? 14 : 10); i++) {
        ctx.rotate((Math.PI * 2) / (isHol ? 14 : 10));
        const g = ctx.createLinearGradient(0, 0, 0, -Math.max(W, H) * 0.78);
        g.addColorStop(0, isHol ? "rgba(251,191,36,0.22)" : "rgba(250,204,21,0.18)");
        g.addColorStop(1, "rgba(250,204,21,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(44, -Math.max(W, H) * 0.78); ctx.lineTo(-44, -Math.max(W, H) * 0.78); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      for (let i = 0; i < 16; i++) {
        const px = ((i * 0.137 + t * 0.018 * (i % 2 ? 1 : -1)) % 1 + 1) % 1 * W;
        const py = ((i * 0.213 - t * 0.03) % 1 + 1) % 1 * H;
        ctx.fillStyle = i % 2 === 0 ? "#fde047" : "#f59e0b";
        ctx.globalAlpha = 0.22 + Math.sin(t * 2.5 + i) * 0.18;
        ctx.beginPath(); ctx.arc(px, py, 2 + (i % 4) * 1.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (sc === "future_monster") {
      // Gothic Blood Moon + rolling crimson-violet storm mist
      const mx = W * 0.16, my = H * 0.22;
      const mg = ctx.createRadialGradient(mx, my, 8, mx, my, 120);
      mg.addColorStop(0, "rgba(220,38,38,0.52)");
      mg.addColorStop(0.32, "rgba(126,34,206,0.28)");
      mg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = mg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(248,113,113,0.42)";
      ctx.beginPath(); ctx.arc(mx, my, 32, 0, Math.PI * 2); ctx.fill();
      // Rolling dark purple-red fog bands
      for (let i = 0; i < 4; i++) {
        const fy = H * (0.45 + i * 0.15) + Math.sin(t * 0.7 + i) * 12;
        const fg = ctx.createLinearGradient(0, fy - 35, 0, fy + 35);
        fg.addColorStop(0, "rgba(88,28,135,0)"); fg.addColorStop(0.5, "rgba(127,29,29,0.18)"); fg.addColorStop(1, "rgba(88,28,135,0)");
        ctx.fillStyle = fg; ctx.fillRect(0, fy - 35, W, 70);
      }
    } else if (sc === "future_beastmode" || sc === "future_bm2") {
      // Zaytoven Golden Church Organ & Glowing Trap Piano Bars
      const is2 = sc === "future_bm2";
      const cols = 18, colW = W / cols;
      for (let i = 0; i < cols; i++) {
        const pulse = Math.pow(0.5 + 0.5 * Math.sin(t * (2.6 + (i % 4) * 0.6) + i * 0.8), 2);
        const h = H * (0.18 + pulse * 0.42);
        const g = ctx.createLinearGradient(0, H - h, 0, H);
        g.addColorStop(0, is2 ? "rgba(239,68,68,0.24)" : "rgba(250,204,21,0.22)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(i * colW + 3, H - h, colW - 6, h);
      }
    } else if (sc === "future_56nights") {
      // Dubai Midnight Emerald-Purple Laser Scan + Moon Phases
      for (let i = 0; i < 4; i++) {
        const ang = Math.sin(t * (0.7 + i * 0.25) + i * 1.4) * 0.55;
        ctx.save(); ctx.translate(W * (0.15 + i * 0.23), H); ctx.rotate(ang);
        const g = ctx.createLinearGradient(0, 0, 0, -H * 1.25);
        g.addColorStop(0, i % 2 === 0 ? "rgba(168,85,247,0.28)" : "rgba(16,185,129,0.24)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(64, -H * 1.25); ctx.lineTo(-64, -H * 1.25); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    } else if (sc === "future_purplereign") {
      // Royal Amethyst Rainstorm + Violet Lightning Flashes
      const g = ctx.createRadialGradient(cx, H * 0.2, 20, cx, cy, W * 0.72);
      g.addColorStop(0, "rgba(147,51,234,0.32)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(216,180,254,0.34)"; ctx.lineWidth = 1.2;
      for (const d of futureDrops) {
        if (playing) { d.y = (d.y + d.spd * dt * 1.5) % 1; d.x = (d.x - d.spd * dt * 0.25 + 1) % 1; }
        ctx.beginPath(); ctx.moveTo(d.x * W, d.y * H); ctx.lineTo(d.x * W - 5, d.y * H + d.len * 1.3); ctx.stroke();
      }
      if (playing && Math.sin(t * 3.7) > 0.96) {
        ctx.fillStyle = "rgba(216,180,254,0.12)"; ctx.fillRect(0, 0, W, H);
      }
    } else if (sc === "future_evol") {
      // Iconic EVOL Burning Crimson Roses + Hellfire Flames rising from below!
      const fg = ctx.createLinearGradient(0, H * 0.35, 0, H);
      fg.addColorStop(0, "rgba(0,0,0,0)");
      fg.addColorStop(0.55, "rgba(185,28,28,0.26)");
      fg.addColorStop(1, "rgba(249,115,22,0.38)");
      ctx.fillStyle = fg; ctx.fillRect(0, H * 0.35, W, H * 0.65);
      drawBurningRose(ctx, W * 0.14, H * 0.78 + Math.sin(t * 1.4) * 5, 42, t, 0.42);
      drawBurningRose(ctx, W * 0.86, H * 0.24 + Math.cos(t * 1.2) * 5, 36, t + 1.5, 0.34);
      // Rising fire embers
      for (const d of futureDrops) {
        if (playing) d.y = (d.y - d.spd * dt * 0.6 + 1) % 1;
        ctx.fillStyle = d.s > 1.5 ? "#fb923c" : "#ef4444";
        ctx.globalAlpha = 0.28 + Math.sin(t * 4 + d.x * 10) * 0.2;
        ctx.beginPath(); ctx.arc(d.x * W + Math.sin(t * 2 + d.y * 8) * 10, d.y * H, d.s * 1.7, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (sc === "future_future") {
      // High-contrast Monochrome Noir Volumetric Smoke + 35mm Film Dust
      for (let i = 0; i < 6; i++) {
        const sx = ((i * 0.21 + t * 0.025) % 1) * W;
        const sy = H * (0.25 + (i % 3) * 0.26) + Math.sin(t * 0.7 + i) * 20;
        const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 130);
        sg.addColorStop(0, "rgba(244,244,245,0.14)"); sg.addColorStop(1, "rgba(244,244,245,0)");
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 130, 0, Math.PI * 2); ctx.fill();
      }
      if (playing) {
        ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 1;
        const gx = ((t * 173) % W);
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }
    } else if (sc === "future_hndrxx") {
      // Ethereal Monochrome Silk Satin Waves + Soft Angelic Rain
      for (let w = 0; w < 5; w++) {
        const y0 = H * (0.18 + w * 0.16);
        ctx.beginPath();
        for (let x = 0; x <= W; x += 12) {
          const y = y0 + Math.sin(x * 0.008 + t * (0.9 + w * 0.18) + w) * 22;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w % 2 === 0 ? "rgba(226,232,240,0.16)" : "rgba(196,181,253,0.14)";
        ctx.lineWidth = 2.2; ctx.stroke();
      }
    } else if (sc === "future_wizrd") {
      // Cyber-Occult Emerald-Violet Alchemy Rotating Circles
      ctx.save(); ctx.translate(cx, cy);
      const rad = Math.min(W, H) * 0.42;
      ctx.rotate(t * 0.18);
      ctx.strokeStyle = "rgba(16,185,129,0.22)"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, rad * 0.78, 0, Math.PI * 2); ctx.stroke();
      // Inscribed hexagram
      for (let tri = 0; tri < 2; tri++) {
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI * 2) / 3 + tri * Math.PI;
          k === 0 ? ctx.moveTo(Math.cos(a) * rad * 0.78, Math.sin(a) * rad * 0.78)
                  : ctx.lineTo(Math.cos(a) * rad * 0.78, Math.sin(a) * rad * 0.78);
        }
        ctx.closePath(); ctx.strokeStyle = tri === 0 ? "rgba(52,211,153,0.18)" : "rgba(168,85,247,0.18)"; ctx.stroke();
      }
      ctx.restore();
    } else if (sc === "future_saveme") {
      // VHS Scanlines + Bruised Magenta-Blue Chromatic Glitch Bars
      ctx.fillStyle = "rgba(192,38,211,0.08)";
      for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 1.5);
      if (playing && Math.sin(t * 9.5) > 0.78) {
        const gy = ((t * 140) % H);
        ctx.fillStyle = "rgba(56,189,248,0.14)"; ctx.fillRect(0, gy, W, 6);
        ctx.fillStyle = "rgba(244,63,94,0.14)"; ctx.fillRect(0, gy + 5, W, 4);
      }
    } else if (sc === "future_inly") {
      // Liquid Chrome Metallic Waves + Toxic Gold & Ice-Blue Reflections
      for (let i = 0; i < 6; i++) {
        const yBase = H * (0.15 + i * 0.14);
        ctx.beginPath();
        for (let x = 0; x <= W; x += 14) {
          const y = yBase + Math.sin(x * 0.011 - t * (1.2 + i * 0.2) + i) * 18;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 3 === 0 ? "rgba(226,232,240,0.22)" : (i % 3 === 1 ? "rgba(245,158,11,0.18)" : "rgba(56,189,248,0.16)");
        ctx.lineWidth = 2.6; ctx.stroke();
      }
    }

    // 2. SONG-SPECIFIC BESPOKE BACKGROUND OVERLAYS (40+ iconic songs!)
    if (sf === "codeine_crazy") {
      // Double-cup glossy swirling purple lean vortex + floating translucent ice cubes
      ctx.save(); ctx.translate(cx, cy);
      for (let r = 0; r < 6; r++) {
        const rad = 55 + r * 44 + ((t * 22) % 44);
        ctx.beginPath(); ctx.ellipse(0, 0, rad * 1.4, rad * 0.65, t * 0.35 + r * 0.4, 0, Math.PI * 2);
        ctx.strokeStyle = r % 2 === 0 ? "rgba(192,132,252,0.34)" : "rgba(147,51,234,0.26)";
        ctx.lineWidth = 2.4; ctx.stroke();
      }
      ctx.restore();
      for (let i = 0; i < 7; i++) {
        const ix = W * (0.1 + i * 0.13) + Math.sin(t + i) * 14;
        const iy = H * (0.25 + (i % 3) * 0.25) + Math.cos(t * 0.9 + i) * 12;
        ctx.save(); ctx.translate(ix, iy); ctx.rotate(t * 0.4 + i);
        ctx.fillStyle = "rgba(243,232,255,0.14)"; ctx.strokeStyle = "rgba(216,180,254,0.35)"; ctx.lineWidth = 1.2;
        ctx.fillRect(-11, -11, 22, 22); ctx.strokeRect(-11, -11, 22, 22);
        ctx.restore();
      }
    } else if (sf === "throw_away") {
      // Legendary 2-part beat switch duality: Left crimson rage fire, Right midnight heartbreak rain!
      const lg = ctx.createLinearGradient(0, 0, W * 0.55, 0);
      lg.addColorStop(0, "rgba(220,38,38,0.28)"); lg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = lg; ctx.fillRect(0, 0, W * 0.55, H);
      const rg = ctx.createLinearGradient(W * 0.45, 0, W, 0);
      rg.addColorStop(0, "rgba(0,0,0,0)"); rg.addColorStop(1, "rgba(37,99,235,0.32)");
      ctx.fillStyle = rg; ctx.fillRect(W * 0.45, 0, W * 0.55, H);
      ctx.strokeStyle = "rgba(147,197,253,0.34)"; ctx.lineWidth = 1.1;
      for (let i = 0; i < 18; i++) {
        const rx = W * 0.52 + ((i * 37) % (W * 0.46));
        const ry = (t * 250 + i * 67) % H;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 16); ctx.stroke();
      }
    } else if (sf === "march_madness") {
      // Sweeping stadium arena spotlights + soaring purple-gold fireworks!
      for (let i = 0; i < 4; i++) {
        const ang = Math.sin(t * (1.2 + i * 0.3) + i) * 0.55;
        ctx.save(); ctx.translate(W * (0.12 + i * 0.25), -10); ctx.rotate(ang);
        const g = ctx.createLinearGradient(0, 0, 0, H * 1.2);
        g.addColorStop(0, i % 2 === 0 ? "rgba(250,204,21,0.26)" : "rgba(192,132,252,0.26)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.lineTo(80, H * 1.2); ctx.lineTo(-80, H * 1.2); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    } else if (sf === "56_nights") {
      // Floating glowing "56" numerals in emerald-purple midnight fog
      ctx.save();
      ctx.font = "800 22px monospace";
      for (let i = 0; i < 8; i++) {
        const nx = ((i * 0.14 + 0.05) * W) + Math.sin(t + i) * 14;
        const ny = ((H - ((t * 24 + i * 68) % (H + 40))) + 20);
        const num = String(((i * 7 + Math.floor(t)) % 56) + 1).padStart(2, "0");
        ctx.fillStyle = i % 2 === 0 ? "rgba(192,132,252,0.28)" : "rgba(52,211,153,0.26)";
        ctx.fillText(num, nx, ny);
      }
      ctx.restore();
    } else if (sf === "mask_off") {
      // Swirling golden-white flute wind ribbons + floating musical notes!
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 10) {
          const y = H * (0.28 + k * 0.22) + Math.sin(x * 0.014 - t * (2.6 + k * 0.4) + k * 2) * 26;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = k === 1 ? "rgba(253,224,71,0.28)" : "rgba(255,255,255,0.22)";
        ctx.lineWidth = 2; ctx.stroke();
      }
      ctx.save();
      ctx.font = "700 20px serif";
      for (let n = 0; n < 7; n++) {
        const nx = ((n * 145 + t * 52) % (W + 40)) - 20;
        const ny = H * 0.5 + Math.sin(nx * 0.015 + n) * (H * 0.3);
        ctx.fillStyle = n % 2 === 0 ? "rgba(254,240,138,0.48)" : "rgba(255,255,255,0.4)";
        ctx.fillText(n % 2 === 0 ? "♪" : "♫", nx, ny);
      }
      ctx.restore();
    } else if (sf === "feds_sweep") {
      // Red & blue police siren light washes sweeping across B&W noir
      const p = Math.sin(t * 7.5);
      const rg = ctx.createRadialGradient(W * 0.15, H * 0.2, 10, W * 0.15, H * 0.2, W * 0.55);
      rg.addColorStop(0, `rgba(239,68,68,${p > 0 ? 0.34 : 0.06})`); rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      const bg = ctx.createRadialGradient(W * 0.85, H * 0.2, 10, W * 0.85, H * 0.2, W * 0.55);
      bg.addColorStop(0, `rgba(59,130,246,${p <= 0 ? 0.34 : 0.06})`); bg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    } else if (sf === "solo") {
      // Lone 3AM silver spotlight beam cutting through soft rain
      const sg = ctx.createLinearGradient(cx, 0, cx, H);
      sg.addColorStop(0, "rgba(248,250,252,0.28)"); sg.addColorStop(1, "rgba(248,250,252,0)");
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.moveTo(cx - 38, 0); ctx.lineTo(cx + 38, 0); ctx.lineTo(cx + 170, H); ctx.lineTo(cx - 170, H); ctx.closePath(); ctx.fill();
    } else if (sf === "serve_base") {
      // Brutal subwoofer shockwave rings pulsing outward
      for (let r = 0; r < 4; r++) {
        const rad = ((t * 145 + r * 95) % (Math.max(W, H) * 0.65));
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(236,72,153,${Math.max(0, 0.45 - rad / (W * 0.65))})`;
        ctx.lineWidth = 3; ctx.stroke();
      }
    } else if (sf === "perkys_calling") {
      // Pulsing midnight blue-violet phone-ring sonar ripples
      for (let r = 0; r < 4; r++) {
        const rad = ((t * 68 + r * 70) % 280);
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(129,140,248,${Math.max(0, 0.42 - rad / 280)})`;
        ctx.lineWidth = 1.8; ctx.stroke();
      }
    } else if (sf === "jet_rocket") {
      // Supersonic glowing jet/rocket slicing diagonally with sparkling contrail!
      const p = (t * 0.28) % 1;
      const jx = -40 + p * (W + 120), jy = H * 0.85 - p * (H * 0.78);
      const tg = ctx.createLinearGradient(jx, jy, jx - 160, jy + 110);
      tg.addColorStop(0, "rgba(255,255,255,0.85)"); tg.addColorStop(0.4, "rgba(56,189,248,0.45)"); tg.addColorStop(1, "rgba(56,189,248,0)");
      ctx.strokeStyle = tg; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(jx, jy); ctx.lineTo(jx - 160, jy + 110); ctx.stroke();
      drawFiveStar(ctx, jx, jy, 6, "#ffffff", 14);
    } else if (sf === "tsunami") {
      // Giant towering bioluminescent teal-purple ocean waves!
      for (let w = 0; w < 4; w++) {
        const baseY = H * (0.58 + w * 0.11);
        ctx.beginPath(); ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 12) {
          const y = baseY + Math.sin(x * 0.015 - t * (2.2 + w * 0.45) + w) * (20 - w * 2) + Math.cos(x * 0.03 - t * 3) * 6;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H); ctx.closePath();
        ctx.fillStyle = w % 2 === 0 ? "rgba(6,182,212,0.16)" : "rgba(124,58,237,0.16)";
        ctx.fill();
      }
    } else if (sf === "trapped_sun") {
      // Blazing golden solar corona behind the card
      const sg = ctx.createRadialGradient(cx, cy, 30, cx, cy, Math.max(W, H) * 0.55);
      sg.addColorStop(0, "rgba(254,240,138,0.34)"); sg.addColorStop(0.45, "rgba(245,158,11,0.22)"); sg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    } else if (sf === "wifi_lit") {
      // Glowing cyan-red WiFi signal arcs radiating from top center
      for (let a = 1; a <= 4; a++) {
        const r = a * 44 + ((t * 36) % 44);
        ctx.beginPath(); ctx.arc(cx, H * 0.12, r, Math.PI * 0.2, Math.PI * 0.8);
        ctx.strokeStyle = a % 2 === 0 ? "rgba(56,189,248,0.3)" : "rgba(239,68,68,0.28)";
        ctx.lineWidth = 2.4; ctx.stroke();
      }
    } else if (sf === "diamonds") {
      // Rotating faceted 3D diamond prisms
      for (let i = 0; i < 6; i++) {
        const dx = W * (0.12 + i * 0.155), dy = H * (0.24 + (i % 2) * 0.52) + Math.sin(t * 1.4 + i) * 10;
        drawDiamondPrism(ctx, dx, dy, 12 + (i % 3) * 4, t * 0.7 + i, i % 2 === 0 ? "#38bdf8" : "#e0f2fe");
      }
    } else if (sf === "demon_eyes") {
      // Glowing crimson beast eyes peering from upper dark mist
      const pulse = 0.55 + Math.sin(t * 3.2) * 0.35;
      ctx.save(); ctx.globalAlpha = pulse; ctx.fillStyle = "#ef4444"; ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.ellipse(cx - 26, H * 0.16, 10, 3.6, 0.22, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 26, H * 0.16, 10, 3.6, -0.22, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (sf === "money_rain" || sf === "blood_money") {
      // Floating glowing $, commas, or emerald bills (with crimson drops for Blood On the Money)
      ctx.save(); ctx.font = "800 18px sans-serif";
      for (let i = 0; i < 12; i++) {
        const mx = ((i * 0.088 + 0.04) * W) + Math.sin(t * 1.5 + i) * 12;
        const my = ((H - ((t * 42 + i * 54) % (H + 40))) + 20);
        ctx.fillStyle = (sf === "blood_money" && i % 3 === 0) ? "rgba(239,68,68,0.45)" : "rgba(74,222,128,0.36)";
        ctx.fillText(i % 2 === 0 ? "$" : ",", mx, my);
      }
      ctx.restore();
    } else if (sf === "snow_blizzard") {
      // Alpine winter snow streaks
      ctx.fillStyle = "rgba(224,242,254,0.55)";
      for (const d of futureDrops) {
        if (playing) { d.y = (d.y + d.spd * dt * 0.85) % 1; d.x = (d.x + Math.sin(t + d.y * 5) * 0.04 * dt + 1) % 1; }
        ctx.beginPath(); ctx.arc(d.x * W, d.y * H, d.s * 1.6, 0, Math.PI * 2); ctx.fill();
      }
    } else if (sf === "sky_lanterns" || sf === "south_france") {
      // Warm drifting Riviera / sky lantern golden bokeh orbs
      for (let i = 0; i < 12; i++) {
        const lx = ((i * 0.092 + 0.05) * W) + Math.sin(t * 0.9 + i) * 16;
        const ly = sf === "sky_lanterns" ? (H - ((t * 26 + i * 58) % (H + 40))) : (H * (0.2 + (i % 4) * 0.2) + Math.cos(t + i) * 12);
        const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 20);
        lg.addColorStop(0, "rgba(254,240,138,0.55)"); lg.addColorStop(1, "rgba(245,158,11,0)");
        ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 20, 0, Math.PI * 2); ctx.fill();
      }
    } else if (sf === "wait_for_u" || sf === "st_lucia") {
      // Warm sunset-gold & ocean-teal rain ripples
      const rg = ctx.createLinearGradient(0, 0, W, H);
      rg.addColorStop(0, "rgba(251,146,60,0.2)"); rg.addColorStop(1, "rgba(20,184,166,0.22)");
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    } else if (sf === "keep_burnin") {
      // Roaring amber-gold fire glow + soaring sparks
      const fg = ctx.createLinearGradient(0, H * 0.4, 0, H);
      fg.addColorStop(0, "rgba(0,0,0,0)"); fg.addColorStop(1, "rgba(245,158,11,0.34)");
      ctx.fillStyle = fg; ctx.fillRect(0, H * 0.4, W, H * 0.6);
    } else if (sf === "photo_copied") {
      // Sweeping stark white-red photocopier scanner beam
      const sx = ((t * 210) % (W + 80)) - 40;
      const sg = ctx.createLinearGradient(sx - 28, 0, sx + 28, 0);
      sg.addColorStop(0, "rgba(255,255,255,0)"); sg.addColorStop(0.5, "rgba(248,113,113,0.36)"); sg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = sg; ctx.fillRect(sx - 28, 0, 56, H);
    }
  }

  // Draw swinging gold Cuban-link chain + iced-out diamond "Slatt" pendant!
  function drawSlattChain(ctx, anchorX, anchorY, length, swingAngle, time) {
    ctx.save();
    ctx.translate(anchorX, anchorY);
    ctx.rotate(swingAngle);

    // Cuban link gold chain segments
    const links = Math.max(5, Math.floor(length / 5.5));
    for (let i = 0; i < links; i++) {
      const ly = i * 5.2;
      ctx.strokeStyle = i % 2 === 0 ? "#facc15" : "#d97706";
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.ellipse(0, ly + 2.5, 2.3, 3.2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Iced-out cursive "Slatt" gold & diamond pendant at bottom of chain
    const py = links * 5.2 + 8;
    ctx.shadowColor = "#facc15";
    ctx.shadowBlur = 10;
    ctx.font = "italic 900 13px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    // Gold backing
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = "#ca8a04";
    ctx.strokeText("Slatt", 0, py);
    // Diamond-white iced fill
    const dg = ctx.createLinearGradient(-18, py - 6, 18, py + 6);
    dg.addColorStop(0, "#ffffff");
    dg.addColorStop(0.5, "#fef08a");
    dg.addColorStop(1, "#ffffff");
    ctx.fillStyle = dg;
    ctx.fillText("Slatt", 0, py);

    // Twinkling diamond sparkles on the pendant
    const glintX = Math.sin(time * 3.8) * 14;
    const glintA = 0.4 + Math.abs(Math.sin(time * 5.5)) * 0.6;
    ctx.globalAlpha = glintA;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(glintX - 4, py - 2); ctx.lineTo(glintX + 4, py - 2);
    ctx.moveTo(glintX, py - 6); ctx.lineTo(glintX, py + 2);
    ctx.stroke();

    ctx.restore();
  }

  // Draw detailed viper/snake head facing right at (x, y)
  function drawSnakeHead(ctx, x, y, bodyCol, eyeCol) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = bodyCol;
    ctx.shadowColor = bodyCol;
    ctx.shadowBlur = 8;

    // Diamond-shaped viper head
    ctx.beginPath();
    ctx.moveTo(11, 0);                 // snout tip
    ctx.quadraticCurveTo(6, -5.5, -2, -6.2);  // upper brow
    ctx.quadraticCurveTo(-8, -5.5, -10, -2.5); // jaw back
    ctx.lineTo(-10, 2.5);
    ctx.quadraticCurveTo(-8, 5.5, -2, 6.2);
    ctx.quadraticCurveTo(6, 5.5, 11, 0);
    ctx.closePath();
    ctx.fill();

    // Subtle darker head scale markings
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath();
    ctx.moveTo(-2, -3); ctx.lineTo(3, 0); ctx.lineTo(-2, 3); ctx.lineTo(-6, 0); ctx.closePath();
    ctx.fill();

    // Glowing reptilian eye
    ctx.fillStyle = eyeCol;
    ctx.shadowColor = eyeCol;
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.ellipse(2.5, -2.4, 2.0, 1.2, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // Vertical slit pupil
    ctx.fillStyle = "#09090b";
    ctx.fillRect(2.2, -3.5, 0.7, 2.2);

    ctx.restore();
  }

  // Foreground character/border layer (returns true if it drew a custom cinematic border)
  function drawForeground(canvas, pad, radius, dt, time, state) {
    const cin = state.cinematic;
    if (!cin) return false;
    const sc = cin.scene;
    const isFuture = Boolean(sc && sc.startsWith("future_"));
    if (!isFuture && !["ye_all_the_love", "don_new_life", "iam_music", "carti_vamp", "carti_sky", "thug_slime", "thug_sp5der", "thug_slatt_king", "wayne_lighter", "wayne_martian", "asap_fashion", "asap_longlive", "asap_wild", "asap_livelove", "asap_purple", "asap_testing", "asap_testing_hard", "asap_electric", "asap_ruby"].includes(sc)) {
      return false; // Let BorderFX draw the 100-effect border on top of our cinematic background!
    }

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return true;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }

    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height, bx = pad, by = pad, bw = W - pad * 2, bh = H - pad * 2, br = radius;
    ctx.clearRect(0, 0, W, H);
    const playing = state.isPlaying;
    const v = cin.seedVar || 0.5;

    if (sc === "carti_vamp" || sc === "carti_sky") {
      const isSky = sc === "carti_sky";
      rr(ctx, bx, by, bw, bh, br);
      ctx.strokeStyle = isSky ? "rgba(232,121,249,0.65)" : "rgba(220,38,38,0.82)";
      ctx.lineWidth = 2.1; ctx.shadowColor = isSky ? "#c026d3" : "#dc2626"; ctx.shadowBlur = 14; ctx.stroke();
      ctx.shadowBlur = 0;

      if (!isSky) {
        ctx.fillStyle = "#b91c1c";
        for (const d of drips) {
          const x = bx + br + d.pos * (bw - br * 2);
          const st = (d.len * 0.7) + Math.sin(time * (1.3 + v * 0.5) + d.phase) * 4.5;
          ctx.beginPath();
          ctx.moveTo(x - d.w * 0.55, by + bh);
          ctx.quadraticCurveTo(x - d.w * 0.2, by + bh + st * 0.7, x, by + bh + st);
          ctx.quadraticCurveTo(x + d.w * 0.2, by + bh + st * 0.7, x + d.w * 0.55, by + bh);
          ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.arc(x, by + bh + st, d.w * 0.34, 0, Math.PI * 2); ctx.fill();
        }
      }

      if (playing && bats.length < (isSky ? 6 : 9) && Math.random() < (isSky ? 0.06 : 0.1)) {
        const left = Math.random() < 0.5;
        const depth = Math.random();
        bats.push({
          x: left ? bx - 6 : bx + bw + 6,
          y: by + bh * (0.2 + Math.random() * 0.7),
          vx: (left ? 1 : -1) * ((isSky ? 24 : 36) + depth * 52),
          vy: -(8 + Math.random() * 20),
          size: 6 + depth * 10,
          flap: Math.random() * 6,
          life: 1,
          col: isSky ? "#f0abfc" : (depth > 0.65 ? "#180407" : "#ef4444"),
          eyes: !isSky && depth > 0.65,
        });
      }
    } else if (sc === "thug_slime") {
      rr(ctx, bx, by, bw, bh, br);
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.4; ctx.shadowColor = "#22c55e"; ctx.shadowBlur = 14; ctx.stroke();
      ctx.shadowBlur = 0;
      for (const d of drips) {
        const x = bx + br + d.pos * (bw - br * 2);
        const st = (d.len * 0.8) + Math.sin(time * (1.5 + v * 0.5) + d.phase) * 5;
        const sg = ctx.createLinearGradient(x, by, x, by + st);
        sg.addColorStop(0, "#22c55e"); sg.addColorStop(1, "#bef264");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.moveTo(x - d.w * 0.7, by);
        ctx.quadraticCurveTo(x - d.w * 0.25, by + st * 0.75, x, by + st);
        ctx.quadraticCurveTo(x + d.w * 0.25, by + st * 0.75, x + d.w * 0.7, by);
        ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.arc(x, by + st, d.w * 0.4, 0, Math.PI * 2); ctx.fill();
      }
      // Swinging iced-out Slatt chain hanging from top-right
      const swing = playing ? Math.sin(time * (2.1 + v * 0.6)) * 0.22 : 0.04;
      drawSlattChain(ctx, bx + bw - 54, by + 2, 34, swing, time);
    } else if (sc === "thug_sp5der") {
      rr(ctx, bx, by, bw, bh, br);
      ctx.strokeStyle = "rgba(244,114,182,0.55)"; ctx.lineWidth = 1.6; ctx.shadowColor = "#ec4899"; ctx.shadowBlur = 10; ctx.stroke();
      drawCornerWeb(ctx, bx + 4, by + 4, 1, 1, "#f472b6");
      drawCornerWeb(ctx, bx + bw - 4, by + 4, -1, 1, "#fde047");
      drawCornerWeb(ctx, bx + 4, by + bh - 4, 1, -1, "#fde047");
      drawCornerWeb(ctx, bx + bw - 4, by + bh - 4, -1, -1, "#f472b6");
      const spY = by + 18 + Math.sin(time * (1.6 + v * 0.6)) * 13;
      const spX = bx + bw - 26;
      ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(spX, by); ctx.lineTo(spX, spY); ctx.stroke();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(spX, spY, 3.2, 0, Math.PI * 2); ctx.fill();
      // Swinging Slatt chain hanging from top-left
      const swing = playing ? Math.sin(time * (1.8 + v * 0.5) + 1.2) * 0.2 : -0.03;
      drawSlattChain(ctx, bx + 54, by + 2, 32, swing, time);
    } else if (sc === "thug_slatt_king") {
      // Gold-emerald royal Slatt border + slithering neon snake gliding around perimeter + dual swinging Slatt chains!
      rr(ctx, bx, by, bw, bh, br);
      ctx.strokeStyle = "rgba(250,204,21,0.55)"; ctx.lineWidth = 1.9; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12; ctx.stroke();
      if (playing) {
        const hu = (time * (0.16 + v * 0.08)) % 1;
        ctx.beginPath();
        for (let k = 0; k < 42; k++) {
          const pt = ptOnRect(hu - k * 0.004, bx, by, bw, bh, br);
          const wig = Math.sin(k * 0.55 - time * 10) * 2.4;
          k === 0 ? ctx.moveTo(pt.x + wig, pt.y + wig) : ctx.lineTo(pt.x + wig, pt.y + wig);
        }
        ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3.0; ctx.shadowColor = "#22c55e"; ctx.shadowBlur = 10; ctx.stroke();
      }
      const sw1 = playing ? Math.sin(time * (2.0 + v * 0.5)) * 0.22 : 0.02;
      const sw2 = playing ? Math.sin(time * (2.0 + v * 0.5) + 2.1) * 0.2 : -0.02;
      drawSlattChain(ctx, bx + 56, by + 2, 30, sw1, time);
      drawSlattChain(ctx, bx + bw - 56, by + 2, 34, sw2, time);
    } else if (sc === "wayne_lighter") {
      rr(ctx, bx, by, bw, bh, br);
      ctx.strokeStyle = "rgba(251,191,36,0.75)"; ctx.lineWidth = 2.1; ctx.shadowColor = "#f59e0b"; ctx.shadowBlur = 16; ctx.stroke();
      if (playing) {
        for (let i = 0; i < 16; i++) {
          const fx = bx + br + (i / 15) * (bw - br * 2);
          const fh = 9 + Math.abs(Math.sin(time * (8.5 + v * 2) + i * 1.7)) * 15;
          const fg = ctx.createLinearGradient(fx, by + bh, fx, by + bh - fh);
          fg.addColorStop(0, "rgba(234,88,12,0.75)"); fg.addColorStop(0.6, "rgba(251,191,36,0.55)"); fg.addColorStop(1, "rgba(254,240,138,0)");
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.moveTo(fx - 7, by + bh); ctx.quadraticCurveTo(fx + Math.sin(time * 12 + i) * 4, by + bh - fh, fx + 7, by + bh); ctx.fill();
        }
        if (Math.random() < 0.48) {
          const pt = ptOnRect(0.45 + Math.random() * 0.4, bx, by, bw, bh, br);
          fgParts.push({ x: pt.x, y: pt.y, vx: (Math.random() - 0.5) * 20, vy: -(16 + Math.random() * 24), life: 1, r: 1.5, c: "#fef08a" });
        }
      }
    } else if (sc === "wayne_martian") {
      rr(ctx, bx, by, bw, bh, br);
      ctx.strokeStyle = "rgba(74,222,128,0.5)"; ctx.lineWidth = 1.6; ctx.shadowColor = "#22c55e"; ctx.shadowBlur = 12; ctx.stroke();
      const ux = bx + bw * 0.5 + Math.sin(time * (1.1 + v * 0.4)) * (bw * 0.34);
      const uy = by - 5 + Math.cos(time * 3) * 2;
      const bg = ctx.createLinearGradient(ux, uy, ux, by + 36);
      bg.addColorStop(0, "rgba(74,222,128,0.45)"); bg.addColorStop(1, "rgba(74,222,128,0)");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.moveTo(ux - 6, uy + 4); ctx.lineTo(ux + 6, uy + 4); ctx.lineTo(ux + 24, by + 36); ctx.lineTo(ux - 24, by + 36); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#c084fc"; ctx.beginPath(); ctx.arc(ux, uy - 2, 5.8, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.ellipse(ux, uy + 1, 12.5, 3.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#4ade80"; ctx.beginPath(); ctx.arc(ux - 5.5, uy + 1, 1.3, 0, Math.PI * 2); ctx.arc(ux, uy + 1.5, 1.3, 0, Math.PI * 2); ctx.arc(ux + 5.5, uy + 1, 1.3, 0, Math.PI * 2); ctx.fill();
    } else if (sc === "asap_fashion" || sc === "asap_longlive" || sc === "asap_wild" || sc === "asap_livelove" || sc === "asap_purple") {
      const kick = sc === "asap_wild" && playing && (time % 0.5) < 0.1 ? Math.pow(1 - (time % 0.5) / 0.1, 2) : 0;
      const starCol = sc === "asap_livelove" || sc === "asap_purple" ? "#d8b4fe" : "#fde68a";
      rr(ctx, bx, by, bw, bh, br);
      ctx.strokeStyle = `rgba(255,255,255,${0.28 + kick * 0.6})`;
      ctx.lineWidth = 1.5 + kick * 1.6; ctx.shadowColor = starCol; ctx.shadowBlur = 8 + kick * 14; ctx.stroke();
      ctx.shadowBlur = 0;

      // Crisp 35mm viewfinder corner brackets
      ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 1.5;
      const cl = 13;
      [[bx - 3, by - 3, 1, 1], [bx + bw + 3, by - 3, -1, 1], [bx - 3, by + bh + 3, 1, -1], [bx + bw + 3, by + bh + 3, -1, -1]].forEach(([cx2, cy2, sx, sy]) => {
        ctx.beginPath(); ctx.moveTo(cx2, cy2 + sy * cl); ctx.lineTo(cx2, cy2); ctx.lineTo(cx2 + sx * cl, cy2); ctx.stroke();
      });

      if (playing) {
        const hu = (time * (sc === "asap_wild" ? 0.34 : 0.18 + v * 0.06)) % 1;
        ctx.beginPath();
        for (let k = 0; k < 28; k++) { const pt = ptOnRect(hu - k * 0.004, bx, by, bw, bh, br); k === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y); }
        ctx.strokeStyle = starCol; ctx.lineWidth = 2.0; ctx.shadowColor = starCol; ctx.shadowBlur = 11; ctx.stroke();

        if ((sc === "asap_fashion" || sc === "asap_wild") && Math.random() < (sc === "asap_fashion" ? 0.15 : 0.11)) {
          const pt = ptOnRect(Math.random(), bx, by, bw, bh, br);
          const g = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, 26);
          g.addColorStop(0, "#ffffff"); g.addColorStop(0.35, "rgba(254,240,138,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(pt.x, pt.y, 26, 0, Math.PI * 2); ctx.fill();
        }
        if (Math.random() < 0.22) {
          const pt = ptOnRect(Math.random(), bx, by, bw, bh, br);
          fgParts.push({ x: pt.x, y: pt.y, vx: (Math.random() - 0.5) * 14, vy: -(6 + Math.random() * 12), life: 1, r: 2.2, c: Math.random() < 0.5 ? "#ffffff" : starCol });
        }
      }
    } else if (sc === "asap_testing" || sc === "asap_testing_hard") {
      rr(ctx, bx, by, bw, bh, br);
      ctx.setLineDash([12, 8]);
      ctx.lineDashOffset = playing ? -time * (sc === "asap_testing_hard" ? 68 : 44) : 0;
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 10; ctx.stroke();
      ctx.setLineDash([]); ctx.shadowBlur = 0;
      drawCrashTarget(ctx, bx + 4, by + 4, 9, playing ? time * 1.6 : 0);
      drawCrashTarget(ctx, bx + bw - 4, by + 4, 9, playing ? -time * 1.6 : 0);
    } else if (sc === "asap_electric") {
      rr(ctx, bx, by, bw, bh, br);
      ctx.strokeStyle = "rgba(56,189,248,0.35)"; ctx.lineWidth = 1.4; ctx.stroke();
      if (playing) {
        for (let b = 0; b < 2; b++) {
          const hu = (time * 0.4 + b * 0.5) % 1;
          ctx.beginPath();
          for (let k = 0; k < 22; k++) { const pt = ptOnRect(hu - k * 0.005, bx, by, bw, bh, br); const j = (Math.random() - 0.5) * 4.2; k === 0 ? ctx.moveTo(pt.x + j, pt.y + j) : ctx.lineTo(pt.x + j, pt.y + j); }
          ctx.strokeStyle = b === 0 ? "#38bdf8" : "#e879f9"; ctx.lineWidth = 1.9; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 12; ctx.stroke();
        }
      }
    } else if (sc === "asap_ruby") {
      rr(ctx, bx, by, bw, bh, br);
      ctx.strokeStyle = "rgba(244,63,94,0.45)"; ctx.lineWidth = 1.6; ctx.stroke();
      if (playing) {
        for (let i = 0; i < 12; i++) {
          const pt = ptOnRect((i / 12 + time * 0.06) % 1, bx, by, bw, bh, br);
          ctx.beginPath(); ctx.arc(pt.x, pt.y, i % 3 === 0 ? 3.2 : 1.9, 0, Math.PI * 2);
          ctx.fillStyle = i % 3 === 0 ? "#f43f5e" : "#e2e8f0"; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 8; ctx.fill();
        }
      }
    } else if (sc === "ye_all_the_love") {
      drawAllTheLoveFg(ctx, bx, by, bw, bh, br, dt, time, playing);
    } else if (sc === "don_new_life") {
      drawNewLifeFg(ctx, bx, by, bw, bh, br, dt, time, playing);
    } else if (sc === "iam_music") {
      drawIamMusicFg(ctx, bx, by, bw, bh, br, dt, time, playing, cin.iamMeta);
    } else if (isFuture) {
      drawFutureForeground(ctx, bx, by, bw, bh, br, dt, time, cin, playing);
    }

    for (let i = bats.length - 1; i >= 0; i--) {
      const b = bats[i];
      b.x += b.vx * dt; b.y += b.vy * dt; b.flap += dt * 16; b.life -= dt * 0.45;
      if (b.life <= 0) { bats.splice(i, 1); continue; }
      ctx.globalAlpha = Math.min(1, b.life * 1.5);
      ctx.shadowColor = b.eyes ? "#dc2626" : b.col; ctx.shadowBlur = b.eyes ? 12 : 6;
      drawRealisticBat(ctx, b.x, b.y, b.size, b.flap, b.col, b.vx * 0.004, b.eyes);
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 6;
    for (let i = fgParts.length - 1; i >= 0; i--) {
      const p = fgParts[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * 1.3;
      if (p.life <= 0) { fgParts.splice(i, 1); continue; }
      ctx.globalAlpha = p.life * 0.9; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    return true;
  }

  function drawFutureForeground(ctx, bx, by, bw, bh, br, dt, time, cin, playing) {
    const sc = cin.scene;
    const sf = cin.songFx || "album_sig";
    const v = cin.seedVar || 0.5;
    const t = playing ? time : 1.2;

    // Album-specific signature palette for border glow & orbiting tracers
    const themes = {
      future_pluto:       ["#38bdf8", "#a855f7", "#e0f2fe"],
      future_honest:      ["#facc15", "#f59e0b", "#fef9c3"],
      future_monster:     ["#dc2626", "#9333ea", "#fca5a5"],
      future_beastmode:   ["#facc15", "#38bdf8", "#fef08a"],
      future_56nights:    ["#a855f7", "#10b981", "#e9d5ff"],
      future_ds2:         ["#06b6d4", "#a855f7", "#ec4899"],
      future_purplereign: ["#9333ea", "#c084fc", "#f5d0fe"],
      future_evol:        ["#ef4444", "#f97316", "#fde047"],
      future_future:      ["#e4e4e7", "#71717a", "#ffffff"],
      future_hndrxx:      ["#f8fafc", "#c4b5fd", "#e2e8f0"],
      future_bm2:         ["#ef4444", "#facc15", "#fecaca"],
      future_wizrd:       ["#10b981", "#a855f7", "#6ee7b7"],
      future_saveme:      ["#e879f9", "#38bdf8", "#f5d0fe"],
      future_highofflife: ["#fbbf24", "#f97316", "#fef3c7"],
      future_inly:        ["#e2e8f0", "#f59e0b", "#38bdf8"],
      future_mixtapepluto:["#c084fc", "#f43f5e", "#fde047"],
    };
    const [c1, c2, c3] = themes[sc] || ["#a855f7", "#06b6d4", "#ffffff"];

    // 1. Sleek dual-tone album perimeter frame
    const bg = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    bg.addColorStop(0, c1); bg.addColorStop(0.5, c2); bg.addColorStop(1, c3);
    rr(ctx, bx, by, bw, bh, br);
    ctx.strokeStyle = bg; ctx.globalAlpha = 0.44; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.globalAlpha = 1;

    // 2. Orbiting glowing tracers around the card edge (speed & count varied per song!)
    const tracerCount = sf === "seven_rings" ? 7 : (sf === "speed_night" ? 4 : (2 + (cin.variant % 2)));
    const spd = (sf === "speed_night" ? 0.24 : 0.085 + v * 0.06) * (playing ? 1 : 0);
    for (let k = 0; k < tracerCount; k++) {
      const head = (t * spd + k / tracerCount) % 1;
      ctx.beginPath();
      const tailSteps = sf === "seven_rings" ? 10 : 18;
      for (let s = 0; s < tailSteps; s++) {
        const pt = ptOnRect(head - s * 0.0045, bx, by, bw, bh, br);
        s === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = k % 2 === 0 ? c1 : c2;
      ctx.lineWidth = sf === "seven_rings" ? 2.4 : 2.1;
      ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 11; ctx.stroke();
      const tip = ptOnRect(head, bx, by, bw, bh, br);
      if (sf === "seven_rings") {
        ctx.beginPath(); ctx.arc(tip.x, tip.y, 4.2, 0, Math.PI * 2);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.4; ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(tip.x, tip.y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff"; ctx.fill();
      }
    }
    ctx.shadowBlur = 0;

    // 3. Album & Song signature foreground accents
    if (sc === "future_ds2" || sc === "future_purplereign" || sf === "codeine_crazy" || sf === "drought") {
      // Glossy dripping purple / cyan lean droplets hanging along the top edge of the card!
      for (const d of drips) {
        const x = bx + br + d.pos * (bw - br * 2);
        const drop = d.len + Math.sin(t * (1.2 + v * 0.4) + d.phase) * 5;
        const dg = ctx.createLinearGradient(x, by, x, by + drop);
        dg.addColorStop(0, sc === "future_ds2" ? "#06b6d4" : "#9333ea");
        dg.addColorStop(1, sf === "codeine_crazy" ? "#e879f9" : "#a855f7");
        ctx.fillStyle = dg;
        ctx.beginPath();
        ctx.moveTo(x - d.w * 0.48, by);
        ctx.quadraticCurveTo(x - d.w * 0.16, by + drop * 0.72, x, by + drop);
        ctx.quadraticCurveTo(x + d.w * 0.16, by + drop * 0.72, x + d.w * 0.48, by);
        ctx.closePath(); ctx.fill();
      }
    } else if (sc === "future_evol" || sf === "low_life") {
      // Burning crimson rose emblems pinned on top corners + drifting fire embers!
      drawBurningRose(ctx, bx + 6, by + 6, 11, t, 0.9);
      drawBurningRose(ctx, bx + bw - 6, by + 6, 11, t + 1.2, 0.9);
    } else if (sc === "future_pluto" || sc === "future_mixtapepluto") {
      // Mini ringed Pluto badge orbiting the top-right corner!
      drawPlutoPlanet(ctx, bx + bw - 8, by + 8, 9, t * 1.4, c1, c2, c3);
    } else if (sf === "diamonds" || sc === "future_honest" || sc === "future_highofflife") {
      // Sparkling faceted diamond corner glints
      drawDiamondPrism(ctx, bx + 8, by + 8, 7.5, t * 0.9, c1);
      drawDiamondPrism(ctx, bx + bw - 8, by + 8, 7.5, -t * 0.9, c3);
    } else if (sf === "katana") {
      // Periodic diagonal golden katana slash flash across corner
      if (playing && Math.sin(t * 4.2) > 0.84) {
        ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.4; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.moveTo(bx + bw - 48, by - 6); ctx.lineTo(bx + bw + 8, by + 50); ctx.stroke();
        ctx.shadowBlur = 0;
      }
    } else if (sf === "tracers") {
      // Metallic spark bursts along the edge
      if (playing && Math.random() < 0.32) {
        const pt = ptOnRect(Math.random(), bx, by, bw, bh, br);
        fgParts.push({ x: pt.x, y: pt.y, vx: (Math.random() - 0.5) * 45, vy: -(12 + Math.random() * 25), life: 0.9, r: 2.3, c: Math.random() < 0.5 ? "#fde047" : "#fb923c" });
      }
    }

    // Subtle rising ambient stardust particles matched to album palette
    if (playing && Math.random() < 0.22) {
      const pt = ptOnRect(Math.random(), bx, by, bw, bh, br);
      fgParts.push({
        x: pt.x, y: pt.y,
        vx: (Math.random() - 0.5) * 14,
        vy: -(7 + Math.random() * 14),
        life: 0.95, r: 2.1,
        c: Math.random() < 0.5 ? c1 : c3
      });
    }
  }

  // Special Progress Bars (Concorde Mach Cone, Carti Vampire Fangs, Carti/Yeezus Rage Waveform, Don Toliver OCTANE Nitrous)
  function drawSpecialBar(canvas, tipEl, ratio, time, state) {
    const mode = state.cinematic?.specialBar;
    if (!mode) return false;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return true;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }

    if (tipEl) tipEl.style.display = "none";
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const w = rect.width, h = rect.height, mid = h / 2;
    const ex = Math.max(18, Math.min(w - 18, ratio * w));
    const playing = state.isPlaying;
    ctx.clearRect(0, 0, w, h);

    ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(w - 4, mid);
    ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.stroke();

    if (mode === "concorde") {
      const g = ctx.createLinearGradient(0, 0, ex, 0);
      g.addColorStop(0, "rgba(254,243,199,0.1)"); g.addColorStop(0.7, state.palette.accent); g.addColorStop(1, "#ffffff");
      ctx.strokeStyle = g; ctx.lineWidth = 2.1; ctx.shadowColor = state.palette.accent; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(4, mid - 2); ctx.lineTo(ex - 12, mid - 1.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, mid + 2); ctx.lineTo(ex - 12, mid + 1.5); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(ex + 16, mid); ctx.lineTo(ex - 6, mid - 10); ctx.moveTo(ex + 16, mid); ctx.lineTo(ex - 6, mid + 10); ctx.stroke();
      drawConcorde(ctx, ex, mid + (playing ? Math.sin(time * 3) * 1.1 : 0), 0.92, "#ffffff");
    } else if (mode === "vamp_fangs") {
      const g = ctx.createLinearGradient(0, 0, ex, 0);
      g.addColorStop(0, "#7f1d1d"); g.addColorStop(0.8, "#dc2626"); g.addColorStop(1, "#fecaca");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid); ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 12; ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.moveTo(ex - 5, mid - 1); ctx.lineTo(ex - 2.5, mid + 8); ctx.lineTo(ex - 0.5, mid - 1); ctx.fill();
      ctx.beginPath(); ctx.moveTo(ex + 0.5, mid - 1); ctx.lineTo(ex + 2.5, mid + 8); ctx.lineTo(ex + 5, mid - 1); ctx.fill();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(ex + 2.5, mid + 8.5, 1.3, 0, Math.PI * 2); ctx.fill();
    } else if (mode === "carti_rage") {
      ctx.beginPath(); ctx.moveTo(4, mid);
      const segs = Math.max(10, Math.floor(ex / 7));
      for (let i = 1; i <= segs; i++) {
        const px = 4 + ((ex - 4) * i) / segs;
        ctx.lineTo(px, mid + (playing ? Math.sin(i * 2.1 + time * 26) * 4.5 : 0));
      }
      ctx.strokeStyle = "#ff2a2a"; ctx.lineWidth = 2.8; ctx.shadowColor = "#ff1a1a"; ctx.shadowBlur = 14; ctx.stroke();
    } else if (mode === "thug_snake") {
      // Viper head at start (left) + extending glowing forked snake tongue across the bar!
      const sc = state.cinematic?.scene;
      const headCol = sc === "thug_sp5der" ? "#f472b6" : sc === "thug_slatt_king" ? "#facc15" : "#22c55e";
      const eyeCol = sc === "thug_slatt_king" ? "#ef4444" : "#fef08a";
      const tongueCol = sc === "thug_sp5der" ? "#fb7185" : "#ef4444";

      const startX = 18;
      const tipX = Math.max(startX + 10, Math.min(w - 10, ratio * w));
      const flick = playing ? Math.sin(time * 16) * 2.2 : 0;

      // Extending undulating snake tongue from snake mouth to current progress
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(startX, mid);
      for (let x = startX; x <= tipX - 7; x += 5) {
        const wave = playing ? Math.sin(x * 0.08 - time * 12) * 1.4 : 0;
        ctx.lineTo(x, mid + wave);
      }
      ctx.strokeStyle = tongueCol;
      ctx.lineWidth = 2.6;
      ctx.shadowColor = tongueCol;
      ctx.shadowBlur = playing ? 11 : 4;
      ctx.stroke();

      // Iconic forked V-shaped tongue tips flicking at the end!
      ctx.beginPath();
      ctx.moveTo(tipX - 7, mid + flick * 0.3);
      ctx.lineTo(tipX + 2, mid - 4.2 + flick);
      ctx.moveTo(tipX - 7, mid + flick * 0.3);
      ctx.lineTo(tipX + 2, mid + 4.2 + flick);
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.restore();

      // Snake head anchored at the start of the bar
      drawSnakeHead(ctx, 11, mid, headCol, eyeCol);
    } else if (mode === "asap_testing") {
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4.2; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 10; ctx.stroke();
      ctx.shadowBlur = 0;
      drawCrashTarget(ctx, ex, mid, 6.6, playing ? time * 3.5 : 0);
    } else if (mode === "asap_lsd") {
      const g = ctx.createLinearGradient(0, 0, ex, 0);
      g.addColorStop(0, "#a855f7"); g.addColorStop(0.5, "#f472b6"); g.addColorStop(1, "#38bdf8");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = g; ctx.lineWidth = 4.2; ctx.shadowColor = "#f472b6"; ctx.shadowBlur = 13; ctx.stroke();
      drawFiveStar(ctx, ex, mid, 6, "#ffffff", 10);
    } else if (mode === "asap_star") {
      const sc = state.cinematic?.scene;
      const starCol = (sc === "asap_livelove" || sc === "asap_purple") ? "#d8b4fe" : (sc === "asap_ruby" ? "#f43f5e" : "#fde68a");
      ctx.beginPath();
      for (let x = 4; x <= ex; x += 4) {
        const y = mid + (playing ? Math.sin(x * 0.05 - time * 5.5) * 1.4 : 0);
        x === 4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      const g = ctx.createLinearGradient(0, 0, ex, 0);
      g.addColorStop(0, "#52525b"); g.addColorStop(0.75, "#e4e4e7"); g.addColorStop(1, starCol);
      ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.shadowColor = starCol; ctx.shadowBlur = 10; ctx.stroke();
      ctx.save();
      ctx.translate(ex, mid + (playing ? Math.sin(ex * 0.05 - time * 5.5) * 1.4 : 0));
      ctx.rotate(playing ? time * 1.6 : 0);
      drawFiveStar(ctx, 0, 0, 5.8, starCol, 9);
      ctx.restore();
    } else if (mode === "octane") {
      const g = ctx.createLinearGradient(0, 0, ex, 0);
      g.addColorStop(0, "#4c1d95"); g.addColorStop(0.75, "#38bdf8"); g.addColorStop(1, "#ffffff");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid); ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 14; ctx.stroke();
      if (playing) {
        const fl = 14 + Math.sin(time * 28) * 6;
        const fg = ctx.createLinearGradient(ex, mid, ex - fl, mid);
        fg.addColorStop(0, "#ffffff"); fg.addColorStop(0.45, "#38bdf8"); fg.addColorStop(1, "rgba(124,58,237,0)");
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.moveTo(ex, mid - 5); ctx.lineTo(ex - fl, mid); ctx.lineTo(ex, mid + 5); ctx.closePath(); ctx.fill();
      }
    } else if (mode === "tpab_poop") {
      // Exclusive Kendrick Lamar — To Pimp a Butterfly flowing poop/sludge progress bar
      const tFlow = playing ? time * 3.8 : 0.8;
      const tipX = Math.max(14, Math.min(w - 14, ratio * w));

      // 1. Thick organic lumpy flowing brown stream
      const topPts = [];
      const botPts = [];
      const step = 4;
      for (let x = 4; x <= tipX; x += step) {
        const bulge = Math.sin(x * 0.11 - tFlow) * 1.45 + Math.sin(x * 0.23 - tFlow * 1.6) * 0.75;
        const sway = Math.sin(x * 0.06 - tFlow * 0.8) * 0.85;
        const halfH = 3.2 + bulge * 0.55;
        topPts.push([x, mid + sway - halfH]);
        botPts.push([x, mid + sway + halfH]);
      }
      if (topPts.length > 1) {
        const bg = ctx.createLinearGradient(0, mid - 6, 0, mid + 7);
        bg.addColorStop(0, "#7c471e");
        bg.addColorStop(0.45, "#5c3314");
        bg.addColorStop(1, "#361b08");

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(topPts[0][0], topPts[0][1]);
        for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i][0], topPts[i][1]);
        ctx.lineTo(tipX + 2, mid);
        for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i][0], botPts[i][1]);
        ctx.closePath();
        ctx.fillStyle = bg;
        ctx.shadowColor = "rgba(42, 20, 6, 0.85)";
        ctx.shadowBlur = 6;
        ctx.fill();

        // Dark sludge outline
        ctx.strokeStyle = "#291406";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Wet glossy specular highlight ribbon flowing along the top
        ctx.beginPath();
        for (let i = 0; i < topPts.length; i++) {
          const hx = topPts[i][0], hy = topPts[i][1] + 1.4;
          i === 0 ? ctx.moveTo(hx, hy) : ctx.lineTo(hx, hy);
        }
        ctx.strokeStyle = "rgba(218, 165, 108, 0.34)";
        ctx.lineWidth = 1.35;
        ctx.lineCap = "round";
        ctx.shadowBlur = 0;
        ctx.stroke();

        // Slow dripping goo droplets along the bottom edge
        const dripCount = Math.min(6, Math.floor((tipX - 20) / 46));
        for (let d = 0; d < dripCount; d++) {
          const dx = 28 + d * 46 + Math.sin(d * 2.1) * 10;
          if (dx >= tipX - 10) continue;
          const cyc = ((playing ? time * 0.55 : 0.3) + d * 0.37) % 1;
          const dropLen = 2.2 + Math.sin(cyc * Math.PI) * 5.2;
          ctx.fillStyle = "#4a270d";
          ctx.beginPath();
          ctx.moveTo(dx - 2.3, mid + 3);
          ctx.quadraticCurveTo(dx - 1.2, mid + 3 + dropLen, dx, mid + 4.4 + dropLen);
          ctx.quadraticCurveTo(dx + 1.2, mid + 3 + dropLen, dx + 2.3, mid + 3);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Subtle greenish-tan wavy stink fumes rising above the stream
      const fumeCount = Math.min(4, Math.max(1, Math.floor(tipX / 75)));
      ctx.save();
      ctx.strokeStyle = "rgba(163, 190, 92, 0.42)";
      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";
      for (let f = 0; f < fumeCount; f++) {
        const fx = Math.min(tipX - 4, (f + 0.7) * (tipX / fumeCount));
        const ph = (playing ? time * 2.4 : 0.5) + f * 1.9;
        const rise = (ph % 1) * 4;
        ctx.globalAlpha = 0.25 + Math.sin((ph % 1) * Math.PI) * 0.4;
        ctx.beginPath();
        ctx.moveTo(fx, mid - 5 - rise * 0.4);
        ctx.quadraticCurveTo(fx + Math.sin(ph * 3) * 2.8, mid - 8.5 - rise * 0.6, fx - Math.sin(ph * 3) * 2.2, mid - 12 - rise * 0.5);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Sculpted 3-tier cartoon poop swirl at the advancing tip
      ctx.save();
      ctx.translate(tipX, mid + 1);
      const bob = playing ? Math.sin(time * 5.5) * 0.7 : 0;
      ctx.translate(0, bob);

      const drawTier = (y, rx, ry, col) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(0, y, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#261205";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      };
      drawTier(3.2, 6.8, 3.2, "#4f2a10");
      drawTier(0.2, 5.2, 2.7, "#633616");
      drawTier(-2.6, 3.4, 2.2, "#75411c");
      // Pointed top curl
      ctx.fillStyle = "#7c471e";
      ctx.beginPath();
      ctx.moveTo(-2.2, -3.6);
      ctx.quadraticCurveTo(0.2, -8.5, 2.8, -6.2);
      ctx.quadraticCurveTo(1.4, -4.4, 2.1, -3.4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#261205";
      ctx.lineWidth = 0.8;
      ctx.stroke();
      // Little glossy shine dots
      ctx.fillStyle = "rgba(235, 190, 140, 0.48)";
      ctx.beginPath();
      ctx.ellipse(-2.3, 2.6, 1.5, 0.7, -0.3, 0, Math.PI * 2);
      ctx.ellipse(-1.6, -0.2, 1.2, 0.55, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 4. Tiny buzzing fly orbiting near the swirl tip
      if (playing) {
        const fa = time * 6.2;
        const bx = tipX + Math.cos(fa) * 9.5;
        const by = mid - 5.5 + Math.sin(fa * 2) * 3.4;
        ctx.save();
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.beginPath();
        ctx.ellipse(bx - 1.3, by - 1.3, 1.7, 0.9, -0.6 + Math.sin(time * 40) * 0.4, 0, Math.PI * 2);
        ctx.ellipse(bx + 1.3, by - 1.3, 1.7, 0.9, 0.6 - Math.sin(time * 40) * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#18181b";
        ctx.beginPath();
        ctx.arc(bx, by, 1.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (mode === "ye_all_the_love") {
      drawAllTheLoveBar(ctx, w, h, mid, ex, time, playing, state);
    } else if (mode === "don_new_life") {
      drawNewLifeBar(ctx, w, h, mid, ex, time, playing);
    } else if (mode.startsWith("iam_")) {
      drawIamMusicBar(ctx, w, h, mid, ex, time, mode, playing, state.cinematic?.iamMeta);
    } else if (mode.startsWith("future_")) {
      drawFutureBar(ctx, w, h, mid, ex, ratio, time, mode, playing, state);
    }
    ctx.restore();
    return true;
  }

  function drawFutureBar(ctx, w, h, mid, ex, ratio, time, mode, playing, state) {
    const t = playing ? time : 1.0;
    if (mode === "future_lean") {
      // Glossy purple-cyan swirling liquid bar + rising Sprite fizz bubbles!
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "#581c87"); g.addColorStop(0.5, "#a855f7"); g.addColorStop(0.85, "#06b6d4"); g.addColorStop(1, "#f0abfc");
      ctx.beginPath();
      for (let x = 4; x <= ex; x += 4) {
        const y = mid + (playing ? Math.sin(x * 0.08 - t * 6.5) * 1.6 : 0);
        x === 4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = g; ctx.lineWidth = 4.6; ctx.shadowColor = "#a855f7"; ctx.shadowBlur = 12; ctx.stroke();
      ctx.shadowBlur = 0;
      // Rising Sprite fizz bubbles along the bar
      for (let b = 0; b < 7; b++) {
        const bx = 12 + ((b * 47 + t * 22) % Math.max(16, ex - 16));
        const by = mid - ((t * 14 + b * 5) % 9);
        ctx.fillStyle = b % 2 === 0 ? "rgba(224,242,254,0.85)" : "rgba(240,171,252,0.8)";
        ctx.beginPath(); ctx.arc(bx, by, 1.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#f5d0fe"; ctx.shadowColor = "#e879f9"; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(ex, mid, 4.4, 0, Math.PI * 2); ctx.fill();
    } else if (mode === "future_pluto") {
      const isMix = state.cinematic?.scene === "future_mixtapepluto";
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, isMix ? "#581c87" : "#1e3a8a");
      g.addColorStop(0.6, isMix ? "#c084fc" : "#38bdf8");
      g.addColorStop(1, isMix ? "#f43f5e" : "#ffffff");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = g; ctx.lineWidth = 3.8; ctx.shadowColor = isMix ? "#c084fc" : "#38bdf8"; ctx.shadowBlur = 12; ctx.stroke();
      drawPlutoPlanet(ctx, ex, mid, 5.4, t * 2.2, isMix ? "#c084fc" : "#38bdf8", isMix ? "#4c1d95" : "#1e1b4b", isMix ? "#f43f5e" : "#e0f2fe");
    } else if (mode === "future_gold") {
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "#78350f"); g.addColorStop(0.65, "#f59e0b"); g.addColorStop(1, "#fef08a");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = g; ctx.lineWidth = 4.2; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12; ctx.stroke();
      drawDiamondPrism(ctx, ex, mid, 6.4, t * 2.1, "#fef08a");
    } else if (mode === "future_monster") {
      ctx.beginPath(); ctx.moveTo(4, mid);
      const segs = Math.max(10, Math.floor(ex / 8));
      for (let i = 1; i <= segs; i++) {
        const px = 4 + ((ex - 4) * i) / segs;
        ctx.lineTo(px, mid + (playing ? Math.sin(i * 2.4 - t * 18) * 3.8 : 0));
      }
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "#581c87"); g.addColorStop(0.6, "#dc2626"); g.addColorStop(1, "#fca5a5");
      ctx.strokeStyle = g; ctx.lineWidth = 3.2; ctx.shadowColor = "#dc2626"; ctx.shadowBlur = 12; ctx.stroke();
    } else if (mode === "future_keys") {
      // Zaytoven glowing segmented piano-key progress bar
      const is2 = state.cinematic?.scene === "future_bm2";
      const keyW = 10, count = Math.floor((ex - 4) / keyW);
      for (let k = 0; k <= count; k++) {
        const kx = 4 + k * keyW;
        const glow = playing ? (0.65 + 0.35 * Math.sin(t * 7 - k * 0.5)) : 0.7;
        ctx.fillStyle = k % 3 === 0 ? (is2 ? "#ef4444" : "#facc15") : `rgba(255,255,255,${glow})`;
        ctx.fillRect(kx, mid - 3.5, 7, 7);
      }
    } else if (mode === "future_56") {
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "#581c87"); g.addColorStop(0.6, "#10b981"); g.addColorStop(1, "#e9d5ff");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.shadowColor = "#10b981"; ctx.shadowBlur = 11; ctx.stroke();
      // Glowing crescent moon tip
      ctx.save(); ctx.translate(ex, mid);
      ctx.fillStyle = "#fef08a"; ctx.shadowColor = "#fef08a"; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#090a12"; ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(2.5, -1, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (mode === "future_evol") {
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "#7f1d1d"); g.addColorStop(0.6, "#dc2626"); g.addColorStop(1, "#fb923c");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = g; ctx.lineWidth = 4.4; ctx.shadowColor = "#ef4444"; ctx.shadowBlur = 14; ctx.stroke();
      drawBurningRose(ctx, ex, mid, 6.8, t * 2, 1);
    } else if (mode === "future_flute") {
      // Smooth undulating monochrome-gold flute soundwave ribbon
      ctx.beginPath();
      for (let x = 4; x <= ex; x += 4) {
        const y = mid + (playing ? Math.sin(x * 0.09 - t * 8) * 3.1 : 0);
        x === 4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "#71717a"); g.addColorStop(0.7, "#ffffff"); g.addColorStop(1, "#fef08a");
      ctx.strokeStyle = g; ctx.lineWidth = 3.2; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 10; ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.font = "700 13px serif";
      ctx.fillText("♪", ex - 2, mid - 3);
    } else if (mode === "future_hndrxx") {
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "rgba(226,232,240,0.45)"); g.addColorStop(0.65, "#c4b5fd"); g.addColorStop(1, "#ffffff");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = g; ctx.lineWidth = 3.8; ctx.shadowColor = "#c4b5fd"; ctx.shadowBlur = 14; ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ex, mid, 4.6, 0, Math.PI * 2); ctx.fill();
    } else if (mode === "future_wizrd") {
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "#064e3b"); g.addColorStop(0.6, "#10b981"); g.addColorStop(1, "#c084fc");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.shadowColor = "#10b981"; ctx.shadowBlur = 12; ctx.stroke();
      ctx.save(); ctx.translate(ex, mid); ctx.rotate(t * 2.6);
      drawFiveStar(ctx, 0, 0, 6.2, "#6ee7b7", 10);
      ctx.restore();
    } else if (mode === "future_saveme") {
      // Fragile neon-magenta ECG heartbeat pulse bar
      ctx.beginPath();
      for (let x = 4; x <= ex; x += 5) {
        const beat = Math.abs(((x - t * 65) % 60 + 60) % 60 - 30) < 4 ? ((x % 2 === 0 ? -1 : 1) * 5.8) : 0;
        const y = mid + (playing ? beat : 0);
        x === 4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2.6; ctx.shadowColor = "#e879f9"; ctx.shadowBlur = 12; ctx.stroke();
    } else {
      // future_chrome (I NEVER LIKED YOU liquid mercury-silver chrome bar)
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "#334155"); g.addColorStop(0.45, "#e2e8f0"); g.addColorStop(0.75, "#f59e0b"); g.addColorStop(1, "#ffffff");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = g; ctx.lineWidth = 4.4; ctx.shadowColor = "#e2e8f0"; ctx.shadowBlur = 12; ctx.stroke();
      drawDiamondPrism(ctx, ex, mid, 6, t * 1.8, "#ffffff");
    }
  }

  // ========= YE — ALL THE LOVE (BULLY 2026) 7-LAYER + 02:09–02:41 DIVINE TALKBOX ASCENSION =========
  const atlMotes = Array.from({ length: 60 }, (_, i) => ({
    x: (i * 0.083 + 0.04) % 1, y: (i * 0.137 + 0.07) % 1,
    r: 1.1 + (i % 4) * 0.55,
    vy: 0.015 + (i % 5) * 0.006,
    vx: ((i % 2 === 0 ? 1 : -1) * 0.003),
    ph: i * 0.9,
    col: i % 3 === 0 ? "#fde68a" : (i % 3 === 1 ? "#fda4af" : "#ffffff"),
  }));
  const atlWhispers = [
    { x: 0.14, y: 0.24, txt: "فايق عليا", s: 22, ph: 0 },
    { x: 0.84, y: 0.78, txt: "فايق عليا", s: 20, ph: 2.1 },
    { x: 0.85, y: 0.22, txt: "ALL THE SHINE", s: 11, ph: 4.2 },
    { x: 0.12, y: 0.80, txt: "1963 · BEIRUT", s: 11, ph: 1.3 },
  ];
  const atlVeins = [
    [[0, 0.18], [0.06, 0.22], [0.11, 0.19], [0.16, 0.26], [0.22, 0.23]],
    [[0.06, 0.22], [0.09, 0.31], [0.14, 0.35]],
    [[1, 0.78], [0.93, 0.73], [0.87, 0.77], [0.81, 0.69], [0.76, 0.72]],
    [[0.93, 0.73], [0.90, 0.63], [0.85, 0.59]],
    [[1, 0.14], [0.94, 0.18], [0.89, 0.15], [0.84, 0.21]],
    [[0, 0.86], [0.07, 0.82], [0.13, 0.85], [0.19, 0.79]],
  ];
  let atlAscSmooth = 0;

  function getAtlWindow(durationMs) {
    if (!durationMs || durationMs >= 180000) return { start: 129000, peak: 150000, end: 161500 };
    return { start: durationMs * 0.56, peak: durationMs * 0.65, end: durationMs * 0.72 };
  }

  function updateAtlAscension(state, dt) {
    const ms = state.progressMs || 0;
    const win = getAtlWindow(state.durationMs || 230000);
    let target = 0;
    if (ms >= win.start - 1200 && ms <= win.end + 2500) {
      if (ms < win.start + 3500) target = Math.max(0, Math.min(1, (ms - (win.start - 1200)) / 4700));
      else if (ms > win.end - 1000) target = Math.max(0, Math.min(1, ((win.end + 2500) - ms) / 3500));
      else target = ms >= win.peak - 5000 ? 1.0 : 0.82;
    }
    atlAscSmooth += (target - atlAscSmooth) * Math.min(1, (dt || 0.016) * 2.2);
    return atlAscSmooth;
  }

  function drawLevantineStar(ctx, cx, cy, r, rot, strokeCol, fillCol, lineW) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
    for (let k = 0; k < 2; k++) {
      ctx.save(); ctx.rotate((k * Math.PI) / 4);
      ctx.beginPath(); ctx.rect(-r * 0.71, -r * 0.71, r * 1.42, r * 1.42);
      if (fillCol) { ctx.fillStyle = fillCol; ctx.fill(); }
      if (strokeCol) { ctx.strokeStyle = strokeCol; ctx.lineWidth = lineW || 1.2; ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
  }

  function drawAllTheLoveBg(ctx, W, H, cx, cy, dt, time, state) {
    const playing = state.isPlaying;
    const t = playing ? time : 1.6;
    const A = updateAtlAscension(state, dt);

    // Warm Beirut velvet twilight atmospheric wash
    const baseG = ctx.createRadialGradient(W * 0.2, H * 0.22, 20, cx, cy, Math.max(W, H) * 0.78);
    baseG.addColorStop(0, "rgba(217,119,6,0.22)");
    baseG.addColorStop(0.55, "rgba(159,18,57,0.16)");
    baseG.addColorStop(1, "rgba(88,28,135,0.1)");
    ctx.fillStyle = baseG; ctx.fillRect(0, 0, W, H);

    // DIVINE ASCENSION (02:09–02:41): 9 Golden Cathedral God-Rays & Weightless Halo Shockwaves!
    if (A > 0.02) {
      ctx.save();
      const topGlow = ctx.createRadialGradient(cx, -30, 20, cx, 0, Math.max(W, H) * 0.78);
      topGlow.addColorStop(0, `rgba(255,251,235,${0.4 * A})`);
      topGlow.addColorStop(0.38, `rgba(253,230,138,${0.22 * A})`);
      topGlow.addColorStop(0.7, `rgba(251,113,133,${0.09 * A})`);
      topGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = topGlow; ctx.fillRect(0, 0, W, H);

      for (let i = -4; i <= 4; i++) {
        const ang = i * 0.145 + Math.sin(t * 0.45 + i * 0.7) * 0.04;
        ctx.save(); ctx.translate(cx, -40); ctx.rotate(ang);
        const rg = ctx.createLinearGradient(0, 0, 0, H * 1.25);
        rg.addColorStop(0, `rgba(255,255,255,${(0.22 - Math.abs(i) * 0.024) * A})`);
        rg.addColorStop(0.45, `rgba(253,230,138,${(0.16 - Math.abs(i) * 0.018) * A})`);
        rg.addColorStop(1, "rgba(251,113,133,0)");
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(80, H * 1.25); ctx.lineTo(-80, H * 1.25); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      for (let r = 0; r < 4; r++) {
        const p = ((t * 0.18 + r * 0.25) % 1);
        const rad = 110 + p * Math.max(W, H) * 0.56;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(254,240,138,${(1 - p) * 0.4 * A})`;
        ctx.lineWidth = 1.6 + (1 - p) * 1.8; ctx.stroke();
      }
      ctx.restore();
    }

    // Giant rotating Fairuz 1963 Levantine 8-point Gold Mandala
    const rad = Math.min(W, H) * (0.44 + A * 0.12);
    ctx.save();
    ctx.globalAlpha = 0.16 + A * 0.34;
    drawLevantineStar(ctx, cx, cy, rad, t * (0.055 + A * 0.06), A > 0.3 ? "#ffffff" : "rgba(253,230,138,0.65)", null, 1.3 + A * 0.7);
    drawLevantineStar(ctx, cx, cy, rad * 0.76, -t * (0.04 + A * 0.05), "rgba(251,113,133,0.58)", null, 1.1 + A * 0.5);
    if (A > 0.15) drawLevantineStar(ctx, cx, cy, rad * 0.52, t * 0.11, `rgba(254,240,138,${0.8 * A})`, null, 1.1);
    ctx.strokeStyle = `rgba(253,230,138,${0.26 + A * 0.35})`; ctx.lineWidth = 1 + A * 0.5;
    ctx.beginPath(); ctx.arc(cx, cy, rad * 1.02, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, rad * 0.56, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    // André Troutman silky Talkbox synthwave choir ribbons
    const ribCount = A > 0.2 ? 6 : 4;
    for (let r = 0; r < ribCount; r++) {
      ctx.beginPath();
      const baseY = H * (0.20 + (r / Math.max(1, ribCount - 1)) * 0.60);
      for (let x = 0; x <= W; x += 10) {
        const env = Math.sin((x / W) * Math.PI);
        const y = baseY
          + Math.sin(x * 0.009 - t * (1.8 + A * 1.5 + r * 0.3) + r * 1.4) * (20 + A * 26) * env
          + Math.cos(x * 0.022 + t * (2.6 + A * 1.6) + r) * (7 + A * 9) * env;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      const g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, "rgba(253,230,138,0)");
      g.addColorStop(0.35, r % 2 === 0 ? `rgba(254,240,138,${0.24 + A * 0.28})` : `rgba(251,113,133,${0.2 + A * 0.22})`);
      g.addColorStop(0.65, r % 2 === 0 ? `rgba(255,255,255,${0.18 + A * 0.28})` : `rgba(253,230,138,${0.2 + A * 0.24})`);
      g.addColorStop(1, "rgba(253,230,138,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 1.9 + A * 1.1; ctx.stroke();
    }

    // Floating Fairuz Arabic calligraphy whispers
    ctx.save();
    for (const w of atlWhispers) {
      const a = (0.08 + A * 0.14) + Math.sin(t * 0.7 + w.ph) * 0.05;
      ctx.globalAlpha = Math.max(0.02, a);
      ctx.fillStyle = A > 0.4 ? "#ffffff" : "#fde68a";
      ctx.font = w.s > 14 ? `600 ${w.s}px serif` : `700 ${w.s}px monospace`;
      ctx.textAlign = "center";
      ctx.fillText(w.txt, w.x * W + Math.sin(t * 0.4 + w.ph) * 14, w.y * H - A * 16 + Math.cos(t * 0.5 + w.ph) * 10);
    }
    ctx.restore();

    // Rising "all the shine" starlight motes (accelerate upward with vertical light tails during Ascension!)
    const speedMult = 1 + A * 4.2;
    for (const m of atlMotes) {
      if (playing) {
        m.y = (m.y - m.vy * speedMult * dt + 1) % 1;
        m.x = (m.x + m.vx * dt + 1) % 1;
      }
      const mx = m.x * W, my = m.y * H;
      const tw = 0.35 + A * 0.45 + Math.sin(t * 3.5 + m.ph) * 0.3;
      ctx.globalAlpha = Math.max(0.05, Math.min(1, tw));
      if (A > 0.12) {
        const tail = 14 + A * 38;
        const tg = ctx.createLinearGradient(mx, my, mx, my + tail);
        tg.addColorStop(0, m.col); tg.addColorStop(1, "rgba(253,230,138,0)");
        ctx.strokeStyle = tg; ctx.lineWidth = m.r * 0.9;
        ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx, my + tail); ctx.stroke();
      }
      ctx.fillStyle = A > 0.5 ? "#ffffff" : m.col;
      ctx.shadowColor = m.col; ctx.shadowBlur = 8 + A * 10;
      ctx.beginPath(); ctx.arc(mx, my, m.r * (1 + A * 0.35), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  }

  function drawAllTheLoveFg(ctx, bx, by, bw, bh, br, dt, time, playing) {
    const t = playing ? time : 1.6;
    const A = atlAscSmooth;

    // Angelic Golden Light Wings blooming on card flanks during Ascension!
    if (A > 0.05) {
      ctx.save();
      for (const side of [-1, 1]) {
        const ox = side === -1 ? bx : bx + bw;
        const oy = by + bh * 0.52;
        for (let f = 0; f < 5; f++) {
          const len = (11 + (4 - Math.abs(f - 2)) * 3.5) * A;
          const lift = -10 - f * 9;
          ctx.beginPath();
          ctx.moveTo(ox, oy + (f - 2) * 16);
          ctx.quadraticCurveTo(ox + side * len * 0.7, oy + (f - 2) * 18 + lift * 0.4 + Math.sin(t * 2.2 + f) * 2.5, ox + side * len, oy + (f - 2) * 24 + lift);
          const wg = ctx.createLinearGradient(ox, oy, ox + side * len, oy + lift);
          wg.addColorStop(0, `rgba(255,255,255,${0.75 * A})`);
          wg.addColorStop(0.55, `rgba(253,230,138,${0.5 * A})`);
          wg.addColorStop(1, "rgba(251,113,133,0)");
          ctx.strokeStyle = wg; ctx.lineWidth = 2.4 - Math.abs(f - 2) * 0.3;
          ctx.shadowColor = "#fef08a"; ctx.shadowBlur = 12 * A; ctx.lineCap = "round"; ctx.stroke();
        }
      }
      ctx.restore();
    }

    const perG = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    perG.addColorStop(0, "#fef08a"); perG.addColorStop(0.35, "#ffffff");
    perG.addColorStop(0.68, "#fda4af"); perG.addColorStop(1, "#f59e0b");
    rr(ctx, bx, by, bw, bh, br);
    ctx.strokeStyle = perG; ctx.globalAlpha = 0.55 + A * 0.45;
    ctx.lineWidth = 1.8 + A * 1.3;
    if (A > 0.1) { ctx.shadowColor = "#fde68a"; ctx.shadowBlur = 16 * A; }
    ctx.stroke();
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;

    // Twin counter-orbiting Talkbox light ribbons
    const orbSpd = 0.085 + A * 0.08;
    for (let k = 0; k < 2; k++) {
      const head = k === 0 ? (t * orbSpd) % 1 : (1 - (t * orbSpd * 0.85) % 1);
      const dir = k === 0 ? -1 : 1;
      ctx.beginPath();
      for (let s = 0; s < 24; s++) {
        const pt = ptOnRect(head + dir * s * 0.0045, bx, by, bw, bh, br);
        s === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = A > 0.45 ? "#ffffff" : (k === 0 ? "#fde68a" : "#fda4af");
      ctx.lineWidth = 2.4 + A * 1.1; ctx.shadowColor = "#fde68a"; ctx.shadowBlur = 12 + A * 12; ctx.stroke();
      const tip = ptOnRect(head, bx, by, bw, bh, br);
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(tip.x, tip.y, 2.8 + A * 1.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.shadowBlur = 0;

    // 4 Corner Levantine 8-point filigree stars
    [[bx + 6, by + 6, 1], [bx + bw - 6, by + 6, -1], [bx + 6, by + bh - 6, -1], [bx + bw - 6, by + bh - 6, 1]].forEach(([sx, sy, dir]) => {
      ctx.shadowColor = "#fef08a"; ctx.shadowBlur = 9 + A * 14;
      drawLevantineStar(ctx, sx, sy, 6.8 + A * 3, t * (0.65 + A * 1.1) * dir, "#ffffff", `rgba(253,230,138,${0.24 + A * 0.52})`, 1.15 + A * 0.45);
    });
    ctx.shadowBlur = 0;

    if (playing && Math.random() < (0.3 + A * 0.42)) {
      const pt = ptOnRect(Math.random(), bx, by, bw, bh, br);
      fgParts.push({
        x: pt.x, y: pt.y, vx: (Math.random() - 0.5) * 16, vy: -(12 + Math.random() * (18 + A * 42)),
        life: 1, r: 1.8 + Math.random() * (1.2 + A), c: Math.random() < 0.5 ? "#ffffff" : (Math.random() < 0.7 ? "#fde68a" : "#fda4af")
      });
    }
  }

  function drawAllTheLoveBar(ctx, w, h, mid, ex, time, playing, state) {
    const t = playing ? time : 1.6;
    const A = atlAscSmooth;
    const dur = Math.max(1, state.durationMs || 230000);
    const win = getAtlWindow(dur);
    const zx1 = (win.start / dur) * w;
    const zx2 = (win.end / dur) * w;

    // Subtle highlighted golden Talkbox Ascension zone on the progress track
    ctx.save();
    ctx.strokeStyle = `rgba(254,240,138,${0.34 + A * 0.48})`;
    ctx.lineWidth = 5;
    ctx.shadowColor = "#fef08a"; ctx.shadowBlur = 9 + A * 10;
    ctx.beginPath(); ctx.moveTo(zx1, mid); ctx.lineTo(zx2, mid); ctx.stroke();
    drawLevantineStar(ctx, zx1, mid, 3.8, t, "#ffffff", "#fde68a", 0.9);
    ctx.restore();

    // Silky André Troutman Talkbox harmonic waves
    const waveN = A > 0.2 ? 3 : 2;
    for (let k = 0; k < waveN; k++) {
      ctx.beginPath();
      for (let x = 4; x <= ex; x += 4) {
        const inZone = x >= zx1 && x <= zx2 ? 1.4 : 1.0;
        const amp = playing ? (2.8 + A * 3.8 + Math.sin(x * 0.03 - t * 4) * 1.2) * inZone : 0.6;
        const y = mid + Math.sin(x * (0.09 + k * 0.035) - t * (7.5 + A * 3.2 + k * 2) + k * 2.1) * amp;
        x === 4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = k === 0 ? `rgba(251,113,133,${0.65 + A * 0.25})` : (k === 1 ? `rgba(254,240,138,${0.55 + A * 0.4})` : `rgba(255,255,255,${0.7 * A})`);
      ctx.lineWidth = 1.45 + A * 0.45; ctx.stroke();
    }

    // Core liquid Kintsugi gold bar
    const g = ctx.createLinearGradient(4, 0, ex, 0);
    g.addColorStop(0, "#b45309"); g.addColorStop(0.55, "#fde68a"); g.addColorStop(1, "#ffffff");
    ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
    ctx.strokeStyle = g; ctx.lineWidth = 3.8 + A * 1.1;
    ctx.shadowColor = A > 0.4 ? "#ffffff" : "#fbbf24"; ctx.shadowBlur = 13 + A * 12; ctx.stroke();
    ctx.shadowBlur = 0;

    // Rotating 8-point Levantine Star playhead tip
    ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 12 + A * 14;
    drawLevantineStar(ctx, ex, mid, 6.4 + A * 2.4, t * (2.2 + A * 2.4), "#ffffff", "#fde68a", 1.15 + A * 0.35);
    ctx.shadowBlur = 0;
  }

  function drawAllTheLoveCardInner(canvas, time, state) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height;
    ctx.clearRect(0, 0, W, H);
    const t = state.isPlaying ? time : 1.6;
    const A = atlAscSmooth;
    const healPulse = 0.45 + Math.sin(t * 1.6) * 0.22 + A * 0.55;

    if (A > 0.05) {
      const mg = ctx.createLinearGradient(0, H, 0, 0);
      mg.addColorStop(0, `rgba(253,230,138,${0.18 * A})`);
      mg.addColorStop(0.55, `rgba(251,113,133,${0.07 * A})`);
      mg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = mg; ctx.fillRect(0, 0, W, H);
    }

    for (let v = 0; v < atlVeins.length; v++) {
      const pts = atlVeins[v];
      ctx.beginPath();
      pts.forEach(([px, py], i) => { i === 0 ? ctx.moveTo(px * W, py * H) : ctx.lineTo(px * W, py * H); });
      ctx.strokeStyle = A > 0.45 ? `rgba(255,251,235,${0.42 + A * 0.45})` : `rgba(253,230,138,${0.22 + healPulse * 0.34})`;
      ctx.lineWidth = 1.5 + A * 1.3; ctx.shadowColor = "#fbbf24"; ctx.shadowBlur = 10 + A * 14; ctx.stroke();

      const u = ((t * (0.28 + A * 0.35) + v * 0.21) % 1);
      const seg = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
      const localU = u * (pts.length - 1) - seg;
      const sx = (pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * localU) * W;
      const sy = (pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * localU) * H;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(sx, sy, 2.1 + A * 1.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawAllTheLoveCoverHalo(canvas, time, state) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.44;
    ctx.clearRect(0, 0, W, H);
    const t = state.isPlaying ? time : 1.6;
    const A = atlAscSmooth;

    ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * (0.22 + A * 0.35));
    ctx.setLineDash([16, 12, 4, 12]);
    ctx.strokeStyle = `rgba(253,230,138,${0.42 + A * 0.48})`; ctx.lineWidth = 1.25 + A * 0.75;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();

    if (A > 0.08) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-t * 0.45);
      ctx.setLineDash([8, 10]);
      ctx.strokeStyle = `rgba(255,255,255,${0.65 * A})`; ctx.lineWidth = 1.35;
      ctx.shadowColor = "#fef08a"; ctx.shadowBlur = 12 * A;
      ctx.beginPath(); ctx.arc(0, 0, R * 1.09, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]); ctx.restore();
    }

    for (let i = 0; i < 4; i++) {
      const a = t * (0.55 + A * 0.65) + (i * Math.PI) / 2;
      const sx = cx + Math.cos(a) * R, sy = cy + Math.sin(a) * R;
      ctx.save(); ctx.translate(sx, sy);
      ctx.fillStyle = A > 0.4 ? "#ffffff" : (i % 2 === 0 ? "#fef08a" : "#fda4af");
      ctx.shadowColor = "#fef08a"; ctx.shadowBlur = 10 + A * 12;
      const sr = 4 + A * 2.8 + Math.sin(t * 4 + i) * 1.3;
      ctx.beginPath();
      ctx.moveTo(0, -sr); ctx.quadraticCurveTo(0, 0, sr, 0);
      ctx.quadraticCurveTo(0, 0, 0, sr); ctx.quadraticCurveTo(0, 0, -sr, 0);
      ctx.quadraticCurveTo(0, 0, 0, -sr); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawAllTheLoveLyricsBg(canvas, time, state) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height;
    ctx.clearRect(0, 0, W, H);
    const t = state.isPlaying ? time : 1.6;
    const A = atlAscSmooth;

    if (A > 0.08) {
      const lg = ctx.createRadialGradient(W * 0.5, 0, 10, W * 0.5, H * 0.4, W * 0.7);
      lg.addColorStop(0, `rgba(254,240,138,${0.28 * A})`); lg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
    }
    ctx.globalAlpha = 0.14 + A * 0.25;
    drawLevantineStar(ctx, W * 0.84, H * 0.5, 92 + A * 16, t * (0.08 + A * 0.08), A > 0.4 ? "#ffffff" : "#fde68a", null, 1.3);
    drawLevantineStar(ctx, W * 0.84, H * 0.5, 65 + A * 12, -t * 0.08, "#fda4af", null, 1.1);
    ctx.globalAlpha = 0.22 + A * 0.3;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const y = H * 0.5 + Math.sin(x * 0.018 - t * (2.8 + A * 2.2)) * (14 + A * 14) * Math.sin((x / W) * Math.PI);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = A > 0.4 ? "#ffffff" : "#fde68a"; ctx.lineWidth = 1.6 + A; ctx.stroke();
    ctx.restore();
  }

  function getAllTheLoveAscensionLevel() {
    return atlAscSmooth;
  }

  // ========= DON TOLIVER — NEW LIFE (NITROUS 2026) 7-LAYER LIGHT-ASH × TITANIUM × CALIPER YELLOW =========
  const nlSparks = Array.from({ length: 54 }, (_, i) => ({
    x: (i * 0.091 + 0.03) % 1, y: (i * 0.149 + 0.05) % 1,
    vx: 0.04 + (i % 5) * 0.018, vy: ((i % 2 === 0 ? 1 : -1) * 0.008),
    r: 1.0 + (i % 4) * 0.55, ph: i * 0.7,
    col: i % 6 === 0 ? "#ef4444" : (i % 3 === 0 ? "#facc15" : "#f4f4f5"),
  }));
  const nlVeins = [
    [[0, 0.24], [0.05, 0.20], [0.11, 0.23], [0.16, 0.17]],
    [[0.05, 0.20], [0.09, 0.13]],
    [[1, 0.76], [0.94, 0.80], [0.88, 0.75], [0.82, 0.81]],
    [[0.94, 0.80], [0.90, 0.88]],
  ];

  function drawNewLifeBg(ctx, W, H, cx, cy, dt, time, state) {
    const playing = state.isPlaying;
    const t = playing ? time : 1.6;

    // Intergalactic marching-band rhythmic shockwave rings in brushed silver & racing caliper yellow
    const marchPulse = Math.pow(0.5 + 0.5 * Math.sin(t * 4.4), 3);
    for (let r = 0; r < 5; r++) {
      const p = ((t * 0.22 + r * 0.2) % 1);
      const rad = 70 + p * Math.max(W, H) * 0.62;
      ctx.beginPath(); ctx.ellipse(cx, cy, rad * 1.18, rad * 0.78, 0, 0, Math.PI * 2);
      ctx.strokeStyle = r % 2 === 0
        ? `rgba(250, 204, 21, ${(1 - p) * (0.22 + marchPulse * 0.14)})`
        : `rgba(248, 250, 252, ${(1 - p) * (0.20 + marchPulse * 0.12)})`;
      ctx.lineWidth = 1.4; ctx.stroke();
    }

    // High-speed NITROUS titanium & caliper-yellow speed streaks
    for (let i = 0; i < 20; i++) {
      const y = ((i + 0.5) / 20) * H;
      const len = 75 + (i % 4) * 55;
      const spd = 290 + (i % 3) * 145;
      const x = W - (((t * spd + i * 117) % (W + len)));
      const g = ctx.createLinearGradient(x, y, x + len, y);
      g.addColorStop(0, "rgba(255,255,255,0)");
      g.addColorStop(0.75, i % 4 === 0 ? "rgba(250,204,21,0.26)" : (i % 9 === 0 ? "rgba(239,68,68,0.22)" : "rgba(248,250,252,0.20)"));
      g.addColorStop(1, "rgba(255,255,255,0.44)");
      ctx.strokeStyle = g; ctx.lineWidth = i % 5 === 0 ? 1.8 : 1.1;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
    }

    // Surging Liquid-Ash & Chrome Horizon Wave ("Ride on this wave 'til you drown")
    for (let w = 0; w < 3; w++) {
      const baseY = H * (0.76 + w * 0.075);
      ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 12) {
        const y = baseY
          + Math.sin(x * 0.012 - t * (2.4 + w * 0.5) + w * 1.3) * 18
          + Math.cos(x * 0.028 + t * 3.1) * 5;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H); ctx.closePath();
      const wg = ctx.createLinearGradient(0, baseY - 24, 0, H);
      wg.addColorStop(0, w === 0 ? "rgba(250,204,21,0.16)" : "rgba(248,250,252,0.14)");
      wg.addColorStop(1, "rgba(74,79,89,0)");
      ctx.fillStyle = wg; ctx.fill();
    }

    // Subtle clinical garage telemetry whispers
    ctx.save();
    ctx.font = "700 10.5px monospace"; ctx.fillStyle = "rgba(248,250,252,0.28)";
    ctx.fillText("N₂O PRESS // 1050 PSI · LIGHT ASH TITANIUM", 26, H - 22);
    ctx.textAlign = "right";
    ctx.fillText("RPM 8400 · CACTUS JACK // NEW LIFE", W - 26, H - 22);
    ctx.restore();

    // Drifting titanium dust, yellow sparks & redline embers
    for (const p of nlSparks) {
      if (playing) {
        p.x = (p.x + p.vx * dt) % 1;
        p.y = (p.y + p.vy * dt + 1) % 1;
      }
      ctx.globalAlpha = 0.25 + Math.sin(t * 4 + p.ph) * 0.22;
      ctx.fillStyle = p.col; ctx.shadowColor = p.col; ctx.shadowBlur = 7;
      ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  }

  function drawNewLifeFg(ctx, bx, by, bw, bh, br, dt, time, playing) {
    const t = playing ? time : 1.6;

    // Brushed titanium chrome to caliper yellow perimeter
    const perG = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    perG.addColorStop(0, "#f8fafc"); perG.addColorStop(0.38, "#d4d4d8");
    perG.addColorStop(0.75, "#facc15"); perG.addColorStop(1, "#ef4444");
    rr(ctx, bx, by, bw, bh, br);
    ctx.strokeStyle = perG; ctx.globalAlpha = 0.62; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.globalAlpha = 1;

    // 4 Sharp Racing Caliper Corner Lock Brackets
    const cl = 17;
    ctx.save(); ctx.lineWidth = 2.6; ctx.lineCap = "round";
    const drawCorner = (x, y, sx, sy, col) => {
      ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(x, y + sy * cl); ctx.lineTo(x, y); ctx.lineTo(x + sx * cl, y); ctx.stroke();
    };
    drawCorner(bx - 4, by - 4, 1, 1, "#facc15");
    drawCorner(bx + bw + 4, by - 4, -1, 1, "#f8fafc");
    drawCorner(bx - 4, by + bh + 4, 1, -1, "#f8fafc");
    drawCorner(bx + bw + 4, by + bh + 4, -1, -1, "#facc15");
    ctx.restore();

    // Twin hyper-speed Liquid Titanium & Racing Yellow tracers orbiting perimeter
    for (let k = 0; k < 2; k++) {
      const head = (t * (0.14 + k * 0.05) + k * 0.5) % 1;
      ctx.beginPath();
      for (let s = 0; s < 26; s++) {
        const pt = ptOnRect(head - s * 0.005, bx, by, bw, bh, br);
        s === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = k === 0 ? "#facc15" : "#f8fafc";
      ctx.lineWidth = 2.6; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 14; ctx.stroke();
      const tip = ptOnRect(head, bx, by, bw, bh, br);
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(tip.x, tip.y, 3.1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.shadowBlur = 0;

    // Pressurized titanium / caliper-yellow / redline sparks venting from upper corners
    if (playing && Math.random() < 0.38) {
      const left = Math.random() < 0.5;
      fgParts.push({
        x: left ? bx + 14 : bx + bw - 14,
        y: by + 6,
        vx: (left ? -1 : 1) * (24 + Math.random() * 52),
        vy: -(15 + Math.random() * 32),
        life: 0.9, r: 1.8 + Math.random() * 1.7,
        c: Math.random() < 0.18 ? "#ef4444" : (Math.random() < 0.58 ? "#facc15" : "#ffffff"),
      });
    }
  }

  function drawNewLifeBar(ctx, w, h, mid, ex, time, playing) {
    const t = playing ? time : 1.6;

    // Subtle racing telemetry ruler ticks under the bar
    ctx.strokeStyle = "rgba(248, 250, 252, 0.24)"; ctx.lineWidth = 1;
    for (let x = 8; x < w - 8; x += 18) {
      ctx.beginPath(); ctx.moveTo(x, mid + 5.5); ctx.lineTo(x, mid + (x % 54 === 8 ? 10 : 8)); ctx.stroke();
    }

    // Brushed titanium to vibrant racing caliper-yellow bar
    const g = ctx.createLinearGradient(4, 0, ex, 0);
    g.addColorStop(0, "#a1a1aa"); g.addColorStop(0.45, "#f4f4f5"); g.addColorStop(0.84, "#facc15"); g.addColorStop(1, "#ffffff");
    ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
    ctx.strokeStyle = g; ctx.lineWidth = 4.2; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 13; ctx.stroke();
    ctx.shadowBlur = 0;

    // Roaring White-Hot -> Racing Yellow -> Redline Crimson Exhaust Afterburner Cone
    if (playing) {
      const fl = 20 + Math.sin(t * 32) * 7;
      const fg = ctx.createLinearGradient(ex, mid, ex - fl, mid);
      fg.addColorStop(0, "#ffffff");
      fg.addColorStop(0.32, "#facc15");
      fg.addColorStop(0.72, "rgba(239, 68, 68, 0.72)");
      fg.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(ex + 3, mid);
      ctx.lineTo(ex - fl, mid - 5.5);
      ctx.lineTo(ex - fl * 0.72, mid);
      ctx.lineTo(ex - fl, mid + 5.5);
      ctx.closePath(); ctx.fill();
    }

    // Sharp white-hot diamond spark at tip
    ctx.save(); ctx.translate(ex, mid);
    ctx.fillStyle = "#ffffff"; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(0, -4.4); ctx.lineTo(-4, 0); ctx.lineTo(0, 4.4); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawNewLifeCardInner(canvas, time, state) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height;
    ctx.clearRect(0, 0, W, H);
    const t = state.isPlaying ? time : 1.6;

    // Ultra-subtle micro carbon-telemetry grid inside frosted ash glass
    ctx.strokeStyle = "rgba(248, 250, 252, 0.05)"; ctx.lineWidth = 1;
    for (let x = 28; x < W; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 28; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // Brushed titanium & caliper-yellow stress veins at card corners
    const pulse = 0.45 + Math.sin(t * 2.2) * 0.22;
    for (let v = 0; v < nlVeins.length; v++) {
      const pts = nlVeins[v];
      ctx.beginPath();
      pts.forEach(([px, py], i) => { i === 0 ? ctx.moveTo(px * W, py * H) : ctx.lineTo(px * W, py * H); });
      ctx.strokeStyle = v % 2 === 0
        ? `rgba(250, 204, 21, ${0.22 + pulse * 0.30})`
        : `rgba(248, 250, 252, ${0.20 + pulse * 0.26})`;
      ctx.lineWidth = 1.5; ctx.shadowColor = v % 2 === 0 ? "#facc15" : "#ffffff"; ctx.shadowBlur = 10; ctx.stroke();

      const u = ((t * 0.38 + v * 0.25) % 1);
      const seg = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
      const lu = u * (pts.length - 1) - seg;
      const sx = (pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * lu) * W;
      const sy = (pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * lu) * H;
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.shadowBlur = 0;

    // Sweeping liquid-titanium chrome diagonal reflection beam across card glass
    const beamX = ((t * 95) % (W + 260)) - 130;
    const bgG = ctx.createLinearGradient(beamX - 70, 0, beamX + 70, H);
    bgG.addColorStop(0, "rgba(255,255,255,0)");
    bgG.addColorStop(0.5, "rgba(255,255,255,0.06)");
    bgG.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = bgG; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function drawNewLifeCoverHalo(canvas, time, state) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.455;
    ctx.clearRect(0, 0, W, H);
    const t = state.isPlaying ? time : 1.6;

    ctx.save(); ctx.translate(cx, cy);
    const ticks = 36;
    for (let i = 0; i < ticks; i++) {
      const a = -Math.PI * 0.8 + (i / ticks) * Math.PI * 2;
      const isRedline = i >= 28;
      const activeTick = ((Math.floor(t * 14) % ticks) === i);
      const inner = R - (i % 3 === 0 ? 7 : 3.5);
      ctx.strokeStyle = isRedline ? "rgba(239, 68, 68, 0.94)" : (activeTick ? "#facc15" : "rgba(248, 250, 252, 0.42)");
      ctx.lineWidth = i % 3 === 0 ? 1.8 : 1.1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
      ctx.stroke();
    }
    ctx.rotate(t * 0.9);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.2; ctx.shadowColor = "#facc15"; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(0, 0, R + 3, 0, Math.PI * 0.42); ctx.stroke();
    ctx.strokeStyle = "#f8fafc"; ctx.shadowColor = "#ffffff";
    ctx.beginPath(); ctx.arc(0, 0, R + 3, Math.PI, Math.PI * 1.24); ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function drawNewLifeLyricsBg(canvas, time, state) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height;
    ctx.clearRect(0, 0, W, H);
    const t = state.isPlaying ? time : 1.6;

    for (let r = 0; r < 3; r++) {
      const p = ((t * 0.28 + r * 0.33) % 1);
      ctx.beginPath(); ctx.arc(W * 0.84, H * 0.5, 25 + p * 125, 0, Math.PI * 2);
      ctx.strokeStyle = r % 2 === 0
        ? `rgba(250, 204, 21, ${(1 - p) * 0.24})`
        : `rgba(248, 250, 252, ${(1 - p) * 0.20})`;
      ctx.lineWidth = 1.4; ctx.stroke();
    }
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const y = H * 0.5 + Math.sin(x * 0.02 - t * 3.4) * 12 * Math.sin((x / W) * Math.PI);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(250, 204, 21, 0.28)"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
  }

  // ========= PLAYBOI CARTI — I AM MUSIC (30 STANDARD + 4 SORRY 4 DA WAIT DELUXE + ALL RED = 35 BESPOKE TRACKS!) =========
  const IAM_TRACKS = [
    { id: "pop_out",        rx: /\bpop\s*out\b/,                                           acc: "#ef4444", acc2: "#ffffff", bg1: "#140608", bg2: "#1f090c", bar: "iam_distortion" },
    { id: "crush",          rx: /\bcrush\b/,                                               acc: "#f59e0b", acc2: "#ef4444", bg1: "#120c05", bg2: "#1c1208", bar: "iam_2024" },
    { id: "k_pop",          rx: /\b(k[\s-]*pop|ketamine)\b/,                               acc: "#22d3ee", acc2: "#e4e4e7", bg1: "#061114", bg2: "#0a1c22", bar: "iam_radar" },
    { id: "evil_jordan",    rx: /\bevil\s*j[0o]rdan\b/,                                    acc: "#dc2626", acc2: "#fbbf24", bg1: "#140507", bg2: "#210a0d", bar: "iam_swamp" },
    { id: "mojo_jojo",      rx: /\bmojo\s*jojo\b/,                                         acc: "#a855f7", acc2: "#4ade80", bg1: "#0d0716", bg2: "#160d24", bar: "iam_swamp" },
    { id: "philly",         rx: /\bphilly\b/,                                              acc: "#fb923c", acc2: "#e4e4e7", bg1: "#130b06", bg2: "#1e120b", bar: "iam_2024" },
    { id: "radar",          rx: /\bradar\b/,                                               acc: "#22c55e", acc2: "#d4d4d8", bg1: "#051209", bg2: "#0a1f10", bar: "iam_radar" },
    { id: "rather_lie",     rx: /\brather\s*lie\b/,                                        acc: "#ec4899", acc2: "#6366f1", bg1: "#140712", bg2: "#1c0d24", bar: "iam_velvet" },
    { id: "fine_shit",      rx: /\bfine\s*shit\b/,                                         acc: "#e2e8f0", acc2: "#f472b6", bg1: "#0f0d14", bg2: "#1b1724", bar: "iam_velvet" },
    { id: "backdoor",       rx: /\bbackd[0o]{2}r\b/,                                       acc: "#fbbf24", acc2: "#a78bfa", bg1: "#120e09", bg2: "#1c1521", bar: "iam_velvet" },
    { id: "toxic",          rx: /\btoxic\b/,                                               acc: "#84cc16", acc2: "#a1a1aa", bg1: "#0a1106", bg2: "#141d0c", bar: "iam_radar" },
    { id: "munyun",         rx: /\bmunyun\b/,                                              acc: "#10b981", acc2: "#fde047", bg1: "#05110c", bg2: "#0a1d15", bar: "iam_chrome" },
    { id: "crank",          rx: /\bcrank\b/,                                               acc: "#ff2a2a", acc2: "#facc15", bg1: "#150505", bg2: "#240909", bar: "iam_distortion" },
    { id: "charge_dem",     rx: /\bcharge\s*dem\s*hoes\b/,                                 acc: "#c084fc", acc2: "#f59e0b", bg1: "#120816", bg2: "#1d0f18", bar: "iam_chrome" },
    { id: "good_credit",    rx: /\bgood\s*credit\b/,                                       acc: "#e4e4e7", acc2: "#10b981", bg1: "#0a0c0e", bg2: "#15191d", bar: "iam_chrome" },
    { id: "baby_boi",       rx: /se+e+\s*you\s*baby\s*b[0o]i|\bbaby\s*b[0o]i\b/,           acc: "#38bdf8", acc2: "#e879f9", bg1: "#070c18", bg2: "#12122b", bar: "iam_arcade" },
    { id: "wake_up_f1lthy", rx: /\bwake\s*up\s*f[1i]lthy\b/,                               acc: "#f43f5e", acc2: "#38bdf8", bg1: "#14060c", bg2: "#1e0c18", bar: "iam_distortion" },
    { id: "jumpin",         rx: /\bjumpin['’]?\b/,                                         acc: "#d946ef", acc2: "#38bdf8", bg1: "#130719", bg2: "#210c2b", bar: "iam_arcade" },
    { id: "twin_trim",      rx: /\btwin\s*trim\b/,                                         acc: "#f472b6", acc2: "#e2e8f0", bg1: "#120912", bg2: "#1e101f", bar: "iam_arcade" },
    { id: "trim",           rx: /\btrim\b/,                                                acc: "#a855f7", acc2: "#f8fafc", bg1: "#0d0814", bg2: "#181024", bar: "iam_chrome" },
    { id: "cocaine_nose",   rx: /\bcocaine\s*nose\b/,                                      acc: "#f8fafc", acc2: "#ef4444", bg1: "#0c0c10", bg2: "#18181f", bar: "iam_distortion" },
    { id: "all_da_vibes",   rx: /\bwe\s*need\s*all\s*da\s*vibes\b/,                        acc: "#34d399", acc2: "#fbbf24", bg1: "#081210", bg2: "#141d1a", bar: "iam_velvet" },
    { id: "olympian",       rx: /\bolympian\b/,                                            acc: "#fde047", acc2: "#e0f2fe", bg1: "#11100a", bg2: "#1d1a10", bar: "iam_arcade" },
    { id: "opm_babi",       rx: /\b[0o]pm\s*babi\b/,                                       acc: "#ff1e42", acc2: "#ffffff", bg1: "#120407", bg2: "#1f070c", bar: "iam_distortion" },
    { id: "like_weezy",     rx: /\blike\s*weezy\b/,                                        acc: "#facc15", acc2: "#fb923c", bg1: "#140e06", bg2: "#21160a", bar: "iam_chrome" },
    { id: "dis_1_got_it",   rx: /\bdis\s*1\s*got\s*it\b/,                                  acc: "#ef4444", acc2: "#a1a1aa", bg1: "#100808", bg2: "#1b0e0e", bar: "iam_swamp" },
    { id: "walk",           rx: /\bwalk\b/,                                                acc: "#f8fafc", acc2: "#71717a", bg1: "#0c0c0e", bg2: "#19191e", bar: "iam_swamp" },
    { id: "hba",            rx: /\b(hba|h[0o]{2}dbyair)\b/,                                acc: "#dc2626", acc2: "#d4d4d8", bg1: "#0d090a", bg2: "#1a1112", bar: "iam_swamp" },
    { id: "overly",         rx: /\boverly\b/,                                              acc: "#f97316", acc2: "#ef4444", bg1: "#150905", bg2: "#241008", bar: "iam_radar" },
    { id: "south_atlanta",  rx: /\bsouth\s*atlanta\s*baby\b/,                              acc: "#f59e0b", acc2: "#dc2626", bg1: "#130906", bg2: "#21110a", bar: "iam_swamp" },
    { id: "different_day",  rx: /\b(different\s*day|ur\s*the\s*moon)\b/,                   acc: "#e0f2fe", acc2: "#a78bfa", bg1: "#090b14", bg2: "#131726", bar: "iam_velvet" },
    { id: "2024",           rx: /\b2024\b/,                                                acc: "#fbbf24", acc2: "#ef4444", bg1: "#140c06", bg2: "#22140a", bar: "iam_2024" },
    { id: "backrooms",      rx: /\bbackr[0o]{2}ms\b/,                                      acc: "#eab308", acc2: "#71717a", bg1: "#121108", bg2: "#1e1c0e", bar: "iam_radar" },
    { id: "fomdj",          rx: /\b(fomdj|fuck\s*on\s*my\s*dj)\b/,                         acc: "#38bdf8", acc2: "#f43f5e", bg1: "#070c14", bg2: "#131024", bar: "iam_arcade" },
    { id: "all_red",        rx: /\ball\s*red\b/,                                           acc: "#dc2626", acc2: "#991b1b", bg1: "#180406", bg2: "#29070a", bar: "iam_2024" },
  ];
  const iamParts = Array.from({ length: 48 }, (_, i) => ({
    x: (i * 0.087 + 0.02) % 1, y: (i * 0.163 + 0.05) % 1,
    vx: ((i % 2 ? 1 : -1) * (0.02 + (i % 4) * 0.015)), vy: (0.03 + (i % 5) * 0.02),
    r: 1.2 + (i % 4) * 0.65, ph: i * 0.8,
  }));

  function pickIamMusicTheme(track, album, seed, seedVar) {
    const isMusicAlbum = album === "music" || album.startsWith("music ") || album.startsWith("music-") || album.startsWith("music –") || album.includes("i am music") || album.includes("sorry 4 da wait");
    for (const cfg of IAM_TRACKS) {
      if (cfg.rx.test(track)) {
        return { scene: "iam_music", specialBar: cfg.bar, plasticSheen: false, seedVar, iamMeta: cfg };
      }
    }
    if (isMusicAlbum) {
      const fallback = IAM_TRACKS[seed % IAM_TRACKS.length];
      return { scene: "iam_music", specialBar: fallback.bar, plasticSheen: false, seedVar, iamMeta: fallback };
    }
    return null;
  }

  function drawIamMusicBg(ctx, W, H, cx, cy, dt, time, state) {
    const playing = state.isPlaying;
    const t = playing ? time : 1.5;
    const tr = (state.cinematic && state.cinematic.iamMeta) || IAM_TRACKS[0];
    const id = tr.id;

    // Brutalist faint I AM MUSIC kinetic architectural stamp behind every track
    ctx.save();
    ctx.font = "900 112px Impact, 'Arial Narrow', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(255,255,255,0.03)";
    const stamp = id === "2024" ? "2024" : (id === "opm_babi" ? "0PM BABI" : (id === "all_red" ? "ALL RED" : (id === "hba" ? "H00DBYAIR" : "I AM MUSIC")));
    ctx.fillText(stamp, cx, cy + Math.sin(t * 0.7) * 6);
    ctx.restore();

    if (id === "pop_out") {
      const strobe = Math.pow(0.5 + 0.5 * Math.sin(t * 10), 4);
      if (strobe > 0.6) { ctx.fillStyle = "#ef4444"; ctx.globalAlpha = (strobe - 0.6) * 0.34; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
      for (let r = 0; r < 6; r++) {
        const p = ((t * 0.55 + r / 6) % 1);
        ctx.beginPath(); ctx.arc(cx, cy, 40 + p * Math.max(W, H) * 0.62, 0, Math.PI * 2);
        ctx.strokeStyle = r % 2 === 0 ? "#ef4444" : "#ffffff"; ctx.globalAlpha = (1 - p) * 0.42; ctx.lineWidth = 3; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (id === "crush") {
      for (let i = 0; i < 7; i++) {
        const px = W * (0.06 + i * 0.14);
        const g = ctx.createLinearGradient(px, 0, px, H);
        g.addColorStop(0, "rgba(245,158,11,0.34)"); g.addColorStop(0.6, "rgba(239,68,68,0.14)"); g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(px - 16, 0); ctx.lineTo(px + 16, 0); ctx.lineTo(px + 54, H); ctx.lineTo(px - 54, H); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = "rgba(251,191,36,0.28)"; ctx.lineWidth = 2;
      ctx.strokeRect(cx - 56, ((t * 45) % (H + 220)) - 220, 112, 200);
    } else if (id === "k_pop") {
      ctx.strokeStyle = "rgba(34,211,238,0.08)"; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let r = 0; r < 7; r++) {
        const p = 1 - ((t * 0.34 + r / 7) % 1);
        ctx.beginPath(); ctx.arc(cx, cy, 24 + p * Math.max(W, H) * 0.56, 0, Math.PI * 2);
        ctx.strokeStyle = r % 2 ? "#22d3ee" : "#ffffff"; ctx.globalAlpha = p * 0.38; ctx.lineWidth = 1.6; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (id === "evil_jordan") {
      ctx.font = "900 220px Impact, sans-serif"; ctx.fillStyle = "rgba(220,38,38,0.09)";
      ctx.textAlign = "center"; ctx.fillText("23", W * 0.15, H * 0.42);
      for (let r = 0; r < 5; r++) {
        const p = ((t * 0.4 + r * 0.2) % 1);
        ctx.beginPath(); ctx.ellipse(cx, cy, 50 + p * W * 0.5, 32 + p * H * 0.44, 0, 0, Math.PI * 2);
        ctx.strokeStyle = r % 2 ? "#fbbf24" : "#dc2626"; ctx.globalAlpha = (1 - p) * 0.4; ctx.lineWidth = 2.2; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (id === "mojo_jojo") {
      for (let b = 0; b < 4; b++) {
        ctx.beginPath();
        const y0 = H * (0.16 + b * 0.22);
        for (let x = 0; x <= W; x += 18) {
          const j = Math.sin(x * 0.05 + t * 15 + b * 2) * 26;
          x === 0 ? ctx.moveTo(x, y0 + j) : ctx.lineTo(x, y0 + j);
        }
        ctx.strokeStyle = b % 2 ? "#4ade80" : "#a855f7"; ctx.globalAlpha = 0.38; ctx.lineWidth = 2.2;
        ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 14; ctx.stroke();
      }
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    } else if (id === "philly") {
      for (let i = 0; i < 18; i++) {
        const y = H * (0.1 + (i / 18) * 0.85);
        const len = 95 + (i % 4) * 55;
        const x = W - (((t * (320 + (i % 3) * 140) + i * 119) % (W + len)));
        const g = ctx.createLinearGradient(x, y, x + len, y);
        g.addColorStop(0, "transparent"); g.addColorStop(0.75, "rgba(251,146,60,0.34)"); g.addColorStop(1, "#ffffff");
        ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
      }
    } else if (id === "radar") {
      const rad = Math.min(W, H) * 0.46;
      ctx.save(); ctx.translate(cx, cy);
      for (let r = 1; r <= 4; r++) {
        ctx.beginPath(); ctx.arc(0, 0, rad * (r / 4), 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(34,197,94,0.24)"; ctx.lineWidth = 1.2; ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(-rad, 0); ctx.lineTo(rad, 0); ctx.moveTo(0, -rad); ctx.lineTo(0, rad); ctx.stroke();
      ctx.rotate(t * 1.5);
      const sg = ctx.createRadialGradient(0, 0, 8, 0, 0, rad);
      sg.addColorStop(0, "rgba(34,197,94,0.42)"); sg.addColorStop(1, "rgba(34,197,94,0)");
      ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, rad, -0.55, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
      for (let k = 0; k < 5; k++) {
        const a = k * 1.25 + 0.4, d = rad * (0.35 + (k % 3) * 0.25);
        ctx.fillStyle = "#4ade80"; ctx.globalAlpha = 0.35 + Math.sin(t * 5 + k) * 0.35;
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (id === "rather_lie") {
      for (let i = 0; i < 14; i++) {
        const bx = ((i * 0.08 + Math.sin(t * 0.4 + i) * 0.03) % 1) * W;
        const by = ((i * 0.19 + 0.1) % 0.85) * H;
        const bg = ctx.createRadialGradient(bx, by, 2, bx, by, 34);
        bg.addColorStop(0, i % 2 ? "rgba(236,72,153,0.34)" : "rgba(99,102,241,0.32)"); bg.addColorStop(1, "transparent");
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(bx, by, 34, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = "rgba(244,114,182,0.22)"; ctx.lineWidth = 1.1;
      for (let i = 0; i < 24; i++) {
        const rx = (i * 53) % W, ry = (t * 280 + i * 79) % H;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 18); ctx.stroke();
      }
    } else if (id === "fine_shit") {
      for (let w = 0; w < 5; w++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 10) {
          const y = H * (0.18 + w * 0.16) + Math.sin(x * 0.009 - t * (1.2 + w * 0.25) + w) * 28;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w % 2 ? "rgba(244,114,182,0.26)" : "rgba(248,250,252,0.22)"; ctx.lineWidth = 2.6; ctx.stroke();
      }
    } else if (id === "backdoor") {
      const slitW = 36 + Math.sin(t * 1.6) * 10;
      const dg = ctx.createRadialGradient(W * 0.14, cy, 8, W * 0.14, cy, 240);
      dg.addColorStop(0, "rgba(251,191,36,0.52)"); dg.addColorStop(0.45, "rgba(167,139,250,0.22)"); dg.addColorStop(1, "transparent");
      ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(254,240,138,0.34)"; ctx.fillRect(W * 0.14 - slitW / 2, cy - 135, slitW, 270);
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2; ctx.strokeRect(W * 0.14 - slitW / 2, cy - 135, slitW, 270);
    } else if (id === "toxic") {
      for (let i = 0; i < 6; i++) {
        const fx = ((i * 0.18 + t * 0.04) % 1) * W, fy = H * (0.55 + (i % 3) * 0.15);
        const fg = ctx.createRadialGradient(fx, fy, 10, fx, fy, 140);
        fg.addColorStop(0, "rgba(132,204,22,0.28)"); fg.addColorStop(1, "transparent");
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy, 140, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = "rgba(163,230,53,0.25)"; ctx.lineWidth = 1.2;
      for (let i = 0; i < 28; i++) {
        const rx = (i * 47 + t * 20) % W, ry = (t * 320 + i * 67) % H;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 7, ry + 20); ctx.stroke();
      }
    } else if (id === "munyun") {
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = "rgba(16,185,129,0.26)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, H * (0.2 + i * 0.2)); ctx.lineTo(W, H * (0.8 - i * 0.2) + Math.sin(t * 2 + i) * 30); ctx.stroke();
      }
      ctx.font = "900 22px monospace";
      for (let i = 0; i < 14; i++) {
        const x = ((i * 0.08 + 0.03) * W) + Math.sin(t * 1.6 + i) * 14, y = H - ((t * 50 + i * 54) % (H + 40));
        ctx.fillStyle = i % 3 === 0 ? "#fde047" : "#10b981"; ctx.globalAlpha = 0.34; ctx.fillText("$", x, y);
      }
      ctx.globalAlpha = 1;
    } else if (id === "crank") {
      ctx.fillStyle = "rgba(255,42,42,0.06)";
      for (let y = 0; y < H; y += 5) ctx.fillRect(0, y, W, 1.4);
      for (let r = 0; r < 12; r++) {
        const a = t * 1.8 + (r * Math.PI * 2) / 12;
        ctx.strokeStyle = r % 2 ? "#facc15" : "#ff2a2a"; ctx.globalAlpha = 0.28; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60); ctx.lineTo(cx + Math.cos(a) * 360, cy + Math.sin(a) * 360); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (id === "charge_dem") {
      const cols = ["rgba(192,132,252,0.28)", "rgba(245,158,11,0.26)", "rgba(248,250,252,0.22)"];
      for (let i = 0; i < 6; i++) {
        const ang = Math.sin(t * (1.1 + i * 0.25) + i) * 0.55;
        ctx.save(); ctx.translate(W * (0.1 + i * 0.16), H); ctx.rotate(ang);
        ctx.fillStyle = cols[i % 3];
        ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(70, -H * 1.2); ctx.lineTo(-70, -H * 1.2); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    } else if (id === "good_credit") {
      const sx = ((t * 140) % (W + 300)) - 150;
      const sg = ctx.createLinearGradient(sx - 80, 0, sx + 80, H);
      sg.addColorStop(0, "transparent"); sg.addColorStop(0.5, "rgba(255,255,255,0.12)"); sg.addColorStop(1, "transparent");
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
      ctx.font = "900 18px monospace";
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = i % 2 ? "rgba(16,185,129,0.34)" : "rgba(228,228,231,0.24)";
        ctx.fillText("850 // APPROVED", ((i * 150 + t * 55) % (W + 120)) - 100, H * (0.14 + (i % 5) * 0.18));
      }
    } else if (id === "baby_boi") {
      ctx.save(); ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(56,189,248,0.4)"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-240, 0); ctx.quadraticCurveTo(0, -118 - Math.sin(t * 2) * 16, 240, 0);
      ctx.quadraticCurveTo(0, 118 + Math.sin(t * 2) * 16, -240, 0); ctx.stroke();
      const ig = ctx.createRadialGradient(0, 0, 8, 0, 0, 76);
      ig.addColorStop(0, "#ffffff"); ig.addColorStop(0.42, "#38bdf8"); ig.addColorStop(0.75, "rgba(232,121,249,0.35)"); ig.addColorStop(1, "transparent");
      ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(0, 0, 76, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (id === "wake_up_f1lthy") {
      ctx.fillStyle = "rgba(244,63,94,0.08)";
      for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 1.5);
      for (let k = 0; k < 4; k++) {
        const gy = ((t * (130 + k * 45) + k * 140) % H);
        ctx.fillStyle = "rgba(56,189,248,0.18)"; ctx.fillRect(0, gy, W, 5);
        ctx.fillStyle = "rgba(244,63,94,0.20)"; ctx.fillRect(0, gy + 5, W, 4);
      }
    } else if (id === "jumpin") {
      for (let k = 0; k < 5; k++) {
        const p = ((t * 0.7 + k * 0.2) % 1);
        const x = p * W, y = H * 0.85 - Math.abs(Math.sin(p * Math.PI * 3)) * H * 0.55;
        ctx.strokeStyle = k % 2 ? "#38bdf8" : "#d946ef"; ctx.globalAlpha = 0.35; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(x, y, 22 + k * 6, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (id === "trim") {
      for (let s = 0; s < 5; s++) {
        const p = ((t * 0.55 + s * 0.2) % 1);
        const sx = p * W * 1.2 - 80;
        const lg = ctx.createLinearGradient(sx, 0, sx - 120, H);
        lg.addColorStop(0, "transparent"); lg.addColorStop(0.5, "rgba(248,250,252,0.34)"); lg.addColorStop(1, "rgba(168,85,247,0.18)");
        ctx.strokeStyle = lg; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx - 140, H); ctx.stroke();
      }
    } else if (id === "cocaine_nose") {
      for (let s = 0; s < 6; s++) {
        const y0 = H * (0.18 + s * 0.13);
        ctx.beginPath();
        for (let x = 0; x <= W; x += 14) {
          const vib = Math.sin(x * 0.04 + t * 24 + s) * (s % 2 ? 9 : 6) * Math.sin((x / W) * Math.PI);
          x === 0 ? ctx.moveTo(x, y0 + vib) : ctx.lineTo(x, y0 + vib);
        }
        ctx.strokeStyle = s === 2 ? "rgba(239,68,68,0.42)" : "rgba(255,255,255,0.28)"; ctx.lineWidth = 1.6; ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255,255,255,0.48)"; ctx.lineWidth = 1.8;
      for (let i = 0; i < 28; i++) {
        const sx = (W - ((t * 420 + i * 73) % (W + 80))) + 40, sy = ((t * 240 + i * 59) % H);
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 24, sy + 14); ctx.stroke();
      }
    } else if (id === "all_da_vibes") {
      for (let w = 0; w < 4; w++) {
        ctx.beginPath(); ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 14) {
          ctx.lineTo(x, H * (0.64 + w * 0.09) + Math.sin(x * 0.01 - t * (1.8 + w * 0.3) + w) * 24);
        }
        ctx.lineTo(W, H); ctx.closePath();
        ctx.fillStyle = w % 2 ? "rgba(251,191,36,0.14)" : "rgba(52,211,153,0.15)"; ctx.fill();
      }
    } else if (id === "olympian") {
      ctx.save(); ctx.translate(cx, H * 0.24); ctx.strokeStyle = "rgba(253,224,71,0.38)"; ctx.lineWidth = 2.6;
      [-84, 0, 84, -42, 42].forEach((ox, idx) => {
        ctx.beginPath(); ctx.arc(ox, idx >= 3 ? 34 : 0, 36 + Math.sin(t * 2 + idx) * 2.5, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.restore();
    } else if (id === "opm_babi") {
      if (playing && Math.sin(t * 18) > 0.72) {
        const fx = W * (0.1 + ((t * 97) % 0.72)), fy = H * (0.18 + ((t * 53) % 0.64));
        const fg = ctx.createRadialGradient(fx, fy, 4, fx, fy, 130);
        fg.addColorStop(0, "rgba(255,255,255,0.9)"); fg.addColorStop(0.4, "rgba(255,30,66,0.5)"); fg.addColorStop(1, "transparent");
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy, 130, 0, Math.PI * 2); ctx.fill();
      }
      ctx.font = "900 18px monospace"; ctx.fillStyle = "rgba(255,30,66,0.32)";
      for (let k = 0; k < 7; k++) {
        ctx.fillText(k % 2 ? "SWAMP IZZO!!" : "00 // YVL", ((k * 160 + t * 115) % W), H * (0.12 + (k % 5) * 0.19));
      }
    } else if (id === "twin_trim") {
      for (const side of [-1, 1]) {
        ctx.beginPath();
        for (let y = 0; y <= H; y += 10) {
          const x = cx + side * (95 + Math.sin(y * 0.02 - t * 3.8) * 65);
          y === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = side === 1 ? "rgba(244,114,182,0.42)" : "rgba(226,232,240,0.38)"; ctx.lineWidth = 2.6; ctx.stroke();
      }
    } else if (id === "like_weezy") {
      for (let i = 0; i < 4; i++) {
        const bx = W * (0.12 + i * 0.24), by = H * (0.24 + (i % 2) * 0.52);
        ctx.save(); ctx.translate(bx, by); ctx.rotate(t * 0.6 + i);
        ctx.strokeStyle = "rgba(250,204,21,0.32)"; ctx.lineWidth = 1.6;
        for (let k = 0; k < 8; k++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 32); ctx.stroke(); }
        ctx.restore();
      }
    } else if (id === "dis_1_got_it") {
      const swing = Math.sin(t * 2.2) * 140;
      ctx.strokeStyle = "rgba(239,68,68,0.36)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx + swing, cy); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + swing, cy, 46, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + swing, cy, 18, 0, Math.PI * 2); ctx.stroke();
    } else if (id === "walk") {
      for (let i = 0; i < 5; i++) {
        const pulse = Math.pow(Math.max(0, Math.sin(t * (4 + i * 1.1) + i * 2)), 6);
        if (pulse > 0.1) {
          const fx = W * (0.1 + i * 0.2), fy = H * (0.2 + (i % 2) * 0.58);
          const fg = ctx.createRadialGradient(fx, fy, 2, fx, fy, 110 * pulse);
          fg.addColorStop(0, `rgba(255,255,255,${0.75 * pulse})`); fg.addColorStop(1, "transparent");
          ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy, 110, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (id === "hba") {
      for (let i = 0; i < 4; i++) {
        const px = W * (0.12 + i * 0.24);
        const g = ctx.createLinearGradient(px, 0, px, H);
        g.addColorStop(0, "rgba(220,38,38,0.36)"); g.addColorStop(0.55, "rgba(212,212,216,0.12)"); g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(px - 28, 0); ctx.lineTo(px + 28, 0); ctx.lineTo(px + 85, H); ctx.lineTo(px - 85, H); ctx.closePath(); ctx.fill();
      }
    } else if (id === "overly") {
      for (let c = 0; c < 26; c++) {
        const bh = H * (0.16 + Math.abs(Math.sin(t * 8 + c * 0.55)) * 0.42);
        const g = ctx.createLinearGradient(0, H - bh, 0, H);
        g.addColorStop(0, "rgba(239,68,68,0.36)"); g.addColorStop(0.5, "rgba(249,115,22,0.20)"); g.addColorStop(1, "transparent");
        ctx.fillStyle = g; ctx.fillRect((c / 26) * W, H - bh, W / 26 - 4, bh);
      }
    } else if (id === "south_atlanta") {
      const sg = ctx.createRadialGradient(cx, H, 20, cx, H, Math.max(W, H) * 0.72);
      sg.addColorStop(0, "rgba(245,158,11,0.38)"); sg.addColorStop(0.45, "rgba(220,38,38,0.22)"); sg.addColorStop(1, "transparent");
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(9,9,11,0.45)";
      for (let b = 0; b < 18; b++) {
        const bh = 38 + ((b * 37) % 95);
        ctx.fillRect((b / 18) * W, H - bh, W / 18 - 3, bh);
      }
    } else if (id === "different_day") {
      const mx = W * 0.15, my = H * 0.26;
      const mg = ctx.createRadialGradient(mx, my, 12, mx, my, 150);
      mg.addColorStop(0, "rgba(255,255,255,0.82)"); mg.addColorStop(0.32, "rgba(224,242,254,0.36)"); mg.addColorStop(0.65, "rgba(167,139,250,0.18)"); mg.addColorStop(1, "transparent");
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 150, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(mx, my, 36, 0, Math.PI * 2); ctx.fill();
    } else if (id === "2024") {
      for (let i = 0; i < 4; i++) {
        const lx = W * (0.08 + i * 0.24);
        ctx.fillStyle = i % 2 ? "rgba(251,191,36,0.45)" : "rgba(239,68,68,0.38)";
        ctx.fillRect(lx, 18, 92, 6);
        const lg = ctx.createLinearGradient(lx, 24, lx, H * 0.85);
        lg.addColorStop(0, i % 2 ? "rgba(251,191,36,0.22)" : "rgba(239,68,68,0.18)"); lg.addColorStop(1, "transparent");
        ctx.fillStyle = lg; ctx.fillRect(lx - 18, 24, 128, H * 0.8);
      }
    } else if (id === "backrooms") {
      const flick = Math.sin(t * 23) > -0.7 ? 1 : 0.35;
      ctx.strokeStyle = `rgba(234,179,8,${0.22 * flick})`; ctx.lineWidth = 1.4;
      for (let k = 1; k <= 7; k++) {
        const s = ((k / 7 + t * 0.08) % 1);
        const rw = W * s, rh = H * s;
        ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
      }
    } else if (id === "fomdj") {
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + t * 0.85;
        ctx.strokeStyle = i % 2 ? "rgba(56,189,248,0.34)" : "rgba(244,63,94,0.34)"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * W, cy + Math.sin(ang) * H); ctx.stroke();
      }
    } else if (id === "all_red") {
      const rg = ctx.createRadialGradient(cx, cy, 30, cx, cy, Math.max(W, H) * 0.72);
      rg.addColorStop(0, "rgba(220,38,38,0.38)"); rg.addColorStop(0.6, "rgba(153,27,27,0.22)"); rg.addColorStop(1, "transparent");
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        for (let y = 0; y <= H; y += 22) {
          const x = W * (0.14 + b * 0.34) + Math.sin(y * 0.05 + t * 14 + b) * 24;
          y === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "#ef4444"; ctx.globalAlpha = 0.44; ctx.lineWidth = 2.4; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Track-tinted drifting ambient sparks / snow / rain
    for (const p of iamParts) {
      if (playing) {
        p.x = (p.x + p.vx * dt + 1) % 1;
        p.y = (p.y + (id === "cocaine_nose" || id === "toxic" ? p.vy * 3.5 : -p.vy) * dt + 1) % 1;
      }
      ctx.globalAlpha = 0.28 + Math.sin(t * 4 + p.ph) * 0.2;
      ctx.fillStyle = p.ph % 2 > 1 ? tr.acc : tr.acc2;
      ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawIamMusicFg(ctx, bx, by, bw, bh, br, dt, time, playing, iamMeta) {
    const t = playing ? time : 1.5;
    const tr = iamMeta || IAM_TRACKS[0];

    const perG = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    perG.addColorStop(0, tr.acc); perG.addColorStop(0.5, "#ffffff"); perG.addColorStop(1, tr.acc2);
    rr(ctx, bx, by, bw, bh, br);
    ctx.strokeStyle = perG; ctx.globalAlpha = 0.6; ctx.lineWidth = 1.9; ctx.stroke();
    ctx.globalAlpha = 1;

    // 4 Tactical YVL Corner Lock Brackets
    const cl = 16;
    ctx.save(); ctx.lineWidth = 2.6; ctx.lineCap = "round";
    [[bx - 3, by - 3, 1, 1, tr.acc], [bx + bw + 3, by - 3, -1, 1, tr.acc2], [bx - 3, by + bh + 3, 1, -1, tr.acc2], [bx + bw + 3, by + bh + 3, -1, -1, tr.acc]].forEach(([x, y, sx, sy, c]) => {
      ctx.strokeStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 11;
      ctx.beginPath(); ctx.moveTo(x, y + sy * cl); ctx.lineTo(x, y); ctx.lineTo(x + sx * cl, y); ctx.stroke();
    });
    ctx.restore();

    // Twin hyper-speed orbiting tracers
    for (let k = 0; k < 2; k++) {
      const head = (t * (0.14 + k * 0.05) + k * 0.5) % 1;
      ctx.beginPath();
      for (let s = 0; s < 24; s++) {
        const pt = ptOnRect(head - s * 0.005, bx, by, bw, bh, br);
        s === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = k === 0 ? tr.acc : tr.acc2;
      ctx.lineWidth = 2.5; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 13; ctx.stroke();
    }
    ctx.shadowBlur = 0;

    if (playing && Math.random() < 0.36) {
      const pt = ptOnRect(Math.random(), bx, by, bw, bh, br);
      fgParts.push({
        x: pt.x, y: pt.y, vx: (Math.random() - 0.5) * 32, vy: -(14 + Math.random() * 28),
        life: 0.9, r: 1.8 + Math.random() * 1.6, c: Math.random() < 0.5 ? tr.acc : "#ffffff",
      });
    }
  }

  function drawIamMusicBar(ctx, w, h, mid, ex, time, mode, playing, iamMeta) {
    const t = playing ? time : 1.5;
    const tr = iamMeta || IAM_TRACKS[0];

    if (mode === "iam_distortion") {
      ctx.beginPath();
      for (let x = 4; x <= ex; x += 4) {
        const amp = playing ? (Math.sin(x * 0.22 - t * 18) * 5.2 + Math.cos(x * 0.45 + t * 24) * 2.2) : 0;
        x === 4 ? ctx.moveTo(x, mid + amp) : ctx.lineTo(x, mid + amp);
      }
      ctx.strokeStyle = tr.acc; ctx.lineWidth = 2.6; ctx.shadowColor = tr.acc; ctx.shadowBlur = 12; ctx.stroke();
    } else if (mode === "iam_swamp") {
      for (let x = 6; x <= ex; x += 7) {
        const bh = playing ? (3 + Math.abs(Math.sin(x * 0.08 - t * 9)) * 9.5) : 3;
        ctx.fillStyle = x > ex - 22 ? "#ffffff" : tr.acc;
        ctx.fillRect(x, mid - bh / 2, 3.8, bh);
      }
    } else if (mode === "iam_radar") {
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, "rgba(255,255,255,0.2)"); g.addColorStop(0.7, tr.acc); g.addColorStop(1, "#ffffff");
      ctx.beginPath(); ctx.moveTo(4, mid); ctx.lineTo(ex, mid);
      ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.shadowColor = tr.acc; ctx.shadowBlur = 12; ctx.stroke();
      for (let k = 0; k < 2; k++) {
        const rp = ((t * 1.4 + k * 0.5) % 1);
        ctx.beginPath(); ctx.arc(ex, mid, 4 + rp * 11, 0, Math.PI * 2);
        ctx.strokeStyle = tr.acc; ctx.globalAlpha = (1 - rp) * 0.85; ctx.lineWidth = 1.4; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (mode === "iam_arcade") {
      ctx.beginPath();
      for (let x = 4; x <= ex; x += 8) {
        const st = playing ? (Math.floor(Math.sin(x * 0.06 - t * 6) * 2.2) * 2.5) : 0;
        if (x === 4) ctx.moveTo(x, mid + st); else { ctx.lineTo(x, mid + st); ctx.lineTo(x + 4, mid + st); }
      }
      ctx.strokeStyle = tr.acc; ctx.lineWidth = 3; ctx.shadowColor = tr.acc; ctx.shadowBlur = 12; ctx.stroke();
    } else {
      const g = ctx.createLinearGradient(4, 0, ex, 0);
      g.addColorStop(0, tr.acc2); g.addColorStop(0.65, tr.acc); g.addColorStop(1, "#ffffff");
      ctx.beginPath();
      for (let x = 4; x <= ex; x += 5) {
        const wv = (mode === "iam_velvet" && playing) ? Math.sin(x * 0.07 - t * 6.5) * 2.4 : 0;
        x === 4 ? ctx.moveTo(x, mid + wv) : ctx.lineTo(x, mid + wv);
      }
      ctx.strokeStyle = g; ctx.lineWidth = 4.2; ctx.shadowColor = tr.acc; ctx.shadowBlur = 13; ctx.stroke();
    }
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffffff"; ctx.shadowColor = tr.acc; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(ex + 6, mid); ctx.lineTo(ex, mid - 4.5); ctx.lineTo(ex - 4, mid); ctx.lineTo(ex, mid + 4.5); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0;
  }

  function drawIamMusicCardInner(canvas, time, state) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height;
    ctx.clearRect(0, 0, W, H);
    const t = state.isPlaying ? time : 1.5;

    // Clean brutalist speaker-grille micro-dots (NO top-right equalizer per user request!)
    ctx.fillStyle = "rgba(255,255,255,0.036)";
    for (let x = 18; x < W; x += 26) {
      for (let y = 18; y < H; y += 26) ctx.fillRect(x, y, 1.4, 1.4);
    }

    // Subtle sweeping chrome metallic glass reflection
    const beamX = ((t * 88) % (W + 260)) - 130;
    const bgG = ctx.createLinearGradient(beamX - 65, 0, beamX + 65, H);
    bgG.addColorStop(0, "rgba(255,255,255,0)");
    bgG.addColorStop(0.5, "rgba(255,255,255,0.045)");
    bgG.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = bgG; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function drawIamMusicCoverHalo(canvas, time, state) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.455;
    ctx.clearRect(0, 0, W, H);
    const t = state.isPlaying ? time : 1.5;
    const tr = (state.cinematic && state.cinematic.iamMeta) || IAM_TRACKS[0];

    ctx.save(); ctx.translate(cx, cy);
    const ticks = 32;
    for (let i = 0; i < ticks; i++) {
      const a = (i / ticks) * Math.PI * 2 + t * 0.35;
      const inner = R - (i % 4 === 0 ? 8 : 3.5);
      ctx.strokeStyle = i % 4 === 0 ? tr.acc : "rgba(255,255,255,0.28)";
      ctx.lineWidth = i % 4 === 0 ? 2 : 1;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R); ctx.stroke();
    }
    ctx.rotate(-t * 0.85);
    ctx.strokeStyle = tr.acc; ctx.lineWidth = 2.2; ctx.shadowColor = tr.acc; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(0, 0, R + 3, 0, Math.PI * 0.55); ctx.stroke();
    ctx.strokeStyle = tr.acc2; ctx.shadowColor = tr.acc2;
    ctx.beginPath(); ctx.arc(0, 0, R + 3, Math.PI, Math.PI * 1.38); ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function drawIamMusicLyricsBg(canvas, time, state) {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.save(); ctx.scale(dpr, dpr);
    const W = rect.width, H = rect.height;
    ctx.clearRect(0, 0, W, H);
    const t = state.isPlaying ? time : 1.5;
    const tr = (state.cinematic && state.cinematic.iamMeta) || IAM_TRACKS[0];

    for (let r = 0; r < 3; r++) {
      const p = ((t * 0.32 + r * 0.33) % 1);
      ctx.beginPath(); ctx.arc(W * 0.84, H * 0.5, 22 + p * 120, 0, Math.PI * 2);
      ctx.strokeStyle = tr.acc; ctx.globalAlpha = (1 - p) * 0.25; ctx.lineWidth = 1.5; ctx.stroke();
    }
    ctx.globalAlpha = 0.28; ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const y = H * 0.5 + Math.sin(x * 0.025 - t * 4.2) * 14 * Math.sin((x / W) * Math.PI);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = tr.acc; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.restore();
  }

  window.CinematicFX = {
    pickCinematicTheme,
    drawBackground,
    drawForeground,
    drawSpecialBar,
    drawColorAmericanFlag,
    drawBeatSwitchMarkers,
    getBeatSwitchConfig,
    drawAllTheLoveCardInner,
    drawAllTheLoveCoverHalo,
    drawAllTheLoveLyricsBg,
    getAllTheLoveAscensionLevel,
    drawNewLifeCardInner,
    drawNewLifeCoverHalo,
    drawNewLifeLyricsBg,
    drawIamMusicCardInner,
    drawIamMusicCoverHalo,
    drawIamMusicLyricsBg,
    clear,
  };
})();
