// 100 Song-Reactive Animated Border Effects + Special Progress Bars (Unshaken RDR2 & Metallica)
// 100% local, 60 FPS, zero AI tokens.

(function () {
  const borderParticles = [];
  const barParticles = [];

  function pointOnRoundedRect(u, x, y, w, h, r) {
    const sw = Math.max(1, w - 2 * r);
    const sh = Math.max(1, h - 2 * r);
    const arc = (Math.PI / 2) * r;
    const perim = 2 * sw + 2 * sh + 4 * arc;
    let d = (((u % 1) + 1) % 1) * perim;

    if (d < sw) return { x: x + r + d, y, nx: 0, ny: -1 };
    d -= sw;
    if (d < arc) {
      const a = -Math.PI / 2 + d / r;
      return { x: x + w - r + Math.cos(a) * r, y: y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
    }
    d -= arc;
    if (d < sh) return { x: x + w, y: y + r + d, nx: 1, ny: 0 };
    d -= sh;
    if (d < arc) {
      const a = d / r;
      return { x: x + w - r + Math.cos(a) * r, y: y + h - r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
    }
    d -= arc;
    if (d < sw) return { x: x + w - r - d, y: y + h, nx: 0, ny: 1 };
    d -= sw;
    if (d < arc) {
      const a = Math.PI / 2 + d / r;
      return { x: x + r + Math.cos(a) * r, y: y + h - r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
    }
    d -= arc;
    if (d < sh) return { x, y: y + h - r - d, nx: -1, ny: 0 };
    d -= sh;
    const a = Math.PI + d / r;
    return { x: x + r + Math.cos(a) * r, y: y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) };
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function spawnBorder(p) {
    if (borderParticles.length < 105) borderParticles.push(p);
  }

  function spawnBar(p) {
    if (barParticles.length < 70) barParticles.push(p);
  }

  // =========================================================================
  // 100 DISTINCT BORDER EFFECT DEFINITIONS
  // Each spec configures a unique combination of base stroke, pulse/beat,
  // perimeter comets/lightning/EKG/strobes/strings/equalizer/grid/glitch,
  // and custom particle physics & shapes.
  // =========================================================================
  const EFFECTS = {
    // 1-10: Signature Iconic Effects
    heartbreak_808: { base: "pulse_heart", beatPeriod: 1.35, comets: 1, cometStyle: "ekg", speed: 0.2, pRate: 0.22, pShape: "diamond", pDir: "drift", colorMode: "palette" },
    unshaken_rdr2: { base: "warm_glow", comets: 1, cometStyle: "smooth", speed: 0.11, pRate: 0.45, pShape: "dot", pDir: "wind_right", colorMode: "sunset" },
    black_beatles_flash: { base: "bass_kick", beatPeriod: 0.52, flash: true, comets: 2, cometStyle: "smooth", speed: 0.34, pRate: 0.28, pShape: "star", pDir: "burst", colorMode: "gold_white" },
    metallica_lightning: { base: "electric_hum", bolts: 3, speed: 0.44, pRate: 0.3, pShape: "streak", pDir: "burst", colorMode: "electric_blue" },
    metallica_puppets: { base: "ember_flicker", strings: true, comets: 2, cometStyle: "smooth", speed: 0.16, pRate: 0.42, pShape: "dot", pDir: "rise", colorMode: "crimson" },
    metallica_black: { base: "bass_kick", beatPeriod: 0.58, comets: 2, cometStyle: "chrome", speed: 0.28, pRate: 0.24, pShape: "diamond", pDir: "burst", colorMode: "chrome" },
    metallica_justice: { base: "shatter_pulse", spikes: 12, comets: 2, cometStyle: "smooth", speed: 0.22, pRate: 0.28, pShape: "diamond", pDir: "outward", colorMode: "silver" },
    metallica_thrash: { base: "ember_flicker", bolts: 2, cornerSparks: true, speed: 0.48, pRate: 0.38, pShape: "streak", pDir: "burst", colorMode: "palette" },
    donda_drill: { base: "bass_kick", beatPeriod: 0.46, glitch: "mono", dash: [10, 6], speed: 0.36, pRate: 0.25, pShape: "square", pDir: "burst", colorMode: "chrome" },
    donda_lunar: { base: "slow_breath", comets: 1, cometStyle: "smooth", speed: 0.08, pRate: 0.18, pShape: "star", pDir: "float", colorMode: "silver" },

    // 11-20: Fire, Heat, Lava, Solar
    fire_classic: { base: "ember_flicker", pRate: 0.5, pShape: "dot", pDir: "rise", colorMode: "palette" },
    inferno_surge: { base: "ember_flicker", comets: 2, cometStyle: "wave", speed: 0.28, pRate: 0.58, pShape: "dot", pDir: "rise_fast", colorMode: "crimson" },
    lava_veins: { base: "heavy_glow", comets: 1, cometStyle: "smooth", speed: 0.07, pRate: 0.24, pShape: "dot", pDir: "rise", colorMode: "lava" },
    solar_corona: { base: "solar_flare", pRate: 0.38, pShape: "dot", pDir: "outward", colorMode: "gold" },
    ember_wind: { base: "warm_glow", pRate: 0.46, pShape: "dot", pDir: "wind_right", colorMode: "palette" },
    phoenix_wings: { base: "ember_flicker", comets: 2, cometStyle: "wave", speed: 0.24, pRate: 0.42, pShape: "petal", pDir: "rise", colorMode: "sunset" },
    forge_sparks: { base: "warm_glow", cornerSparks: true, pRate: 0.35, pShape: "streak", pDir: "fall_spark", colorMode: "gold" },
    campfire_glow: { base: "slow_breath", pRate: 0.3, pShape: "dot", pDir: "rise", colorMode: "sunset" },
    volcanic_ash: { base: "heavy_glow", pRate: 0.36, pShape: "smoke", pDir: "rise", colorMode: "crimson" },
    sunburst_rays: { base: "solar_flare", eqBars: 20, speed: 0.15, pRate: 0.22, pShape: "star", pDir: "outward", colorMode: "gold" },

    // 21-30: Electric, Cyber, Glitch, Neon
    electric_dual: { base: "electric_hum", bolts: 2, speed: 0.38, pRate: 0.2, pShape: "streak", pDir: "burst", colorMode: "palette" },
    tesla_coil: { base: "electric_hum", bolts: 3, cornerSparks: true, speed: 0.52, pRate: 0.3, pShape: "dot", pDir: "outward", colorMode: "electric_blue" },
    cyber_grid: { base: "clean", dash: [12, 8], speed: 0.4, pRate: 0.18, pShape: "square", pDir: "drift", colorMode: "palette" },
    cyber_pulse: { base: "bass_kick", beatPeriod: 0.5, dash: [16, 6], speed: 0.55, pRate: 0.24, pShape: "square", pDir: "outward", colorMode: "neon" },
    glitch_rgb: { base: "clean", glitch: "rgb", speed: 0.3, pRate: 0.22, pShape: "square", pDir: "burst", colorMode: "palette" },
    glitch_mono: { base: "bass_kick", beatPeriod: 0.62, glitch: "mono", comets: 1, cometStyle: "chrome", speed: 0.28, pRate: 0.22, pShape: "dot", pDir: "burst", colorMode: "chrome" },
    matrix_rain: { base: "clean", comets: 3, cometStyle: "smooth", speed: 0.32, pRate: 0.38, pShape: "square", pDir: "fall", colorMode: "matrix" },
    laser_club: { base: "bass_kick", beatPeriod: 0.48, comets: 3, cometStyle: "smooth", speed: 0.58, pRate: 0.2, pShape: "streak", pDir: "outward", colorMode: "palette" },
    neon_strobe: { base: "bass_kick", beatPeriod: 0.44, flash: true, comets: 2, cometStyle: "smooth", speed: 0.46, pRate: 0.24, pShape: "diamond", pDir: "burst", colorMode: "neon" },
    synthwave_scan: { base: "warm_glow", dash: [20, 10], comets: 2, cometStyle: "smooth", speed: 0.26, pRate: 0.2, pShape: "star", pDir: "drift", colorMode: "synthwave" },

    // 31-40: Space, Night, Stars, Cosmic
    stardust_twin: { base: "clean", comets: 2, cometStyle: "smooth", speed: 0.13, pRate: 0.24, pShape: "star", pDir: "float", colorMode: "palette" },
    stardust_spiral: { base: "clean", comets: 4, cometStyle: "spiral", speed: 0.15, pRate: 0.26, pShape: "star", pDir: "float", colorMode: "palette" },
    aurora_borealis: { base: "slow_breath", comets: 2, cometStyle: "aurora", speed: 0.1, pRate: 0.2, pShape: "dot", pDir: "float", colorMode: "aurora" },
    comet_trail: { base: "clean", comets: 1, cometStyle: "long", speed: 0.45, pRate: 0.4, pShape: "dot", pDir: "drift", colorMode: "palette" },
    meteor_shower: { base: "clean", comets: 3, cometStyle: "long", speed: 0.4, pRate: 0.35, pShape: "streak", pDir: "fall_diag", colorMode: "palette" },
    orbit_planets: { base: "clean", orbs: 3, speed: 0.15, pRate: 0.12, pShape: "dot", pDir: "float", colorMode: "palette" },
    lunar_eclipse: { base: "slow_breath", comets: 1, cometStyle: "smooth", speed: 0.09, pRate: 0.16, pShape: "ring", pDir: "float", colorMode: "silver" },
    nebula_mist: { base: "heavy_glow", comets: 2, cometStyle: "aurora", speed: 0.08, pRate: 0.28, pShape: "smoke", pDir: "float", colorMode: "palette" },
    supernova_pulse: { base: "pulse_heart", beatPeriod: 1.6, orbs: 4, speed: 0.2, pRate: 0.3, pShape: "star", pDir: "outward", colorMode: "palette" },
    blackhole_ring: { base: "heavy_glow", comets: 2, cometStyle: "spiral", speed: 0.22, pRate: 0.24, pShape: "dot", pDir: "inward", colorMode: "palette" },

    // 41-50: Water, Ice, Rain, Storm
    frost_crystal: { base: "shimmer_cold", pRate: 0.26, pShape: "diamond", pDir: "fall", colorMode: "ice" },
    blizzard_drift: { base: "shimmer_cold", comets: 2, cometStyle: "smooth", speed: 0.3, pRate: 0.48, pShape: "dot", pDir: "wind_left", colorMode: "ice" },
    rain_drops: { base: "clean", pRate: 0.44, pShape: "streak", pDir: "rain", colorMode: "palette" },
    heavy_downpour: { base: "shimmer_cold", bolts: 1, speed: 0.32, pRate: 0.56, pShape: "streak", pDir: "rain", colorMode: "ice" },
    ocean_tide: { base: "slow_breath", comets: 1, cometStyle: "wave", speed: 0.12, pRate: 0.18, pShape: "ring", pDir: "float", colorMode: "palette" },
    donda_storm: { base: "shimmer_cold", comets: 2, cometStyle: "wave", bolts: 1, speed: 0.32, pRate: 0.36, pShape: "streak", pDir: "wind_right", colorMode: "silver" },
    water_ripples: { base: "clean", pRate: 0.14, pShape: "ring", pDir: "still", colorMode: "palette" },
    sonar_ping: { base: "clean", comets: 1, cometStyle: "radar", speed: 0.25, pRate: 0.1, pShape: "ring", pDir: "still", colorMode: "palette" },
    glacier_gleam: { base: "shatter_pulse", comets: 2, cometStyle: "smooth", speed: 0.12, pRate: 0.2, pShape: "diamond", pDir: "float", colorMode: "ice" },
    misty_harbor: { base: "slow_breath", pRate: 0.28, pShape: "smoke", pDir: "drift", colorMode: "palette" },

    // 51-60: Hip-Hop, Trap, Bass, Phonk, Club
    bass_equalizer: { base: "clean", eqBars: 28, speed: 0.2, pRate: 0.12, pShape: "dot", pDir: "outward", colorMode: "palette" },
    trap_808_shock: { base: "bass_kick", beatPeriod: 0.54, eqBars: 18, speed: 0.3, pRate: 0.24, pShape: "ring", pDir: "outward", colorMode: "palette" },
    phonk_drift: { base: "bass_kick", beatPeriod: 0.42, glitch: "rgb", comets: 2, cometStyle: "smooth", speed: 0.48, pRate: 0.3, pShape: "streak", pDir: "wind_left", colorMode: "crimson" },
    club_spotlight: { base: "clean", comets: 1, cometStyle: "spotlight", speed: 0.2, pRate: 0.16, pShape: "star", pDir: "float", colorMode: "gold_white" },
    champagne_bubbles: { base: "warm_glow", pRate: 0.34, pShape: "ring", pDir: "rise", colorMode: "gold" },
    gold_luxury: { base: "warm_glow", comets: 1, cometStyle: "smooth", speed: 0.16, pRate: 0.26, pShape: "star", pDir: "float", colorMode: "gold" },
    diamond_bling: { base: "shatter_pulse", comets: 2, cometStyle: "chrome", speed: 0.22, pRate: 0.3, pShape: "star", pDir: "still", colorMode: "gold_white" },
    donda_groove: { base: "bass_kick", beatPeriod: 0.56, comets: 2, cometStyle: "wave", speed: 0.24, pRate: 0.2, pShape: "dot", pDir: "outward", colorMode: "silver" },
    donda_inferno: { base: "ember_flicker", comets: 2, cometStyle: "smooth", speed: 0.26, pRate: 0.44, pShape: "dot", pDir: "rise", colorMode: "crimson" },
    donda_piano: { base: "pulse_heart", beatPeriod: 1.7, pRate: 0.16, pShape: "ring", pDir: "float", colorMode: "silver" },

    // 61-70: Rock, Metal, Goth, Dark, Blood
    chain_sparks: { base: "warm_glow", cornerSparks: true, speed: 0.25, pRate: 0.22, pShape: "dot", pDir: "burst", colorMode: "palette" },
    blood_pulse: { base: "pulse_heart", beatPeriod: 1.2, pRate: 0.24, pShape: "dot", pDir: "drip", colorMode: "crimson" },
    gothic_thorns: { base: "heavy_glow", spikes: 18, speed: 0.04, pRate: 0.18, pShape: "diamond", pDir: "drift", colorMode: "palette" },
    shadow_smoke: { base: "heavy_glow", pRate: 0.32, pShape: "smoke", pDir: "rise", colorMode: "palette" },
    crimson_rage: { base: "bass_kick", beatPeriod: 0.45, spikes: 14, cornerSparks: true, speed: 0.3, pRate: 0.35, pShape: "streak", pDir: "burst", colorMode: "crimson" },
    iron_anvil: { base: "bass_kick", beatPeriod: 0.65, cornerSparks: true, comets: 1, cometStyle: "chrome", speed: 0.32, pRate: 0.28, pShape: "streak", pDir: "fall_spark", colorMode: "silver" },
    vampire_velvet: { base: "slow_breath", comets: 2, cometStyle: "smooth", speed: 0.11, pRate: 0.2, pShape: "petal", pDir: "drip", colorMode: "crimson" },
    obsidian_crack: { base: "shatter_pulse", glitch: "mono", speed: 0.18, pRate: 0.24, pShape: "diamond", pDir: "burst", colorMode: "chrome" },
    toxic_acid: { base: "ember_flicker", pRate: 0.34, pShape: "ring", pDir: "rise", colorMode: "toxic" },
    nuclear_core: { base: "bass_kick", beatPeriod: 0.5, orbs: 3, speed: 0.36, pRate: 0.3, pShape: "ring", pDir: "outward", colorMode: "toxic" },

    // 71-80: Nature, Floral, Indie, Acoustic, Chill
    sakura_petals: { base: "clean", pRate: 0.28, pShape: "petal", pDir: "wind_right", colorMode: "sakura" },
    firefly_woods: { base: "slow_breath", pRate: 0.22, pShape: "dot", pDir: "firefly", colorMode: "palette" },
    autumn_leaves: { base: "warm_glow", pRate: 0.28, pShape: "petal", pDir: "fall_diag", colorMode: "sunset" },
    meadow_breeze: { base: "slow_breath", comets: 1, cometStyle: "wave", speed: 0.1, pRate: 0.2, pShape: "petal", pDir: "wind_right", colorMode: "palette" },
    acoustic_warmth: { base: "slow_breath", comets: 1, cometStyle: "smooth", speed: 0.08, pRate: 0.14, pShape: "dot", pDir: "float", colorMode: "palette" },
    lofi_vinyl: { base: "clean", comets: 2, cometStyle: "smooth", speed: 0.09, pRate: 0.12, pShape: "dot", pDir: "drift", colorMode: "palette" },
    velvet_rnb: { base: "slow_breath", comets: 2, cometStyle: "aurora", speed: 0.1, pRate: 0.16, pShape: "dot", pDir: "float", colorMode: "palette" },
    silk_ribbon: { base: "clean", comets: 2, cometStyle: "wave", speed: 0.15, pRate: 0.12, pShape: "dot", pDir: "float", colorMode: "palette" },
    zen_breath: { base: "slow_breath", pRate: 0.08, pShape: "ring", pDir: "still", colorMode: "palette" },
    midnight_jazz: { base: "warm_glow", comets: 1, cometStyle: "spotlight", speed: 0.12, pRate: 0.18, pShape: "smoke", pDir: "rise", colorMode: "gold" },

    // 81-90: Retro, Gaming, Arcade, Soundtrack, Pop
    pixel_snake: { base: "clean", pixelSnake: true, speed: 0.28, pRate: 0.12, pShape: "square", pDir: "drift", colorMode: "palette" },
    arcade_neon: { base: "clean", pixelSnake: true, dash: [8, 8], speed: 0.36, pRate: 0.2, pShape: "square", pDir: "outward", colorMode: "neon" },
    prism_rainbow: { base: "prism", comets: 3, cometStyle: "prism", speed: 0.2, pRate: 0.22, pShape: "star", pDir: "float", colorMode: "prism" },
    confetti_pop: { base: "clean", pRate: 0.36, pShape: "square", pDir: "rise", colorMode: "palette" },
    summer_wave: { base: "warm_glow", comets: 2, cometStyle: "wave", speed: 0.2, pRate: 0.24, pShape: "dot", pDir: "float", colorMode: "palette" },
    cinema_gold: { base: "slow_breath", comets: 2, cometStyle: "spotlight", speed: 0.11, pRate: 0.16, pShape: "star", pDir: "float", colorMode: "gold" },
    epic_symphony: { base: "heavy_glow", comets: 4, cometStyle: "spiral", speed: 0.18, pRate: 0.26, pShape: "star", pDir: "outward", colorMode: "palette" },
    turbo_nitro: { base: "bass_kick", beatPeriod: 0.4, comets: 2, cometStyle: "long", speed: 0.6, pRate: 0.4, pShape: "streak", pDir: "wind_left", colorMode: "palette" },
    gta_sunset: { base: "warm_glow", comets: 2, cometStyle: "smooth", speed: 0.22, pRate: 0.28, pShape: "star", pDir: "wind_right", colorMode: "synthwave" },
    kaleidoscope_spin: { base: "prism", orbs: 6, speed: 0.24, pRate: 0.24, pShape: "diamond", pDir: "outward", colorMode: "prism" },

    // 91-100: Abstract, Glass, Plasma, Frequency, Ethereal
    plasma_core: { base: "heavy_glow", comets: 2, cometStyle: "spiral", speed: 0.3, pRate: 0.26, pShape: "dot", pDir: "outward", colorMode: "palette" },
    sonar_wave: { base: "clean", comets: 1, cometStyle: "wave", speed: 0.19, pRate: 0.16, pShape: "ring", pDir: "still", colorMode: "palette" },
    glass_shatter: { base: "shatter_pulse", pRate: 0.24, pShape: "diamond", pDir: "outward", colorMode: "silver" },
    hologram_scan: { base: "clean", dash: [6, 6], comets: 2, cometStyle: "aurora", speed: 0.22, pRate: 0.2, pShape: "diamond", pDir: "float", colorMode: "aurora" },
    quantum_dots: { base: "clean", orbs: 5, speed: 0.3, pRate: 0.22, pShape: "dot", pDir: "burst", colorMode: "palette" },
    harmonic_strings: { base: "clean", eqBars: 24, comets: 1, cometStyle: "wave", speed: 0.16, pRate: 0.12, pShape: "dot", pDir: "float", colorMode: "palette" },
    ethereal_halo: { base: "slow_breath", comets: 2, cometStyle: "smooth", speed: 0.1, pRate: 0.22, pShape: "star", pDir: "rise", colorMode: "gold_white" },
    chrome_liquid: { base: "clean", comets: 3, cometStyle: "chrome", speed: 0.2, pRate: 0.16, pShape: "dot", pDir: "float", colorMode: "chrome" },
    pulse_echo: { base: "pulse_heart", beatPeriod: 1.0, pRate: 0.18, pShape: "ring", pDir: "outward", colorMode: "palette" },
    stardust_zenith: { base: "slow_breath", comets: 3, cometStyle: "spiral", speed: 0.12, pRate: 0.26, pShape: "star", pDir: "float", colorMode: "palette" },
  };

  const ALL_EFFECT_NAMES = Object.keys(EFFECTS); // Exactly 100 effects!

  // =========================================================================
  // 3-LAYER SMART SONG MATCHER (Returns { borderFx, barMode })
  // =========================================================================
  const TRACK_KEYWORD_RULES = [
    ["black_beatles_flash", /\b(black beatles|mannequin|paparazzi|flashing lights|camera|spotlight)\b/],
    ["electric_dual", /\b(lightning|thunder|thunderstruck|electric|shock|volt|high voltage|static)\b/],
    ["heartbreak_808", /\b(heartless|heartbreak|broken heart|love lockdown|say you will|welcome to heartbreak|street lights|coldest winter)\b/],
    ["fire_classic", /\b(fire|burn|burning|flame|flames|inferno|hell|blaze|torch|ignite)\b/],
    ["frost_crystal", /\b(ice|snow|cold|winter|frost|frozen|freeze|arctic|blizzard|glacier)\b/],
    ["rain_drops", /\b(rain|raining|tear|tears|cry|crying|drown|umbrella|drizzle)\b/],
    ["ocean_tide", /\b(ocean|sea|wave|waves|water|river|tide|surf|coast|swim)\b/],
    ["sakura_petals", /\b(sakura|bloom|flower|petal|spring|cherry|blossom|garden)\b/],
    ["matrix_rain", /\b(matrix|code|digital|system|hack|binary|algorithm)\b/],
    ["laser_club", /\b(rave|club|techno|disco|party|trance|strobe|laser)\b/],
    ["blood_pulse", /\b(blood|vampire|bite|crimson|scarlet|bleed|fang|redrum)\b/],
    ["gold_luxury", /\b(gold|golden|crown|king|royal|rich|luxury|bling)\b/],
    ["diamond_bling", /\b(diamond|diamonds|shine|crystal|jewel|ice out)\b/],
    ["aurora_borealis", /\b(aurora|heaven|angel|ethereal|paradise|divine|halo)\b/],
    ["prism_rainbow", /\b(prism|rainbow|spectrum|kaleidoscope|psychedelic|colors)\b/],
    ["orbit_planets", /\b(space|orbit|planet|mars|saturn|astronaut|rocket|gravity)\b/],
    ["comet_trail", /\b(comet|meteor|shooting star|fast|speed|turbo|nitro|drive|highway)\b/],
    ["lunar_eclipse", /\b(moon|lunar|midnight|eclipse|crescent|twilight)\b/],
    ["solar_corona", /\b(sun|solar|morning|dawn|sunrise|sunshine|daylight)\b/],
    ["smoke_shadow", /\b(smoke|fog|haze|mist|cloud|clouds|vapor)\b/],
    ["lava_veins", /\b(lava|magma|volcano|molten|obsidian)\b/],
    ["firefly_woods", /\b(forest|woods|nature|firefly|meadow|tree|wilderness)\b/],
    ["toxic_acid", /\b(toxic|acid|venom|poison|radioactive|slime)\b/],
    ["gothic_thorns", /\b(thorn|rose|gothic|goth|shadow|phantom|nightmare|curse|dark)\b/],
    ["pixel_snake", /\b(8-bit|arcade|game|los santos|gta|pixel|synthwave)\b/],
    ["champagne_bubbles", /\b(champagne|toast|glamour|vip|ballroom)\b/],
    ["water_ripples", /\b(echo|reverb|ripple|quiet|whisper|piano|lullaby)\b/],
    ["ember_wind", /\b(desert|sand|wind|dust|cowboy|western|outlaw|wild)\b/],
    ["stardust_twin", /\b(night|nights|star|stars|dream|sky|galaxy|cosmic|astral)\b/],
    ["glitch_rgb", /\b(glitch|error|corrupt|distorted|phonk|crash)\b/],
    ["pulse_echo", /\b(love|pain|soul|lonely|sad|miss|hurt|memory|fade)\b/],
    ["chain_sparks", /\b(war|stalingrad|grave|death|iron|steel|chain|kill|rage)\b/],
  ];

  const GENRE_POOLS = {
    metal: ["chain_sparks", "crimson_rage", "iron_anvil", "metallica_thrash", "lava_veins", "gothic_thorns", "forge_sparks", "blood_pulse"],
    hiphop: ["trap_808_shock", "bass_equalizer", "black_beatles_flash", "glitch_mono", "gold_luxury", "diamond_bling", "neon_strobe", "phonk_drift"],
    rnb: ["velvet_rnb", "silk_ribbon", "stardust_twin", "midnight_jazz", "aurora_borealis", "pulse_echo", "ethereal_halo", "lunar_eclipse"],
    electronic: ["laser_club", "cyber_pulse", "synthwave_scan", "matrix_rain", "neon_strobe", "hologram_scan", "plasma_core", "arcade_neon"],
    rock: ["electric_dual", "forge_sparks", "fire_classic", "turbo_nitro", "tesla_coil", "chain_sparks", "glass_shatter"],
    ambient: ["zen_breath", "aurora_borealis", "nebula_mist", "water_ripples", "lunar_eclipse", "misty_harbor", "stardust_zenith"],
    soundtrack: ["epic_symphony", "cinema_gold", "ember_wind", "club_spotlight", "stardust_spiral", "gta_sunset", "supernova_pulse"],
    pop: ["confetti_pop", "prism_rainbow", "summer_wave", "champagne_bubbles", "kaleidoscope_spin", "sakura_petals", "solar_corona"],
    jazz: ["midnight_jazz", "lofi_vinyl", "acoustic_warmth", "campfire_glow", "velvet_rnb"],
    indie: ["firefly_woods", "autumn_leaves", "meadow_breeze", "acoustic_warmth", "rain_drops", "ocean_tide"],
  };

  const COLOR_POOLS = {
    monochrome: ["glitch_mono", "chrome_liquid", "lunar_eclipse", "glass_shatter", "obsidian_crack", "club_spotlight", "donda_lunar", "donda_drill"],
    warm: ["fire_classic", "ember_wind", "lava_veins", "solar_corona", "gold_luxury", "phoenix_wings", "autumn_leaves", "campfire_glow", "inferno_surge", "sunburst_rays"],
    cool: ["frost_crystal", "ocean_tide", "rain_drops", "electric_dual", "sonar_ping", "aurora_borealis", "sonar_wave", "water_ripples", "blizzard_drift", "glacier_gleam"],
    green: ["firefly_woods", "toxic_acid", "matrix_rain", "meadow_breeze", "nuclear_core", "aurora_borealis", "zen_breath", "hologram_scan"],
    purple: ["stardust_twin", "stardust_spiral", "prism_rainbow", "laser_club", "orbit_planets", "velvet_rnb", "plasma_core", "sakura_petals", "cyber_grid", "nebula_mist"],
  };

  function pickSongTheme(meta, genres, isMonochrome, dominantHue) {
    const track = (meta.name || "").toLowerCase();
    const album = (meta.album || "").toLowerCase();
    const artist = (meta.artists || "").toLowerCase();
    const fullText = `${track} ${album} ${artist}`;
    const genreStr = (genres || []).join(" ").toLowerCase();

    // --- LAYER 1: SPECIAL ICONIC SIGNATURES ---
    // 1. D'Angelo - Unshaken (RDR2)
    if (track.includes("unshaken") || (artist.includes("d'angelo") && album.includes("red dead"))) {
      return { borderFx: "unshaken_rdr2", barMode: "unshaken" };
    }

    // 2. Metallica Special Borders + Special Progress Bars
    if (artist.includes("metallica")) {
      if (album.includes("ride the lightning") || track.includes("lightning") || track.includes("call of ktulu") || track.includes("trapped under ice")) {
        return { borderFx: track.includes("ice") ? "frost_crystal" : "metallica_lightning", barMode: "metallica_lightning" };
      }
      if (album.includes("master of puppets") || track.includes("master of puppets") || track.includes("battery") || track.includes("orion")) {
        return { borderFx: "metallica_puppets", barMode: "metallica_puppets" };
      }
      if (album.includes("justice for all") || track.includes("one") || track.includes("blackened") || track.includes("harvester")) {
        return { borderFx: "metallica_justice", barMode: "metallica_steel" };
      }
      if (album === "metallica" || album.includes("black album") || track.includes("sandman") || track.includes("nothing else") || track.includes("sad but true") || track.includes("unforgiven")) {
        return { borderFx: track.includes("nothing else") ? "donda_piano" : "metallica_black", barMode: "metallica_steel" };
      }
      return { borderFx: "metallica_thrash", barMode: "metallica_steel" };
    }

    // 3. Kanye West - 808s & Heartbreak (ALWAYS heartbeat + EKG!)
    if (album.includes("808s") || album.includes("heartbreak")) {
      return { borderFx: "heartbreak_808", barMode: "ember" };
    }

    // 4. Kanye West - Donda (Track-by-track mood distinction!)
    if (album.includes("donda")) {
      if (/\b(off the grid|praise god|ok ok|junya|jonah|tell the vision)\b/.test(track)) return { borderFx: "donda_drill", barMode: "ember" };
      if (/\b(moon|24|no child|remote control|new again)\b/.test(track)) return { borderFx: "donda_lunar", barMode: "ember" };
      if (/\b(come to life|jesus lord|lord i need|keep my spirit|pure souls|jail)\b/.test(track)) return { borderFx: "donda_piano", barMode: "ember" };
      if (/\b(hurricane)\b/.test(track)) return { borderFx: "donda_storm", barMode: "ember" };
      if (/\b(heaven and hell|god breathed)\b/.test(track)) return { borderFx: "donda_inferno", barMode: "ember" };
      return { borderFx: "donda_groove", barMode: "ember" };
    }

    // 5. Black Beatles (Rae Sremmurd)
    if (track.includes("black beatles") || artist.includes("rae sremmurd")) {
      return { borderFx: "black_beatles_flash", barMode: "ember" };
    }

    // 6. Playboi Carti monochrome / rage
    if (artist.includes("playboi carti") && isMonochrome) {
      return { borderFx: "glitch_mono", barMode: "ember" };
    }

    // 7. KIDS SEE GHOSTS
    if (artist.includes("kids see ghosts") || album.includes("kids see ghosts")) {
      if (track.includes("fire")) return { borderFx: "fire_classic", barMode: "ember" };
      if (track.includes("reborn")) return { borderFx: "aurora_borealis", barMode: "ember" };
      return { borderFx: "prism_rainbow", barMode: "ember" };
    }

    // --- LAYER 2: TRACK-FIRST KEYWORD MATCHING ---
    for (const [fx, regex] of TRACK_KEYWORD_RULES) {
      if (regex.test(track)) {
        const resolved = fx === "smoke_shadow" ? "shadow_smoke" : fx;
        if (isMonochrome && (resolved === "prism_rainbow" || resolved === "confetti_pop")) {
          return { borderFx: "glitch_mono", barMode: "ember" };
        }
        return { borderFx: resolved, barMode: "ember" };
      }
    }

    // Check album/artist keywords second
    for (const [fx, regex] of TRACK_KEYWORD_RULES) {
      if (regex.test(fullText)) {
        const resolved = fx === "smoke_shadow" ? "shadow_smoke" : fx;
        if (isMonochrome && (resolved === "prism_rainbow" || resolved === "confetti_pop")) {
          return { borderFx: "glitch_mono", barMode: "ember" };
        }
        return { borderFx: resolved, barMode: "ember" };
      }
    }

    // --- LAYER 3: GENRE + COVER COLOR + DETERMINISTIC HASH ACROSS ALL 100 EFFECTS ---
    const seed = hashString(`${track}|${album}|${artist}`);
    if (genreStr) {
      if (/metal|thrash|deathcore|hardcore|sludge/.test(genreStr)) return { borderFx: GENRE_POOLS.metal[seed % GENRE_POOLS.metal.length], barMode: "ember" };
      if (/phonk|trap|rap|hip hop|drill/.test(genreStr)) return { borderFx: isMonochrome ? "glitch_mono" : GENRE_POOLS.hiphop[seed % GENRE_POOLS.hiphop.length], barMode: "ember" };
      if (/r&b|soul|neo soul/.test(genreStr)) return { borderFx: GENRE_POOLS.rnb[seed % GENRE_POOLS.rnb.length], barMode: "ember" };
      if (/edm|house|techno|electronic|synth|cyber|dubstep/.test(genreStr)) return { borderFx: GENRE_POOLS.electronic[seed % GENRE_POOLS.electronic.length], barMode: "ember" };
      if (/rock|punk|grunge|alt/.test(genreStr)) return { borderFx: GENRE_POOLS.rock[seed % GENRE_POOLS.rock.length], barMode: "ember" };
      if (/ambient|lofi|sleep|chill|new age/.test(genreStr)) return { borderFx: GENRE_POOLS.ambient[seed % GENRE_POOLS.ambient.length], barMode: "ember" };
      if (/soundtrack|score|orchestra|classical|game/.test(genreStr)) return { borderFx: GENRE_POOLS.soundtrack[seed % GENRE_POOLS.soundtrack.length], barMode: "ember" };
      if (/jazz|blues/.test(genreStr)) return { borderFx: GENRE_POOLS.jazz[seed % GENRE_POOLS.jazz.length], barMode: "ember" };
      if (/indie|folk|acoustic/.test(genreStr)) return { borderFx: GENRE_POOLS.indie[seed % GENRE_POOLS.indie.length], barMode: "ember" };
      if (/pop|dance/.test(genreStr)) return { borderFx: GENRE_POOLS.pop[seed % GENRE_POOLS.pop.length], barMode: "ember" };
    }

    if (isMonochrome) return { borderFx: COLOR_POOLS.monochrome[seed % COLOR_POOLS.monochrome.length], barMode: "ember" };
    if (dominantHue < 55 || dominantHue >= 335) return { borderFx: COLOR_POOLS.warm[seed % COLOR_POOLS.warm.length], barMode: "ember" };
    if (dominantHue >= 55 && dominantHue < 165) return { borderFx: COLOR_POOLS.green[seed % COLOR_POOLS.green.length], barMode: "ember" };
    if (dominantHue >= 165 && dominantHue < 255) return { borderFx: COLOR_POOLS.cool[seed % COLOR_POOLS.cool.length], barMode: "ember" };
    return { borderFx: COLOR_POOLS.purple[seed % COLOR_POOLS.purple.length], barMode: "ember" };
  }

  function resolveColors(colorMode, palette, time) {
    switch (colorMode) {
      case "electric_blue": return { c1: "#1d4ed8", accent: "#38bdf8", ember: "#e0f2fe" };
      case "crimson": return { c1: "#991b1b", accent: "#ef4444", ember: "#fecaca" };
      case "chrome": return { c1: "#a1a1aa", accent: "#ffffff", ember: "#f4f4f5" };
      case "silver": return { c1: "#94a3b8", accent: "#e2e8f0", ember: "#ffffff" };
      case "gold": return { c1: "#d97706", accent: "#facc15", ember: "#fef9c3" };
      case "gold_white": return { c1: "#f59e0b", accent: "#fde68a", ember: "#ffffff" };
      case "sunset": return { c1: "#dc2626", accent: "#fb923c", ember: "#fef08a" };
      case "lava": return { c1: "#b91c1c", accent: "#f97316", ember: "#fde047" };
      case "ice": return { c1: "#0284c7", accent: "#7dd3fc", ember: "#f0f9ff" };
      case "matrix": return { c1: "#15803d", accent: "#22c55e", ember: "#bbf7d0" };
      case "toxic": return { c1: "#16a34a", accent: "#4ade80", ember: "#dcfce7" };
      case "sakura": return { c1: "#db2777", accent: "#f472b6", ember: "#fce7f3" };
      case "synthwave": return { c1: "#c026d3", accent: "#38bdf8", ember: "#f0abfc" };
      case "aurora": return { c1: "#10b981", accent: "#34d399", ember: "#a5b4fc" };
      case "neon": return { c1: "#7c3aed", accent: "#22d3ee", ember: "#f472b6" };
      case "prism": {
        const h = (time * 48) % 360;
        return { c1: `hsl(${h},90%,58%)`, accent: `hsl(${(h + 90) % 360},95%,68%)`, ember: `hsl(${(h + 180) % 360},95%,82%)` };
      }
      default: return palette;
    }
  }

  function drawComet(ctx, headU, steps, stepU, bx, by, bw, bh, br, color, width, blur, offsetFn) {
    ctx.beginPath();
    for (let k = 0; k < steps; k++) {
      const pt = pointOnRoundedRect(headU - k * stepU, bx, by, bw, bh, br);
      const off = offsetFn ? offsetFn(k, pt) : { dx: 0, dy: 0 };
      if (k === 0) ctx.moveTo(pt.x + off.dx, pt.y + off.dy);
      else ctx.lineTo(pt.x + off.dx, pt.y + off.dy);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.stroke();
  }

  // =========================================================================
  // BORDER RENDERER
  // =========================================================================
  function drawBorderFx(canvas, pad, radius, dt, time, state) {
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
    const W = rect.width, H = rect.height;
    ctx.clearRect(0, 0, W, H);

    const spec = EFFECTS[state.activeFx] || EFFECTS.stardust_twin;
    const cols = resolveColors(spec.colorMode, state.palette, time);
    const bx = pad, by = pad, bw = W - pad * 2, bh = H - pad * 2, br = radius;
    const playing = state.isPlaying;

    // 1. Base Perimeter Stroke
    let beat = 0;
    let baseAlpha = 0.28;
    let baseWidth = 1.5;
    let baseBlur = 6;

    if (spec.base === "pulse_heart") {
      const cyc = time % (spec.beatPeriod || 1.35);
      beat = playing
        ? (cyc < 0.14 ? Math.sin((cyc / 0.14) * Math.PI) : 0) +
          (cyc > 0.22 && cyc < 0.36 ? Math.sin(((cyc - 0.22) / 0.14) * Math.PI) * 0.72 : 0)
        : 0.1;
      baseAlpha = 0.26 + beat * 0.58;
      baseWidth = 1.5 + beat * 1.4;
      baseBlur = 5 + beat * 15;
    } else if (spec.base === "bass_kick") {
      const cyc = time % (spec.beatPeriod || 0.55);
      beat = playing && cyc < 0.11 ? Math.pow(1 - cyc / 0.11, 2) : 0;
      baseAlpha = 0.22 + beat * 0.68;
      baseWidth = 1.3 + beat * 1.8;
      baseBlur = 4 + beat * 17;
    } else if (spec.base === "ember_flicker") {
      const fl = playing ? 0.82 + Math.sin(time * 9) * 0.18 : 0.35;
      baseAlpha = 0.52 * fl;
      baseWidth = 1.9;
      baseBlur = 13 * fl;
    } else if (spec.base === "slow_breath") {
      const b = 0.5 + Math.sin(time * 1.5) * 0.5;
      baseAlpha = 0.22 + b * 0.35;
      baseWidth = 1.4 + b * 0.9;
      baseBlur = 6 + b * 11;
    } else if (spec.base === "heavy_glow") {
      const g = 0.65 + Math.sin(time * 2.2) * 0.35;
      baseAlpha = 0.48 * g;
      baseWidth = 2.2;
      baseBlur = 14 * g;
    } else if (spec.base === "shimmer_cold" || spec.base === "shatter_pulse") {
      const s = 0.7 + Math.sin(time * 3.1) * 0.3;
      baseAlpha = 0.38 * s;
      baseWidth = 1.6;
      baseBlur = 10;
    } else if (spec.base === "solar_flare") {
      const f = 0.78 + Math.sin(time * 3.8) * 0.22;
      baseAlpha = 0.5 * f;
      baseWidth = 2.0;
      baseBlur = 15 * f;
    }

    roundedRectPath(ctx, bx, by, bw, bh, br);
    if (spec.dash) {
      ctx.setLineDash(spec.dash);
      ctx.lineDashOffset = playing ? -time * (spec.speed || 0.3) * 110 : 0;
    }
    ctx.strokeStyle = cols.accent;
    ctx.globalAlpha = playing ? baseAlpha : baseAlpha * 0.5;
    ctx.lineWidth = baseWidth;
    ctx.shadowColor = cols.c1;
    ctx.shadowBlur = playing ? baseBlur : 3;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // 2. Special Features (active while playing)
    if (playing) {
      // Master of Puppets descending silver marionette strings
      if (spec.strings) {
        ctx.save();
        ctx.strokeStyle = "rgba(254, 202, 202, 0.38)";
        ctx.lineWidth = 1;
        for (let i = 1; i <= 5; i++) {
          const sx = bx + (bw / 6) * i + Math.sin(time * 2 + i) * 3;
          ctx.beginPath();
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx, by + 16);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Camera Strobe Flash (Black Beatles / Neon Strobe)
      if (spec.flash && beat > 0.55 && Math.random() < 0.45) {
        const pt = pointOnRoundedRect(Math.random(), bx, by, bw, bh, br);
        const rad = 16 + Math.random() * 14;
        const fg = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, rad);
        fg.addColorStop(0, "#ffffff");
        fg.addColorStop(0.4, cols.ember);
        fg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // High-Voltage Lightning Bolts
      if (spec.bolts) {
        for (let b = 0; b < spec.bolts; b++) {
          const headU = ((time * (spec.speed || 0.38)) + b / spec.bolts) % 1;
          drawComet(ctx, headU, 20, 0.0045, bx, by, bw, bh, br, b === 0 ? cols.ember : cols.accent, 1.8, 12, () => ({
            dx: (Math.random() - 0.5) * 4.5,
            dy: (Math.random() - 0.5) * 4.5,
          }));
        }
      }

      // Perimeter Comets (smooth, ekg, wave, aurora, spiral, spotlight, chrome, radar, long, prism)
      if (spec.comets) {
        const sp = spec.speed || 0.16;
        for (let c = 0; c < spec.comets; c++) {
          const dir = spec.cometStyle === "spiral" && c % 2 === 1 ? -1 : 1;
          let headU = ((time * sp * dir) + c / spec.comets + 10) % 1;
          if (spec.cometStyle === "spotlight") headU = (Math.sin(time * 1.1 + c * 2) * 0.22 + 0.25 + 1) % 1;
          const steps = spec.cometStyle === "long" || spec.cometStyle === "aurora" ? 44 : 26;
          const col = spec.cometStyle === "prism"
            ? `hsl(${(time * 50 + c * 110) % 360}, 95%, 70%)`
            : (c % 2 === 0 ? cols.ember : cols.accent);

          drawComet(ctx, headU, steps, 0.004 * dir, bx, by, bw, bh, br, col, spec.cometStyle === "aurora" ? 2.5 : 2.0, 12, (k, pt) => {
            if (spec.cometStyle === "ekg") {
              return { dx: 0, dy: k === 5 ? -4.8 : k === 7 ? 3.8 : k === 9 ? -2.2 : 0 };
            }
            if (spec.cometStyle === "wave") {
              const w = Math.sin(k * 0.55 - time * 7) * 2.4;
              return { dx: pt.nx * w, dy: pt.ny * w };
            }
            return { dx: 0, dy: 0 };
          });
        }
      }

      // Equalizer Bars
      if (spec.eqBars) {
        ctx.strokeStyle = cols.accent;
        ctx.shadowColor = cols.accent;
        ctx.shadowBlur = 7;
        ctx.lineWidth = 2;
        for (let i = 0; i < spec.eqBars; i++) {
          const pt = pointOnRoundedRect(i / spec.eqBars, bx, by, bw, bh, br);
          const amp = 2 + Math.abs(Math.sin(time * 7.5 + i * 1.3)) * 5.2;
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(pt.x + pt.nx * amp, pt.y + pt.ny * amp);
          ctx.stroke();
        }
      }

      // Orbiting Planets / Orbs
      if (spec.orbs) {
        for (let i = 0; i < spec.orbs; i++) {
          const u = ((time * ((spec.speed || 0.16) + i * 0.025)) + i / spec.orbs) % 1;
          const pt = pointOnRoundedRect(u, bx, by, bw, bh, br);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.7, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? cols.ember : cols.accent;
          ctx.shadowColor = cols.accent;
          ctx.shadowBlur = 10;
          ctx.fill();
        }
      }

      // Gothic Spikes / Shards
      if (spec.spikes) {
        ctx.strokeStyle = cols.ember;
        ctx.lineWidth = 1.3;
        ctx.shadowColor = cols.accent;
        ctx.shadowBlur = 7;
        for (let i = 0; i < spec.spikes; i++) {
          const pt = pointOnRoundedRect((i / spec.spikes + time * (spec.speed || 0.03)) % 1, bx, by, bw, bh, br);
          const len = 3 + Math.sin(time * 4 + i) * 2.2;
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(pt.x + pt.nx * len, pt.y + pt.ny * len);
          ctx.stroke();
        }
      }

      // Pixel Snake
      if (spec.pixelSnake) {
        const headU = (time * (spec.speed || 0.28)) % 1;
        for (let k = 0; k < 14; k++) {
          const pt = pointOnRoundedRect(headU - k * 0.008, bx, by, bw, bh, br);
          ctx.fillStyle = k === 0 ? "#ffffff" : cols.accent;
          ctx.globalAlpha = 1 - k / 15;
          ctx.fillRect(pt.x - 2, pt.y - 2, 4, 4);
        }
        ctx.globalAlpha = 1;
      }

      // Glitch (RGB or Mono)
      if (spec.glitch === "rgb" && Math.random() < 0.3) {
        const jx = (Math.random() - 0.5) * 4;
        const jy = (Math.random() - 0.5) * 2.5;
        roundedRectPath(ctx, bx + jx, by + jy, bw, bh, br);
        ctx.strokeStyle = "#ff2a6d"; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.2; ctx.stroke();
        roundedRectPath(ctx, bx - jx, by - jy, bw, bh, br);
        ctx.strokeStyle = "#05d9e8"; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.globalAlpha = 1;
      } else if (spec.glitch === "mono" && beat > 0.35 && Math.random() < 0.65) {
        const pt = pointOnRoundedRect(Math.random(), bx, by, bw, bh, br);
        const len = 8 + Math.random() * 16;
        ctx.beginPath();
        ctx.moveTo(pt.x - len / 2, pt.y + (Math.random() - 0.5) * 3.5);
        ctx.lineTo(pt.x + len / 2, pt.y + (Math.random() - 0.5) * 3.5);
        ctx.strokeStyle = "rgba(255,255,255,0.88)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Corner Metal Sparks
      if (spec.cornerSparks && (time % 0.75) < 0.08 && Math.random() < 0.8) {
        const corners = [0.02, 0.27, 0.52, 0.77];
        const pt = pointOnRoundedRect(corners[Math.floor(Math.random() * 4)], bx, by, bw, bh, br);
        for (let s = 0; s < 3; s++) {
          spawnBorder({ x: pt.x, y: pt.y, vx: (Math.random() - 0.5) * 38, vy: (Math.random() - 0.5) * 38, life: 1, decay: 2.2, size: 1.5, color: cols.ember, shape: "streak" });
        }
      }

      // 3. Particle Emitter
      if (spec.pRate && Math.random() < spec.pRate) {
        const pt = pointOnRoundedRect(Math.random(), bx, by, bw, bh, br);
        let vx = (Math.random() - 0.5) * 12;
        let vy = (Math.random() - 0.5) * 12;
        let decay = 1.2;

        if (spec.pDir === "rise") { vy = -(10 + Math.random() * 16); decay = 1.35; }
        else if (spec.pDir === "rise_fast") { vy = -(16 + Math.random() * 24); decay = 1.6; }
        else if (spec.pDir === "fall") { vx = (Math.random() - 0.5) * 8; vy = 8 + Math.random() * 12; decay = 0.9; }
        else if (spec.pDir === "fall_diag") { vx = 10 + Math.random() * 12; vy = 10 + Math.random() * 14; decay = 1.0; }
        else if (spec.pDir === "fall_spark") { vx = (Math.random() - 0.5) * 20; vy = 16 + Math.random() * 18; decay = 1.8; }
        else if (spec.pDir === "rain") { vx = -4; vy = 28 + Math.random() * 20; decay = 1.7; }
        else if (spec.pDir === "drip") { vx = 0; vy = 10 + Math.random() * 12; decay = 1.0; }
        else if (spec.pDir === "wind_right") { vx = 20 + Math.random() * 18; vy = -(3 + Math.random() * 9); decay = 1.25; }
        else if (spec.pDir === "wind_left") { vx = -(20 + Math.random() * 18); vy = (Math.random() - 0.5) * 8; decay = 1.25; }
        else if (spec.pDir === "outward") { vx = pt.nx * (14 + Math.random() * 12); vy = pt.ny * (14 + Math.random() * 12); decay = 1.5; }
        else if (spec.pDir === "inward") { vx = -pt.nx * 12; vy = -pt.ny * 12; decay = 1.5; }
        else if (spec.pDir === "burst") { vx = (Math.random() - 0.5) * 24; vy = (Math.random() - 0.5) * 24; decay = 1.8; }
        else if (spec.pDir === "still") { vx = 0; vy = 0; decay = 1.0; }
        else if (spec.pDir === "firefly") { vx = (Math.random() - 0.5) * 14; vy = (Math.random() - 0.5) * 14; decay = 0.65; }

        spawnBorder({
          x: pt.x, y: pt.y, vx, vy, life: 1, decay,
          size: spec.pShape === "smoke" ? 4.4 : spec.pShape === "ring" ? 7.5 : 1.4 + Math.random() * 1.1,
          color: spec.pShape === "smoke" ? "rgba(255,255,255,0.22)" : (Math.random() < 0.5 ? cols.ember : cols.accent),
          shape: spec.pShape || "dot",
        });
      }
    }

    // 4. Render Border Particles
    ctx.shadowBlur = 6;
    for (let i = borderParticles.length - 1; i >= 0; i--) {
      const s = borderParticles[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= s.decay * dt;
      if (s.life <= 0) { borderParticles.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, s.life * 0.9);
      ctx.fillStyle = s.color;
      ctx.strokeStyle = s.color;
      ctx.shadowColor = s.color;

      if (s.shape === "ring") {
        ctx.beginPath(); ctx.arc(s.x, s.y, s.size * (1.2 - s.life * 0.7), 0, Math.PI * 2); ctx.lineWidth = 1.2; ctx.stroke();
      } else if (s.shape === "streak") {
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 0.06, s.y - s.vy * 0.06); ctx.lineWidth = 1.3; ctx.stroke();
      } else if (s.shape === "square") {
        const d = s.size * s.life * 1.4; ctx.fillRect(s.x - d / 2, s.y - d / 2, d, d);
      } else if (s.shape === "diamond") {
        const d = s.size * s.life * 1.5;
        ctx.beginPath(); ctx.moveTo(s.x, s.y - d); ctx.lineTo(s.x + d, s.y); ctx.lineTo(s.x, s.y + d); ctx.lineTo(s.x - d, s.y); ctx.closePath(); ctx.fill();
      } else if (s.shape === "petal") {
        const d = s.size * s.life;
        ctx.beginPath(); ctx.ellipse(s.x, s.y, d * 1.6, d * 0.8, s.life * 3, 0, Math.PI * 2); ctx.fill();
      } else if (s.shape === "star") {
        const d = s.size * s.life * 1.7;
        ctx.beginPath(); ctx.moveTo(s.x - d, s.y); ctx.lineTo(s.x + d, s.y); ctx.moveTo(s.x, s.y - d); ctx.lineTo(s.x, s.y + d); ctx.lineWidth = 1.2; ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // =========================================================================
  // REALISTIC ANATOMICAL GALLOPING HORSE (FOR D'ANGELO - UNSHAKEN)
  // =========================================================================
  function drawGallopingHorse(ctx, hx, hy, phase, isMoving, color, scale) {
    ctx.save();
    const bob = isMoving ? Math.sin(phase) * 1.6 : 0;
    const pitch = isMoving ? Math.cos(phase) * 0.08 : 0;
    ctx.translate(hx, hy - 12.5 * scale + bob);
    ctx.scale(scale, scale);
    ctx.rotate(pitch);

    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = color;
    ctx.shadowBlur = isMoving ? 9 : 3;

    // Flowing tail
    const tw1 = isMoving ? Math.sin(phase * 1.4) * 2.8 : 0;
    const tw2 = isMoving ? Math.cos(phase * 1.4) * 2.0 : 0;
    ctx.beginPath();
    ctx.moveTo(-11.5, -2.2);
    ctx.bezierCurveTo(-16.5, -3.5 + tw1, -20.5, 0.5 + tw2, -22, 4.2 + tw1 * 0.6);
    ctx.bezierCurveTo(-18.5, 2.8 + tw2, -15.5, 0.4 + tw1 * 0.5, -11.2, -0.4);
    ctx.closePath();
    ctx.fill();

    // Sculpted anatomical torso, arched neck, ears & head
    ctx.beginPath();
    ctx.moveTo(-11.8, -1.8);
    ctx.bezierCurveTo(-9.5, -5.2, -4.5, -4.6, -0.5, -3.8);
    ctx.bezierCurveTo(2.8, -3.2, 5.2, -4.8, 7.2, -5.6);
    ctx.bezierCurveTo(9.8, -8.5, 11.8, -11.4, 13.8, -12.6);
    ctx.lineTo(14.7, -15.2);
    ctx.lineTo(15.6, -12.8);
    ctx.lineTo(16.6, -14.6);
    ctx.lineTo(16.7, -12.0);
    ctx.bezierCurveTo(18.6, -10.8, 20.6, -8.4, 21.3, -6.7);
    ctx.bezierCurveTo(21.6, -5.8, 20.5, -5.0, 19.3, -5.3);
    ctx.bezierCurveTo(18.0, -5.7, 16.9, -6.8, 15.8, -6.5);
    ctx.bezierCurveTo(13.8, -4.4, 12.4, -1.2, 11.2, 1.8);
    ctx.bezierCurveTo(9.6, 3.8, 6.8, 4.4, 3.8, 3.6);
    ctx.bezierCurveTo(-0.5, 2.8, -4.2, 2.3, -7.8, 3.2);
    ctx.bezierCurveTo(-10.8, 3.4, -12.8, 1.2, -11.8, -1.8);
    ctx.closePath();
    ctx.fill();

    // Flowing mane
    const mw = isMoving ? Math.sin(phase * 1.8) * 1.2 : 0;
    ctx.beginPath();
    ctx.moveTo(7.4, -5.6);
    ctx.quadraticCurveTo(9.5 - mw, -9.8, 13.4, -12.6);
    ctx.lineWidth = 1.6;
    ctx.stroke();

    function drawAnatLeg(ox, oy, a1, a2, upperLen, lowerLen, thick, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      const kx = ox + Math.sin(a1) * upperLen;
      const ky = oy + Math.cos(a1) * upperLen;
      const hx2 = kx + Math.sin(a1 + a2) * lowerLen;
      const hy2 = ky + Math.cos(a1 + a2) * lowerLen;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(kx, ky); ctx.lineWidth = thick; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(hx2, hy2); ctx.lineWidth = thick * 0.62; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(hx2, hy2); ctx.lineTo(hx2 + 1.5, hy2 + 0.6); ctx.lineWidth = thick * 0.72; ctx.stroke();
      ctx.restore();
    }

    const fLead1 = isMoving ? Math.sin(phase) * 0.95 + 0.15 : 0.06;
    const fLead2 = isMoving ? (Math.sin(phase) > 0 ? -0.35 : -1.15 * Math.abs(Math.sin(phase))) : -0.04;
    const fTrail1 = isMoving ? Math.sin(phase - 0.75) * 0.9 + 0.1 : -0.05;
    const fTrail2 = isMoving ? (Math.sin(phase - 0.75) > 0 ? -0.3 : -1.05 * Math.abs(Math.sin(phase - 0.75))) : -0.02;
    const bLead1 = isMoving ? Math.sin(phase + Math.PI) * 0.92 - 0.1 : -0.1;
    const bLead2 = isMoving ? 0.55 + Math.cos(phase + Math.PI) * 0.35 : 0.14;
    const bTrail1 = isMoving ? Math.sin(phase + Math.PI - 0.65) * 0.88 - 0.1 : 0.08;
    const bTrail2 = isMoving ? 0.5 + Math.cos(phase + Math.PI - 0.65) * 0.35 : 0.08;

    drawAnatLeg(6.4, 2.2, fTrail1, fTrail2, 5.6, 5.4, 2.1, 0.72);
    drawAnatLeg(-7.6, 1.8, bTrail1, bTrail2, 5.8, 5.6, 2.4, 0.72);
    drawAnatLeg(8.0, 2.0, fLead1, fLead2, 5.8, 5.5, 2.3, 1.0);
    drawAnatLeg(-9.0, 1.6, bLead1, bLead2, 6.0, 5.8, 2.6, 1.0);
    ctx.restore();
  }

  // =========================================================================
  // PROGRESS BAR RENDERER (Standard Ember + Unshaken RDR2 + Metallica Specials)
  // =========================================================================
  function drawProgressBar(canvas, tipEl, ratio, dt, time, shimmerPos, hovering, state) {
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
    const w = rect.width, h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const mode = state.barMode || "ember";
    const playing = state.isPlaying;
    const { c1, accent, ember } = state.palette;

    // 1. D'ANGELO - UNSHAKEN (RDR2 Honor Bar + Realistic Galloping Horse)
    if (mode === "unshaken") {
      if (tipEl) tipEl.style.display = "none";
      const barY = h - 7;
      const bgGrad = ctx.createLinearGradient(0, 0, w, 0);
      bgGrad.addColorStop(0, "rgba(220,38,38,0.3)");
      bgGrad.addColorStop(0.5, "rgba(255,255,255,0.16)");
      bgGrad.addColorStop(1, "rgba(248,250,252,0.3)");
      ctx.beginPath(); ctx.moveTo(4, barY); ctx.lineTo(w - 4, barY);
      ctx.strokeStyle = bgGrad; ctx.lineWidth = 3.8; ctx.lineCap = "round"; ctx.stroke();

      // Center RDR2 Honor tick
      ctx.beginPath(); ctx.moveTo(w / 2, barY - 3.5); ctx.lineTo(w / 2, barY + 3.5);
      ctx.strokeStyle = "rgba(255,255,255,0.32)"; ctx.lineWidth = 1.2; ctx.stroke();

      const endX = Math.max(14, Math.min(w - 14, ratio * w));
      const fillGrad = ctx.createLinearGradient(0, 0, w, 0);
      fillGrad.addColorStop(0, "#dc2626");
      fillGrad.addColorStop(0.5, "#f59e0b");
      fillGrad.addColorStop(1, "#f8fafc");
      ctx.beginPath(); ctx.moveTo(4, barY); ctx.lineTo(endX, barY);
      ctx.strokeStyle = fillGrad; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.shadowColor = ratio > 0.6 ? "#fef08a" : "#ef4444";
      ctx.shadowBlur = playing ? 10 : 3;
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (playing && Math.random() < 0.45) {
        spawnBar({ x: endX - 6, y: barY - 1, vx: -(14 + Math.random() * 18), vy: -(4 + Math.random() * 9), life: 1, decay: 1.8, r: 1.2, c: ratio > 0.6 ? "#fef3c7" : "#fb923c" });
      }
      for (let i = barParticles.length - 1; i >= 0; i--) {
        const d = barParticles[i];
        d.x += d.vx * dt; d.y += d.vy * dt; d.life -= d.decay * dt;
        if (d.life <= 0) { barParticles.splice(i, 1); continue; }
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r * d.life, 0, Math.PI * 2);
        ctx.fillStyle = d.c; ctx.globalAlpha = d.life * 0.8; ctx.fill();
      }
      ctx.globalAlpha = 1;

      const horseCol = ratio < 0.35 ? "#fca5a5" : ratio > 0.65 ? "#ffffff" : "#fde68a";
      const scale = state.isMini ? 0.72 : 0.96;
      drawGallopingHorse(ctx, endX, barY, time * 11, playing, horseCol, scale);
      ctx.restore();
      return;
    }

    // Standard tip visible for non-horse modes
    if (tipEl) tipEl.style.display = "block";
    const mid = h / 2;
    const barH = hovering ? 5.2 : 3.8;
    const endX = Math.max(4, Math.min(w - 2, ratio * w));

    // Background track
    ctx.beginPath(); ctx.moveTo(2, mid); ctx.lineTo(w - 2, mid);
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = barH; ctx.lineCap = "round"; ctx.stroke();

    // 2. METALLICA - RIDE THE LIGHTNING (Crackling High-Voltage Lightning Bar!)
    if (mode === "metallica_lightning") {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(2, mid);
      const segs = Math.max(6, Math.floor(endX / 10));
      for (let i = 1; i <= segs; i++) {
        const px = 2 + ((endX - 2) * i) / segs;
        const jit = playing && i < segs ? (Math.random() - 0.5) * 6.5 : 0;
        ctx.lineTo(px, mid + jit);
      }
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.6;
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = playing ? 14 : 4;
      ctx.stroke();

      // White-hot inner bolt
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      if (playing && Math.random() < 0.45) {
        spawnBar({ x: endX, y: mid, vx: (Math.random() - 0.5) * 28, vy: (Math.random() - 0.5) * 24, life: 1, decay: 2.5, r: 1.2, c: "#e0f2fe" });
      }
    }
    // 3. METALLICA - PUPPETS / STEEL (Vibrating Metallic Guitar String + Steel Sparks!)
    else if (mode === "metallica_puppets" || mode === "metallica_steel") {
      const isPuppets = mode === "metallica_puppets";
      const mainCol = isPuppets ? "#ef4444" : "#e2e8f0";
      const hotCol = isPuppets ? "#fecaca" : "#ffffff";

      ctx.save();
      ctx.beginPath();
      for (let x = 2; x <= endX; x += 3) {
        const vib = playing ? Math.sin(x * 0.25 - time * 26) * Math.sin((x / Math.max(1, endX)) * Math.PI) * 2.2 : 0;
        if (x === 2) ctx.moveTo(x, mid + vib);
        else ctx.lineTo(x, mid + vib);
      }
      ctx.strokeStyle = mainCol;
      ctx.lineWidth = barH * 0.85;
      ctx.shadowColor = mainCol;
      ctx.shadowBlur = playing ? 12 : 3;
      ctx.stroke();
      ctx.restore();

      if (playing && Math.random() < 0.35) {
        spawnBar({ x: endX, y: mid, vx: -(8 + Math.random() * 18), vy: (Math.random() - 0.5) * 22, life: 1, decay: 2.0, r: 1.3, c: hotCol });
      }
    }
    // 4. STANDARD EMBER GLOW BAR (Default)
    else {
      const flicker = playing ? 0.86 + Math.sin(time * 8) * 0.14 : 0.4;
      const grad = ctx.createLinearGradient(0, 0, endX, 0);
      grad.addColorStop(0, c1);
      grad.addColorStop(0.74, accent);
      grad.addColorStop(1, ember);

      ctx.save();
      ctx.beginPath(); ctx.moveTo(2, mid); ctx.lineTo(endX, mid);
      ctx.strokeStyle = grad; ctx.lineWidth = barH; ctx.lineCap = "round";
      ctx.shadowColor = accent; ctx.shadowBlur = playing ? 13 * flicker : 3;
      ctx.stroke();

      if (playing && endX > 28) {
        const sx = (shimmerPos % (endX + 70)) - 35;
        const sGrad = ctx.createLinearGradient(sx - 30, 0, sx + 30, 0);
        sGrad.addColorStop(0, "rgba(255,255,255,0)");
        sGrad.addColorStop(0.5, "rgba(255,255,255,0.52)");
        sGrad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.beginPath(); ctx.moveTo(Math.max(2, sx - 30), mid); ctx.lineTo(Math.min(endX, sx + 30), mid);
        ctx.strokeStyle = sGrad; ctx.lineWidth = barH; ctx.stroke();
      }
      ctx.restore();

      if (playing && Math.random() < 0.26) {
        spawnBar({ x: endX + (Math.random() - 0.5) * 4, y: mid + (Math.random() - 0.5) * 2, vx: (Math.random() - 0.65) * 10, vy: -(9 + Math.random() * 14), life: 1, decay: 1.5, r: 1.1, c: Math.random() < 0.5 ? ember : accent });
      }
    }

    // Draw bar sparks
    for (let i = barParticles.length - 1; i >= 0; i--) {
      const s = barParticles[i];
      s.x += s.vx * dt; s.y += s.vy * dt; s.life -= s.decay * dt;
      if (s.life <= 0) { barParticles.splice(i, 1); continue; }
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
      ctx.fillStyle = s.c; ctx.globalAlpha = s.life * 0.88; ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    if (tipEl) tipEl.style.left = `${(endX / w) * 100}%`;
  }

  function clearParticles() {
    borderParticles.length = 0;
    barParticles.length = 0;
  }

  window.BorderFX = {
    EFFECT_COUNT: ALL_EFFECT_NAMES.length,
    pickSongTheme,
    drawBorderFx,
    drawProgressBar,
    clearParticles,
  };
})();
