(() => {
  "use strict";

  const PAPER_SPECS = {
    letter: {
      id: "letter",
      label: "US Letter",
      meta: "US Letter · 300 DPI PDF",
      mmW: 215.9,
      mmH: 279.4,
      ptW: 612,
      ptH: 792,
      previewW: 850,
      previewH: 1100,
      exportW: 2550,
      exportH: 3300
    },
    a4: {
      id: "a4",
      label: "A4",
      meta: "A4 · 300 DPI PDF",
      mmW: 210.0,
      mmH: 297.0,
      ptW: 595.28,
      ptH: 841.89,
      previewW: 840,
      previewH: 1188,
      exportW: 2480,
      exportH: 3508
    }
  };

  const TOOL_META = {
    bus: {
      eyebrow: "$0 · Instant 300 DPI PDF · Zero Sign-Up",
      title: "Make a Free Personalized Minibus Activity Page in 30 Seconds",
      lead:
        'Type your child\'s name and favorite stop to create a custom <strong>One Sunny Stop</strong> activity sheet — coloring, circle-hunting, and finger-road play. Free homeschool printable with <strong>no sign-up, zero scissors, and zero glue</strong>.',
      downloadLabel: "Download Free Personalized Bus PDF ($0 · No Sign-Up)",
      previewBadge: "Live Printable Preview · Kids Bus",
      benefits: [
        "Black & white ink-friendly line art",
        "Zero scissors · Zero glue · Zero prep",
        "Free homeschool printable (US Letter / A4)"
      ],
      starterHtml:
        'Ready to fold a real 3D paper minibus? Grab <strong>MB Build (2 Foldable 3D Models)</strong> for just $2.99.',
      starterUrl: "https://whop.com/foldfleet/mb-build/",
      starterBtn: "Get MB Build — $2.99 →"
    },
    carrier: {
      eyebrow: "Free · No sign-up · 300 DPI PDF",
      title: "Mini Carrier Deck & 30 mm Scale Ruler (Free PDF)",
      lead: "Name your flight deck, print one sheet and fold the jet’s wingtips for parking.",
      downloadLabel: "Download Free Carrier Deck PDF",
      previewBadge: "Mini Carrier Deck · Fold-wing Jet",
      benefits: ["US Letter or A4 · One page", "30 mm vector ruler in the PDF", "Scissors required · No glue"],
      starterHtml: "Build a <strong>1:1000 ski-jump carrier</strong> next (3 liveries · Open Beta · A4 &amp; US Letter).",
      detailUrl: "https://weiming74.gumroad.com/l/ski-jump-carrier-v1-1",
      starterUrl: "https://weiming74.gumroad.com/l/ski-jump-carrier-v1-1?wanted=true",
      starterBtn: "Gumroad · $0.99 →",
      alternateUrl: "https://whop.com/foldfleet/ski-jump-carrier-open-beta/"
    },
    schoolbus: {
      eyebrow: "Free · No sign-up · 300 DPI PDF",
      title: "Make your own yellow school bus",
      lead: "Free one-page activity · Zero scissors. Add a name and a school or stop. Color the bus, draw friends in the windows and connect the dots to school.",
      downloadLabel: "Download Free School Bus PDF",
      previewBadge: "US Yellow School Bus · Color & Connect",
      benefits: ["One page · US Letter or A4", "Black & white friendly", "No scissors or glue"],
      starterHtml: "Fold a <strong>US Yellow School Bus 3D paper model</strong> with a folding STOP sign. Two pages · Digital Preview / Open Beta · A4 &amp; US Letter.",
      detailUrl: "https://weiming74.gumroad.com/l/us-yellow-school-bus-3d-paper-model",
      starterUrl: "https://weiming74.gumroad.com/l/us-yellow-school-bus-3d-paper-model?wanted=true",
      starterBtn: "Gumroad · $0.99 →",
      alternateUrl: "https://whop.com/foldfleet/us-yellow-school-bus-3d-paper-model/"
    },
    winter: {
      eyebrow: "Christmas Eve · Winter Break · New Year 2027",
      title: "Make a Winter Express Ticket & Gift Tag",
      lead: "Where will the first train of 2027 take you? Pick a destination and print a vintage ticket, a matching gift tag and a train to color on one sheet.",
      downloadLabel: "Download Free Winter Express PDF",
      previewBadge: "Winter Express · 2027",
      benefits: ["No sign-up · 300 DPI", "Color or black & white", "Ask an adult to help cut out the pieces"],
      starterHtml: "Want all 6 screen-free winter break kits in one pack? Grab <strong>Winter Break 6-in-1</strong> (Digital Preview · A4 &amp; US Letter) for $2.99.",
      detailUrl: "https://weiming74.gumroad.com/l/winter-break-6in1-pack",
      starterUrl: "https://weiming74.gumroad.com/l/winter-break-6in1-pack?wanted=true",
      starterBtn: "Gumroad · $2.99 →",
      alternateUrl: "https://whop.com/foldfleet/ultimate-screen-free-winter-break-printable-pack-6-in-1/",
      alternateLabel: "Whop · $2.99"
    },
    train: {
      eyebrow: "$0 · 1:160 Scale Check + Custom Sign · No Sign-Up",
      title: "Custom Train Station Sign & 1:160 Scale Check Ruler (Free PDF)",
      lead:
        'Type a city or station name (like <strong>Denver</strong>, <strong>Tokyo</strong>, or <strong>Qingchuan</strong>) to generate a 300 DPI printable sheet with an <strong>accurate 30 mm calibration ruler</strong>, and a <strong>fold-and-stand station sign</strong>. Or choose the one-page scene with a platform and track.',
      downloadLabel: "Download Free Station Sign & 1:160 Ruler PDF ($0 · No Sign-Up)",
      previewBadge: "Live Printable Preview · Train Sign & 1:160 Ruler",
      benefits: [
        "Exact 30 mm print calibration + 1:160 N-scale bar",
        "printable platform and track option",
        "Double-sided fold-and-stand custom station sign"
      ],
      starterHtml:
        'Finish free with this sheet &amp; First Stop ($0), or add the optional <strong>Draw a Twin Locomotive</strong> kit (Digital Preview · A4 &amp; US Letter · No cutting needed) for $2.99.',
      detailUrl: "https://weiming74.gumroad.com/l/draw-a-twin-locomotive-perspective-color",
      starterUrl: "https://weiming74.gumroad.com/l/draw-a-twin-locomotive-perspective-color?wanted=true",
      starterBtn: "Gumroad · $2.99 →",
      alternateUrl: "https://whop.com/foldfleet/draw-a-twin-locomotive-perspective-color/",
      alternateLabel: "Whop · $2.99"
    }
  };

  let activeTool = "bus";

  const els = {
    tabs: Array.from(document.querySelectorAll(".tool-tab")),
    ship: document.getElementById("ship"),
    rider: document.getElementById("rider"),
    school: document.getElementById("school"),
    passenger: document.getElementById("passenger"),
    destination: document.getElementById("destination"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroTitle: document.getElementById("hero-title"),
    heroLead: document.getElementById("hero-lead"),
    heroBenefits: document.getElementById("hero-benefits"),
    starterStripText: document.getElementById("starter-strip-text"),
    starterStripCta: document.getElementById("starter-strip-cta"),
    previewModeBadge: document.getElementById("preview-mode-badge"),
    childName: document.getElementById("child-name"),
    stopName: document.getElementById("stop-name"),
    stationName: document.getElementById("station-name"),
    stationSubtitle: document.getElementById("station-subtitle"),
    paperRadios: Array.from(document.querySelectorAll('input[name="paperSize"]')),
    busPresets: Array.from(document.querySelectorAll(".bus-preset")),
    trainPresets: Array.from(document.querySelectorAll(".train-preset")),
    switchToolLinks: Array.from(document.querySelectorAll("[data-switch-tool]")),
    canvas: document.getElementById("sheet-preview-canvas"),
    paperLabel: document.getElementById("preview-paper-label"),
    status: document.getElementById("generator-status"),
    downloadBtn: document.getElementById("download-pdf-btn"),
    printBtn: document.getElementById("print-sheet-btn"),
    copyLinkBtn: document.getElementById("copy-link-btn"),
    modal: document.getElementById("upgrade-modal"),
    modalTitle: document.getElementById("modal-title"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalOffers: document.getElementById("modal-offers-container"),
    modalCopyLinkBtn: document.getElementById("modal-copy-link-btn"),
    modalShareFeedback: document.getElementById("modal-share-feedback"),
    modalPhotoLink: document.getElementById("modal-photo-link"),
    modalAffiliateLink: document.getElementById("modal-affiliate-link"),
    modalSwitchToolBtn: document.getElementById("modal-switch-tool-btn"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    dismissModalBtn: document.getElementById("modal-dismiss-btn"),
    printMount: document.getElementById("print-sheet-mount")
  };

  function sanitizeText(raw, fallback, maxLen) {
    const cleaned = (raw || "").replace(/\s+/g, " ").trim();
    if (!cleaned) return fallback;
    return cleaned.slice(0, maxLen);
  }

  function sanitizeFilenamePart(str) {
    return (
      str
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "custom"
    );
  }

  const scene = document.getElementById("scene");
  const art = document.getElementById("railway");
  scene.addEventListener("change", updatePreview);

  function getConfig() {
    const selectedRadio = els.paperRadios.find((r) => r.checked);
    const paperKey = selectedRadio && PAPER_SPECS[selectedRadio.value] ? selectedRadio.value : "letter";
    const schoolBus = activeTool === "schoolbus";
    const nameInput = activeTool === "winter" ? els.passenger : schoolBus ? els.rider : els.childName;
    return {
      tool: activeTool,
      ship: sanitizeText(els.ship.value, "CV-16", 32),
      destination: sanitizeText(els.destination.value, "North Station", 32),
      childName: sanitizeText(nameInput.value, schoolBus ? "Noah" : "Liam", 24),
      stopName: schoolBus ? sanitizeText(els.school.value, "Maple School", 28) : sanitizeText(els.stopName.value, "Sunny Park", 28),
      scene: activeTool === "train" && scene.checked,
      stationName: sanitizeText(els.stationName.value, "Denver", 24),
      stationSubtitle: sanitizeText(els.stationSubtitle.value, "TRACK 1 · EXPRESS STOP", 30),
      paper: PAPER_SPECS[paperKey]
    };
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function fitText(ctx, text, maxWidth, startSize, minSize, weight) {
    let size = startSize;
    while (size > minSize) {
      ctx.font = `${weight} ${size}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
      if (ctx.measureText(text).width <= maxWidth) break;
      size -= 1.5;
    }
    return size;
  }

  /**
   * TOOL 1: Renders the black-and-white home-printer-friendly personalized
   * "One Sunny Stop" kids minibus activity sheet onto any canvas size.
   */
  function renderBusActivitySheet(canvas, config) {
    const W = canvas.width;
    const H = canvas.height;
    const ctx = canvas.getContext("2d");
    const u = W / 850;

    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    // Outer printable frame
    const pad = 34 * u;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 2.6 * u;
    drawRoundedRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 16 * u);
    ctx.stroke();

    ctx.strokeStyle = "#555555";
    ctx.lineWidth = 1.2 * u;
    ctx.setLineDash([6 * u, 5 * u]);
    drawRoundedRect(ctx, pad + 8 * u, pad + 8 * u, W - (pad + 8 * u) * 2, H - (pad + 8 * u) * 2, 12 * u);
    ctx.stroke();
    ctx.setLineDash([]);

    const headerX = pad + 24 * u;
    const headerY = pad + 26 * u;
    const headerW = W - (pad + 24 * u) * 2;

    ctx.fillStyle = "#111111";
    ctx.font = `700 ${12 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.textAlign = "left";
    ctx.fillText("FOLDFLEET · ONE SUNNY STOP (PERSONALIZED EDITION)", headerX, headerY + 12 * u);

    ctx.textAlign = "right";
    ctx.fillText("ZERO SCISSORS · ZERO GLUE · PRINT & PLAY", headerX + headerW, headerY + 12 * u);

    const possessive =
      config.childName.endsWith("s") || config.childName.endsWith("S")
        ? `${config.childName}'`
        : `${config.childName}'s`;
    const mainTitle = `${possessive.toUpperCase()} ONE SUNNY STOP`;
    ctx.textAlign = "left";
    ctx.fillStyle = "#111111";
    const titleSize = fitText(ctx, mainTitle, headerW - 190 * u, 34 * u, 20 * u, "800");
    ctx.font = `800 ${titleSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(mainTitle, headerX, headerY + 52 * u);

    // Driver Badge Box
    const badgeW = 178 * u;
    const badgeH = 44 * u;
    const badgeX = headerX + headerW - badgeW;
    const badgeY = headerY + 22 * u;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 2 * u;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 10 * u);
    ctx.stroke();
    ctx.font = `700 ${10 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("OFFICIAL BUS DRIVER", badgeX + badgeW / 2, badgeY + 15 * u);
    const driverSize = fitText(ctx, config.childName, badgeW - 16 * u, 17 * u, 11 * u, "800");
    ctx.font = `800 ${driverSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(config.childName, badgeX + badgeW / 2, badgeY + 35 * u);

    const div1Y = headerY + 78 * u;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 1.8 * u;
    ctx.beginPath();
    ctx.moveTo(headerX, div1Y);
    ctx.lineTo(headerX + headerW, div1Y);
    ctx.stroke();

    // ACTIVITY 1: COLOR YOUR PERSONALIZED MINIBUS
    const act1Y = div1Y + 18 * u;
    ctx.textAlign = "left";
    ctx.fillStyle = "#111111";
    ctx.font = `800 ${16 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText("1. COLOR YOUR MINIBUS", headerX, act1Y + 14 * u);
    ctx.font = `500 ${13 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(`Draw yourself in the driver's seat and color ${possessive} bus!`, headerX + 220 * u, act1Y + 14 * u);

    const sceneX = headerX;
    const sceneY = act1Y + 26 * u;
    const sceneW = headerW;
    const sceneH = 340 * u;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 2 * u;
    drawRoundedRect(ctx, sceneX, sceneY, sceneW, sceneH, 14 * u);
    ctx.stroke();

    // Smiling Sun
    const sunX = sceneX + sceneW - 76 * u;
    const sunY = sceneY + 62 * u;
    const sunR = 30 * u;
    ctx.lineWidth = 2.6 * u;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI * 2) / 10;
      ctx.beginPath();
      ctx.moveTo(sunX + Math.cos(ang) * (sunR + 6 * u), sunY + Math.sin(ang) * (sunR + 6 * u));
      ctx.lineTo(sunX + Math.cos(ang) * (sunR + 15 * u), sunY + Math.sin(ang) * (sunR + 15 * u));
      ctx.stroke();
    }
    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.arc(sunX - 9 * u, sunY - 5 * u, 2.5 * u, 0, Math.PI * 2);
    ctx.arc(sunX + 9 * u, sunY - 5 * u, 2.5 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sunX, sunY + 2 * u, 10 * u, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Clouds
    function drawCloud(cx, cy, s) {
      ctx.lineWidth = 2 * u;
      ctx.beginPath();
      ctx.moveTo(cx - 32 * s, cy + 12 * s);
      ctx.bezierCurveTo(cx - 46 * s, cy + 12 * s, cx - 44 * s, cy - 10 * s, cx - 24 * s, cy - 10 * s);
      ctx.bezierCurveTo(cx - 18 * s, cy - 28 * s, cx + 10 * s, cy - 28 * s, cx + 16 * s, cy - 10 * s);
      ctx.bezierCurveTo(cx + 36 * s, cy - 12 * s, cx + 42 * s, cy + 12 * s, cx + 26 * s, cy + 12 * s);
      ctx.closePath();
      ctx.stroke();
    }
    drawCloud(sceneX + 92 * u, sceneY + 56 * u, 0.9 * u);
    drawCloud(sceneX + 270 * u, sceneY + 46 * u, 0.72 * u);

    // Ground
    const groundY = sceneY + sceneH - 36 * u;
    ctx.lineWidth = 2 * u;
    ctx.beginPath();
    ctx.moveTo(sceneX + 18 * u, groundY);
    ctx.lineTo(sceneX + sceneW - 18 * u, groundY);
    ctx.stroke();

    // Bus Stop Sign
    const signPostX = sceneX + sceneW - 72 * u;
    ctx.lineWidth = 3 * u;
    ctx.beginPath();
    ctx.moveTo(signPostX, groundY);
    ctx.lineTo(signPostX, groundY - 120 * u);
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(signPostX, groundY - 142 * u, 24 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#111111";
    ctx.font = `800 ${11 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText("BUS", signPostX, groundY - 144 * u);
    ctx.fillText("STOP", signPostX, groundY - 132 * u);

    // Minibus Outline
    const busX = sceneX + 68 * u;
    const busY = groundY - 196 * u;
    const busW = 450 * u;
    const busH = 166 * u;

    const destW = 240 * u;
    const destH = 34 * u;
    const destX = busX + 96 * u;
    const destY = busY - 28 * u;
    ctx.fillStyle = "#FFFFFF";
    ctx.lineWidth = 2.6 * u;
    drawRoundedRect(ctx, destX, destY, destW, destH, 9 * u);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#111111";
    ctx.textAlign = "center";
    const destText = `NEXT STOP: ${config.stopName.toUpperCase()}`;
    const destFont = fitText(ctx, destText, destW - 18 * u, 13 * u, 8.5 * u, "800");
    ctx.font = `800 ${destFont}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(destText, destX + destW / 2, destY + 22 * u);

    ctx.fillStyle = "#FFFFFF";
    ctx.lineWidth = 3.6 * u;
    drawRoundedRect(ctx, busX, busY, busW, busH, 30 * u);
    ctx.fill();
    ctx.stroke();

    const winY = busY + 22 * u;
    const winH = 66 * u;
    const windows = [
      { x: busX + 24 * u, w: 86 * u },
      { x: busX + 124 * u, w: 86 * u },
      { x: busX + 224 * u, w: 86 * u },
      { x: busX + 324 * u, w: 102 * u }
    ];
    ctx.lineWidth = 2.6 * u;
    windows.forEach((win) => {
      drawRoundedRect(ctx, win.x, winY, win.w, winH, 12 * u);
      ctx.stroke();
    });

    // Steering wheel
    ctx.lineWidth = 2.2 * u;
    ctx.beginPath();
    ctx.moveTo(busX + 394 * u, winY + winH);
    ctx.lineTo(busX + 382 * u, winY + winH - 22 * u);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(busX + 380 * u, winY + winH - 24 * u, 13 * u, 6 * u, -0.35, 0, Math.PI * 2);
    ctx.stroke();

    const stripeY = busY + 102 * u;
    ctx.lineWidth = 2.2 * u;
    ctx.beginPath();
    ctx.moveTo(busX + 6 * u, stripeY);
    ctx.lineTo(busX + busW - 6 * u, stripeY);
    ctx.stroke();

    const plateW = 200 * u;
    const plateH = 34 * u;
    const plateX = busX + 122 * u;
    const plateY = busY + 112 * u;
    ctx.fillStyle = "#FFFFFF";
    ctx.lineWidth = 2 * u;
    drawRoundedRect(ctx, plateX, plateY, plateW, plateH, 8 * u);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#111111";
    ctx.textAlign = "center";
    const plateLabel = `${possessive.toUpperCase()} MINIBUS`;
    const plateFont = fitText(ctx, plateLabel, plateW - 18 * u, 15 * u, 10 * u, "800");
    ctx.font = `800 ${plateFont}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(plateLabel, plateX + plateW / 2, plateY + 23 * u);

    // Headlight & Taillight
    ctx.fillStyle = "#FFFFFF";
    ctx.lineWidth = 2.6 * u;
    ctx.beginPath();
    ctx.arc(busX + busW - 18 * u, busY + 126 * u, 11 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(busX + 18 * u, busY + 126 * u, 9 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bumpers
    ctx.lineWidth = 2.6 * u;
    drawRoundedRect(ctx, busX - 10 * u, busY + busH - 28 * u, 18 * u, 14 * u, 5 * u);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, busX + busW - 8 * u, busY + busH - 28 * u, 18 * u, 14 * u, 5 * u);
    ctx.fill();
    ctx.stroke();

    // Wheels
    const wheelY = groundY - 28 * u;
    [busX + 106 * u, busX + 344 * u].forEach((wx) => {
      ctx.fillStyle = "#FFFFFF";
      ctx.lineWidth = 4 * u;
      ctx.beginPath();
      ctx.arc(wx, wheelY, 34 * u, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 2.2 * u;
      ctx.beginPath();
      ctx.arc(wx, wheelY, 17 * u, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(wx, wheelY, 6 * u, 0, Math.PI * 2);
      ctx.stroke();
    });

    // ACTIVITY 2: FIND & COUNT THE CIRCLES
    const act2Y = sceneY + sceneH + 24 * u;
    ctx.fillStyle = "#111111";
    ctx.textAlign = "left";
    ctx.font = `800 ${16 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText("2. FIND & COUNT THE CIRCLES", headerX, act2Y + 14 * u);

    const box2Y = act2Y + 24 * u;
    const box2H = 82 * u;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 2 * u;
    drawRoundedRect(ctx, headerX, box2Y, headerW, box2H, 12 * u);
    ctx.stroke();

    ctx.font = `500 ${13.5 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(
      "Spot 6 circles above (2 wheels, sun, stop sign, headlight, taillight). Color a bubble for each one!",
      headerX + 16 * u,
      box2Y + 27 * u
    );

    const bubbleStartX = headerX + 54 * u;
    const bubbleStep = (headerW - 108 * u) / 5;
    for (let i = 0; i < 6; i++) {
      const bx = bubbleStartX + i * bubbleStep;
      const by = box2Y + 56 * u;
      ctx.lineWidth = 2.2 * u;
      ctx.beginPath();
      ctx.arc(bx, by, 16 * u, 0, Math.PI * 2);
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.font = `800 ${14 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
      ctx.fillText(String(i + 1), bx, by + 5 * u);
    }

    // ACTIVITY 3: FINGER-ROAD
    const act3Y = box2Y + box2H + 24 * u;
    ctx.textAlign = "left";
    ctx.fillStyle = "#111111";
    ctx.font = `800 ${16 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(`3. DRIVE YOUR FINGER TO ${config.stopName.toUpperCase()}!`, headerX, act3Y + 14 * u);

    const box3Y = act3Y + 24 * u;
    const footerH = 44 * u;
    const box3H = Math.max(175 * u, H - pad - footerH - box3Y - 16 * u);
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 2 * u;
    drawRoundedRect(ctx, headerX, box3Y, headerW, box3H, 12 * u);
    ctx.stroke();

    const roadYMid = box3Y + box3H * 0.54;
    const roadStartX = headerX + 94 * u;
    const roadEndX = headerX + headerW - 122 * u;
    const roadMidX = (roadStartX + roadEndX) / 2;

    function strokeRoadPath(width, color, dash) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(roadStartX, roadYMid + 14 * u);
      ctx.bezierCurveTo(
        roadStartX + (roadEndX - roadStartX) * 0.28,
        roadYMid - 66 * u,
        roadMidX + (roadEndX - roadStartX) * 0.12,
        roadYMid + 72 * u,
        roadEndX,
        roadYMid - 6 * u
      );
      ctx.stroke();
      ctx.restore();
    }

    strokeRoadPath(34 * u, "#111111", null);
    strokeRoadPath(28 * u, "#FFFFFF", null);
    strokeRoadPath(2.4 * u, "#111111", [10 * u, 10 * u]);

    // Start Home Icon
    const homeX = headerX + 52 * u;
    const homeY = roadYMid + 8 * u;
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 2.4 * u;
    ctx.beginPath();
    ctx.moveTo(homeX - 24 * u, homeY - 6 * u);
    ctx.lineTo(homeX, homeY - 28 * u);
    ctx.lineTo(homeX + 24 * u, homeY - 6 * u);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeRect(homeX - 18 * u, homeY - 6 * u, 36 * u, 28 * u);
    ctx.strokeRect(homeX - 6 * u, homeY + 6 * u, 12 * u, 16 * u);
    ctx.fillStyle = "#111111";
    ctx.textAlign = "center";
    ctx.font = `800 ${11 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText("START", homeX, homeY + 38 * u);

    // Finish Stop Flag Card
    const destBoxW = 104 * u;
    const destBoxH = 62 * u;
    const destBoxX = headerX + headerW - destBoxW - 14 * u;
    const destBoxY = roadYMid - 42 * u;
    ctx.fillStyle = "#FFFFFF";
    ctx.lineWidth = 2.6 * u;
    drawRoundedRect(ctx, destBoxX, destBoxY, destBoxW, destBoxH, 10 * u);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#111111";
    ctx.textAlign = "center";
    ctx.font = `800 ${10 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText("ARRIVE AT", destBoxX + destBoxW / 2, destBoxY + 20 * u);
    const stopFont = fitText(ctx, config.stopName, destBoxW - 12 * u, 14 * u, 9 * u, "800");
    ctx.font = `800 ${stopFont}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(config.stopName, destBoxX + destBoxW / 2, destBoxY + 42 * u);

    ctx.textAlign = "center";
    ctx.font = `600 ${13 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(
      `Take turns calling out: "Beep beep! Next stop: ${config.stopName}!"`,
      headerX + headerW / 2,
      box3Y + box3H - 16 * u
    );

    const footY = H - pad - 16 * u;
    ctx.fillStyle = "#333333";
    ctx.textAlign = "left";
    ctx.font = `600 ${10.5 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(`FoldFleet · Free Personalized Edition (${config.paper.label})`, headerX, footY);

    ctx.textAlign = "right";
    ctx.fillText("Want 2 foldable 3D paper minibuses? → whop.com/foldfleet/mb-build/", headerX + headerW, footY);

    ctx.restore();
  }

  /**
   * TOOL 2: Renders the mathematically accurate 1:160 Scale Check Ruler (30 mm
   * calibration + 1:160 scale bar),  and
   * double-sided Fold-and-Stand Custom Train Station Sign onto US Letter or A4.
   */
  function renderTrainStationSheet(canvas, config) {
    const W = canvas.width;
    const H = canvas.height;
    const ctx = canvas.getContext("2d");

    // True physical millimeter-to-pixel scale for exact 100% printing
    const mmX = W / config.paper.mmW;
    const mmY = H / config.paper.mmH;
    const mm = (mmX + mmY) / 2;
    const fontStack = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    // Outer technical frame (10 mm margin)
    const mX = 10 * mmX;
    const mY = 10 * mmY;
    const innerW = W - 2 * mX;
    const innerH = H - 2 * mY;

    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 0.65 * mm;
    drawRoundedRect(ctx, mX, mY, innerW, innerH, 3 * mm);
    ctx.stroke();

    // Header band
    const cX = mX + 6 * mmX;
    const cW = innerW - 12 * mmX;
    let curY = mY + 7 * mmY;

    ctx.fillStyle = "#111111";
    ctx.font = `700 ${3.0 * mm}px ${fontStack}`;
    ctx.textAlign = "left";
    ctx.fillText("FOLDFLEET · RAILWAY TOOLKIT (FREE PRINTABLE · NO SIGN-UP)", cX, curY + 2.5 * mmY);
    ctx.textAlign = "right";
    ctx.fillText(`PRINT AT 100% / ACTUAL SIZE · ${config.paper.label.toUpperCase()}`, cX + cW, curY + 2.5 * mmY);

    curY += 6.5 * mmY;
    const mainTitle = `${config.stationName.toUpperCase()} STATION SIGN & 1:160 RULER`;
    ctx.textAlign = "left";
    const tSize = fitText(ctx, mainTitle, cW, 7.2 * mm, 4.6 * mm, "800");
    ctx.font = `800 ${tSize}px ${fontStack}`;
    ctx.fillText(mainTitle, cX, curY + 5.5 * mmY, cW);

    curY += 7.5 * mmY;
    const subLine = "Includes: (1) 30 mm Print Check + 1:160 N-Scale Ruler  (2) Custom Fold-and-Stand Sign";
    const subFont = fitText(ctx, subLine, cW, 2.9 * mm, 2.1 * mm, "500");
    ctx.font = `500 ${subFont}px ${fontStack}`;
    ctx.fillStyle = "#333333";
    ctx.fillText(subLine, cX, curY + 2.0 * mmY);

    curY += 4.5 * mmY;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 0.5 * mm;
    ctx.beginPath();
    ctx.moveTo(cX, curY);
    ctx.lineTo(cX + cW, curY);
    ctx.stroke();

    // =========================================================================
    // SECTION 1: EXACT 30 mm CALIBRATION RULER + 1:160 SCALE REFERENCE BAR
    // =========================================================================
    curY += 4.2 * mmY;
    ctx.fillStyle = "#111111";
    ctx.textAlign = "left";
    ctx.font = `800 ${3.6 * mm}px ${fontStack}`;
    ctx.fillText("1. PRINT CALIBRATION (EXACT 30 mm CHECK) & 1:160 N-SCALE RULER", cX, curY + 2.2 * mmY);

    curY += 4.2 * mmY;
    const sec1H = 39 * mmY;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 0.45 * mm;
    drawRoundedRect(ctx, cX, curY, cW, sec1H, 2.5 * mm);
    ctx.stroke();

    // Left Box: Exact 30 mm Print Calibration Bar (30.00 mm wide!)
    const calX = cX + 5 * mmX;
    const calY = curY + 6.5 * mmY;
    const calW = 30 * mmX;
    const calH = 11.5 * mmY;

    ctx.fillStyle = "#111111";
    ctx.font = `800 ${2.9 * mm}px ${fontStack}`;
    ctx.textAlign = "left";
    ctx.fillText("30 mm PRINT CHECK", calX, calY - 1.6 * mmY);

    // Alternating 5 mm calibration blocks inside 30 mm box
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#111111" : "#FFFFFF";
      ctx.fillRect(calX + i * 5 * mmX, calY, 5 * mmX, 4.2 * mmY);
    }
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 0.4 * mm;
    ctx.strokeRect(calX, calY, calW, calH);

    // 1 mm ticks along bottom of 30 mm box
    for (let m = 0; m <= 30; m++) {
      const tx = calX + m * mmX;
      const tickH = m % 10 === 0 ? 5.2 * mmY : m % 5 === 0 ? 3.8 * mmY : 2.1 * mmY;
      ctx.lineWidth = m % 5 === 0 ? 0.4 * mm : 0.25 * mm;
      ctx.beginPath();
      ctx.moveTo(tx, calY + calH);
      ctx.lineTo(tx, calY + calH - tickH);
      ctx.stroke();
    }

    // Labels 0, 10, 20, 30 mm
    ctx.fillStyle = "#111111";
    ctx.font = `700 ${2.4 * mm}px ${fontStack}`;
    ctx.textAlign = "center";
    [0, 10, 20, 30].forEach((val) => {
      ctx.fillText(`${val}`, calX + val * mmX, calY + calH + 3.2 * mmY);
    });
    ctx.textAlign = "left";
    ctx.font = `600 ${2.3 * mm}px ${fontStack}`;
    ctx.fillStyle = "#333333";
    ctx.fillText("Verify with ruler: must equal", calX, calY + calH + 7.5 * mmY);
    ctx.fillText("30.0 mm (1.18 in) at 100%.", calX, calY + calH + 10.8 * mmY);

    // Right Box: Exact 1:160 (N Scale) Ruler — 0 to 125 mm (0 to 20.0 m prototype)
    const rulerX = calX + 41 * mmX;
    const rulerW = 125 * mmX;
    const rulerY = curY + 6.5 * mmY;
    const rulerH = 21 * mmY;

    ctx.fillStyle = "#111111";
    ctx.textAlign = "left";
    ctx.font = `800 ${2.8 * mm}px ${fontStack}`;
    ctx.fillText("1:160 SCALE RULER (TOP: REAL METERS AT 1:160 · BOTTOM: MILLIMETERS)", rulerX, rulerY - 1.6 * mmY);

    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 0.45 * mm;
    ctx.strokeRect(rulerX, rulerY, rulerW, rulerH);

    // Top edge: 1:160 scale meters (1 m = 6.25 mm; 0 to 20 m = 125 mm)
    for (let meter = 0; meter <= 20; meter++) {
      const tx = rulerX + meter * 6.25 * mmX;
      const isMajor = meter % 5 === 0;
      const tickH = isMajor ? 5.4 * mmY : 3.2 * mmY;
      ctx.lineWidth = isMajor ? 0.45 * mm : 0.25 * mm;
      ctx.beginPath();
      ctx.moveTo(tx, rulerY);
      ctx.lineTo(tx, rulerY + tickH);
      ctx.stroke();

      if (isMajor) {
        ctx.fillStyle = "#111111";
        ctx.textAlign = meter === 0 ? "left" : meter === 20 ? "right" : "center";
        const labelX = meter === 0 ? tx + 1.0 * mmX : meter === 20 ? tx - 1.0 * mmX : tx;
        ctx.font = `700 ${2.3 * mm}px ${fontStack}`;
        ctx.fillText(`${meter}m`, labelX, rulerY + 8.2 * mmY);
      }
    }

    // Center divider inside ruler
    ctx.strokeStyle = "#999999";
    ctx.lineWidth = 0.2 * mm;
    ctx.setLineDash([1.5 * mm, 1.5 * mm]);
    ctx.beginPath();
    ctx.moveTo(rulerX, rulerY + rulerH / 2);
    ctx.lineTo(rulerX + rulerW, rulerY + rulerH / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Bottom edge: Metric mm ticks (0 to 125 mm)
    ctx.strokeStyle = "#111111";
    for (let m = 0; m <= 125; m++) {
      const tx = rulerX + m * mmX;
      const is10 = m % 10 === 0;
      const is5 = m % 5 === 0;
      const tickH = is10 ? 5.2 * mmY : is5 ? 3.6 * mmY : 1.9 * mmY;
      ctx.lineWidth = is10 ? 0.42 * mm : is5 ? 0.3 * mm : 0.2 * mm;
      ctx.beginPath();
      ctx.moveTo(tx, rulerY + rulerH);
      ctx.lineTo(tx, rulerY + rulerH - tickH);
      ctx.stroke();

      if (is10 && m <= 120) {
        ctx.fillStyle = "#111111";
        ctx.textAlign = m === 0 ? "left" : "center";
        const labelX = m === 0 ? tx + 1.0 * mmX : tx;
        ctx.font = `700 ${2.2 * mm}px ${fontStack}`;
        ctx.fillText(`${m}`, labelX, rulerY + rulerH - 6.2 * mmY);
      }
    }

    ctx.fillStyle = "#333333";
    ctx.textAlign = "left";
    const tipLine = "Cut out along border for a pocket 1:160 workbench ruler (10 mm = 1.6 m prototype).";
    const tipFont = fitText(ctx, tipLine, cX + cW - rulerX - 4 * mmX, 2.4 * mm, 1.9 * mm, "600");
    ctx.font = `600 ${tipFont}px ${fontStack}`;
    ctx.fillText(tipLine, rulerX, rulerY + rulerH + 4.5 * mmY);

    curY += sec1H + 10 * mmY;
    ctx.fillStyle = "#111111";
    ctx.textAlign = "left";
    ctx.font = `800 ${3.6 * mm}px ${fontStack}`;
    ctx.fillText("2. CUSTOM FOLD-AND-STAND TRAIN STATION SIGN (DOUBLE-SIDED TABLETOP TENT)", cX, curY + 2.2 * mmY);

    curY += 4.2 * mmY;
    const legLine = "Legend: Solid outer line = CUT | Dashed line = MOUNTAIN FOLD | Fold bottom tabs inward & tape/glue to stand.";
    const legFont = fitText(ctx, legLine, cW, 2.5 * mm, 1.9 * mm, "500");
    ctx.font = `500 ${legFont}px ${fontStack}`;
    ctx.fillStyle = "#333333";
    ctx.fillText(legLine, cX, curY + 1.8 * mmY);

    // Sign Net geometry (centered horizontally)
    const signW = 136 * mmX;
    const faceH = 38 * mmY;
    const tabH = 13.5 * mmY;
    const signX = cX + (cW - signW) / 2;
    const topTabY = curY + 4.5 * mmY;
    const backFaceY = topTabY + tabH;
    const frontFaceY = backFaceY + faceH;
    const botTabY = frontFaceY + faceH;

    // Helper to draw one station sign face
    function drawSignFace(x, y, w, h, inverted) {
      ctx.save();
      if (inverted) {
        ctx.translate(x + w / 2, y + h / 2);
        ctx.rotate(Math.PI);
        ctx.translate(-(x + w / 2), -(y + h / 2));
      }

      // Classic railway sign outer frame
      const inset = 3.5 * mm;
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 1.1 * mm;
      drawRoundedRect(ctx, x + inset, y + inset, w - 2 * inset, h - 2 * inset, 2.5 * mm);
      ctx.stroke();

      // Top dark railway header stripe
      const bandH = 8.5 * mmY;
      ctx.fillStyle = "#111111";
      ctx.fillRect(x + inset + 1 * mm, y + inset + 1 * mm, w - 2 * (inset + 1 * mm), bandH);

      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.font = `700 ${3.0 * mm}px ${fontStack}`;
      ctx.fillText(config.stationSubtitle.toUpperCase(), x + w / 2, y + inset + 6.6 * mmY, w - 10 * mmX);

      // Large Bold Station Name
      ctx.fillStyle = "#111111";
      const stationUpper = config.stationName.toUpperCase();
      const sFont = fitText(ctx, stationUpper, w - 18 * mmX, 13.5 * mm, 6.5 * mm, "900");
      ctx.font = `900 ${sFont}px ${fontStack}`;
      ctx.fillText(stationUpper, x + w / 2, y + h * 0.67, w - 10 * mmX);

      // Bottom directional arrows & scale tag
      ctx.font = `700 ${2.6 * mm}px ${fontStack}`;
      ctx.fillStyle = "#333333";
      ctx.textAlign = "left";
      ctx.fillText("◀ PREV", x + inset + 4 * mmX, y + h - inset - 2.6 * mmY);
      ctx.textAlign = "center";
      ctx.fillText("FOLDFLEET RAILWAY · 1:160", x + w / 2, y + h - inset - 2.6 * mmY);
      ctx.textAlign = "right";
      ctx.fillText("NEXT ▶", x + w - inset - 4 * mmX, y + h - inset - 2.6 * mmY);

      ctx.restore();
    }

    // Draw Top Base Tab (trapezoid)
    const bevel = 6 * mmX;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 0.55 * mm;
    ctx.beginPath();
    ctx.moveTo(signX + bevel, topTabY);
    ctx.lineTo(signX + signW - bevel, topTabY);
    ctx.lineTo(signX + signW, backFaceY);
    ctx.lineTo(signX + signW, botTabY);
    ctx.lineTo(signX + signW - bevel, botTabY + tabH);
    ctx.lineTo(signX + bevel, botTabY + tabH);
    ctx.lineTo(signX, botTabY);
    ctx.lineTo(signX, backFaceY);
    ctx.closePath();
    ctx.stroke();

    // Fold lines (dashed)
    ctx.save();
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 0.45 * mm;
    ctx.setLineDash([2.5 * mm, 2 * mm]);
    [backFaceY, frontFaceY, botTabY].forEach((fy) => {
      ctx.beginPath();
      ctx.moveTo(signX, fy);
      ctx.lineTo(signX + signW, fy);
      ctx.stroke();
    });
    ctx.restore();

    // Tab instructions
    ctx.fillStyle = "#555555";
    ctx.textAlign = "center";
    ctx.font = `700 ${2.7 * mm}px ${fontStack}`;
    ctx.fillText("BASE TAB A — FOLD BACK & GLUE/TAPE TO BASE TAB B", signX + signW / 2, topTabY + tabH * 0.62);
    ctx.fillText("BASE TAB B — FOLD BACK & GLUE/TAPE UNDER BASE TAB A", signX + signW / 2, botTabY + tabH * 0.62);

    // Center crease label
    ctx.fillStyle = "#111111";
    ctx.font = `700 ${2.2 * mm}px ${fontStack}`;
    ctx.fillText("✂ CUT SOLID OUTER LINE  ·  FOLD DASHED CENTER CREASE (TOP RIDGE)", signX + signW / 2, frontFaceY - 0.8 * mmY);

    // Draw Back Face (inverted so it reads upright when folded into tent!)
    drawSignFace(signX, backFaceY, signW, faceH, true);
    // Draw Front Face (upright)
    drawSignFace(signX, frontFaceY, signW, faceH, false);

    // =========================================================================
    // FOOTER
    // =========================================================================
    const footY = H - mY - 3.5 * mmY;
    ctx.fillStyle = "#333333";
    ctx.textAlign = "left";
    ctx.font = `600 ${2.6 * mm}px ${fontStack}`;
    ctx.fillText(`FoldFleet · Custom Station Sign & 1:160 Ruler (${config.paper.label} · 100% Scale)`, cX, footY);

    ctx.textAlign = "right";
    ctx.fillText("First Stop v3 · Free on Gumroad or Whop", cX + cW, footY);

    ctx.restore();
  }

  function renderWinterSheet(canvas, { childName, destination }) {
    const c = canvas.getContext("2d");
    const ink = "#16363a", red = "#98382b", white = "#fff";
    c.save();
    c.fillStyle = white;
    c.fillRect(0, 0, canvas.width, canvas.height);
    // Keep the same proportions and center the artwork on either stock.
    const scale = Math.min(canvas.width / 850, canvas.height / 1100);
    c.translate((canvas.width - scale * 850) / 2, (canvas.height - scale * 1100) / 2);
    c.scale(scale, scale);
    c.lineJoin = c.lineCap = "round";
    c.lineWidth = 2;
    c.strokeStyle = ink;

    function label(text, x, y, size, width, color = ink, serif = false) {
      c.font = `bold ${size}px ${serif ? "Georgia, serif" : "Arial, sans-serif"}`;
      c.fillStyle = color;
      c.fillText(text, x, y, width);
    }
    function shape(path, fill = white) {
      c.fillStyle = fill;
      c.fill(path);
      c.stroke(path);
    }
    function box(x, y, w, h, fill) {
      const p = new Path2D();
      p.rect(x, y, w, h);
      shape(p, fill);
    }
    function disc(x, y, r, fill) {
      const p = new Path2D();
      p.arc(x, y, r, 0, Math.PI * 2);
      shape(p, fill);
    }
    function pine(x, y, s) {
      c.save();
      c.translate(x, y);
      c.scale(s, s);
      box(-6, -20, 12, 20);
      shape(new Path2D("M0 -100 L24 -65 H14 L32 -38 H19 L40 -12 H-40 L-19 -38 H-32 L-14 -65 H-24 Z"));
      c.restore();
    }
    function engine(x, y, s, tint) {
      c.save();
      c.translate(x, y);
      c.scale(s, s);
      c.lineWidth = 3;
      box(10, 44, 110, 112, tint);
      box(0, 30, 130, 16);
      box(29, 62, 30, 44);
      box(72, 62, 30, 44);
      shape(new Path2D("M249 94 L242 55 H286 L279 94 Z"));
      box(236, 44, 56, 12, tint);
      disc(171, 98, 23);
      box(120, 90, 180, 70);
      for (const dx of [137, 220, 279]) box(dx, 90, 10, 70, tint);
      disc(310, 111, 12);
      shape(new Path2D("M296 156 L338 197 H289 Z"));
      box(0, 149, 315, 16, tint);
      for (const dx of [57, 146, 218, 273]) {
        const r = dx < 200 ? 36 : 23;
        disc(dx, 205 - r, r);
        disc(dx, 205 - r, r - 8);
        disc(dx, 205 - r, 5);
      }
      box(57, 165, 89, 8);
      disc(262, 23, 9);
      disc(238, 5, 13);
      disc(202, -7, 17);
      c.restore();
    }

    label("FoldFleet  /  WINTER RAILWAY", 50, 61, 16, 295);
    label("Print at 100%  •  Ask an adult to cut around each piece.", 356, 61, 15, 444);
    box(50, 87, 750, 288);
    box(60, 97, 730, 268, "#fffbef");
    c.setLineDash([5, 6]);
    c.stroke(new Path2D("M620 98 V364"));
    c.setLineDash([]);
    label("F O L D F L E E T    /    P A S S E N G E R    S E R V I C E", 84, 131, 14, 500, red);
    label("Winter Express", 81, 196, 68, 516, ink, true);
    c.stroke(new Path2D("M85 211 H594 M85 216 H594 M85 287 H594"));
    label("PASSENGER", 85, 239, 13, 480, red);
    label(childName, 85, 276, 33, 503, ink, true);
    label("DESTINATION", 85, 309, 13, 480, red);
    label(destination, 85, 345, 32, 503, ink, true);
    c.textAlign = "center";
    label("ADMIT ONE", 705, 133, 18, 138, red);
    engine(637, 158, 0.4, "#b0d6cc");
    label("2027", 705, 297, 48, 138, red, true);
    label("No. 01–027", 705, 337, 18, 135);
    c.textAlign = "left";

    shape(new Path2D("M50 448 L89 409 H441 V595 H89 L50 556 Z"));
    disc(82, 502, 10);
    label("WINTER EXPRESS   /   GIFT", 116, 446, 17, 297, red);
    label("TO", 116, 478, 13, 50);
    label(childName, 116, 517, 32, 298, ink, true);
    label("FROM", 116, 565, 14, 58);
    c.stroke(new Path2D("M177 566 H414"));
    label("All aboard!", 478, 452, 34, 304, red, true);
    label("1   Sign the From line on the tag.", 478, 489, 17, 316);
    label("2   Tie it to a gift with ribbon.", 478, 524, 17, 316);
    label("3   Trade the ticket for a ride", 478, 559, 17, 316);
    label("     on a train of kitchen chairs.", 478, 584, 17, 316);

    c.strokeStyle = "#181818";
    box(50, 629, 750, 414);
    label("Color the Winter Express", 78, 683, 36, 512, "#181818", true);
    label("FoldFleet  /  2027", 627, 680, 16, 147);
    label("Draw a station for your train. Where will it stop?", 79, 717, 19, 685);
    for (const [x, y] of [[122, 774], [251, 786], [404, 765], [609, 798], [738, 752]]) {
      c.stroke(new Path2D(`M${x} ${y} m-10 0 h20 m-10 -10 v20 m-7 -17 l14 14 m0 -14 l-14 14`));
    }
    pine(136, 988, 1.55);
    pine(223, 988, 0.95);
    pine(704, 988, 1.66);
    engine(275, 788, 1, white);
    c.stroke(new Path2D("M76 993 H774 M76 1003 H774"));
    for (let x = 87; x < 770; x += 35) box(x, 1003, 15, 8);
    c.restore();
  }

  function renderSchoolBus(canvas, { childName, stopName }) {
    const ctx = canvas.getContext("2d");
    const ink = "#192635", yellow = "#ffcd29", red = "#bb2331";
    ctx.save();
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const scale = canvas.width / 850;
    ctx.scale(scale, scale);
    ctx.translate(0, (canvas.height / scale - 1100) / 2);
    ctx.strokeStyle = ink;
    ctx.lineJoin = "round";
    ctx.lineWidth = 4;

    function label(text, x, y, size, width, color = ink) {
      ctx.fillStyle = color;
      ctx.font = "bold " + size + "px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(text, x, y, width);
    }
    function paint(fill) {
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.stroke();
    }
    function box(x, y, w, h, radius, fill = "white") {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
      paint(fill);
    }
    function disc(x, y, r, fill = "white") {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      paint(fill);
    }

    label("F O L D F L E E T    /    S C H O O L   R O U T E", 425, 77, 17, 700);
    label(childName + "’s school bus", 425, 142, 54, 730);
    label("Next stop: " + stopName, 425, 186, 28, 720);
    label("1   Color the bus yellow. Draw your friends in the windows.", 425, 251, 23, 735);

    // Keep the body unfilled for crayons, with a yellow roof and trim as a guide.
    box(86, 292, 553, 246, 24);
    box(86, 292, 553, 41, 18, yellow);
    for (const x of [122, 602]) disc(x, 312, 10, red);
    label("SCHOOL BUS", 363, 322, 25, 250);
    for (let x = 103; x < 600; x += 88) box(x, 347, 78, 75, 8);
    box(639, 422, 120, 116, 19);
    box(639, 422, 120, 22, 10, yellow);
    for (const y of [435, 494]) box(86, y, 553, 7, 2, ink);
    label("SCHOOL BUS", 390, 479, 32, 295);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = (i + 0.5) * Math.PI / 4;
      ctx.lineTo(153 + 49 * Math.cos(angle), 468 + 49 * Math.sin(angle));
    }
    ctx.closePath();
    paint(red);
    label("STOP", 153, 476, 23, 76, "white");
    disc(739, 476, 12, yellow);
    box(73, 525, 701, 18, 7, yellow);
    for (const x of [245, 600]) {
      disc(x, 540, 53);
      disc(x, 540, 34);
      disc(x, 540, 12, yellow);
    }

    label("2   Connect dots 1 to 12 to drive the bus to school.", 425, 674, 23, 730);
    const route = [[98,789],[175,750],[260,750],[324,811],[289,888],[369,931],
      [452,894],[450,802],[529,752],[606,795],[612,888],[704,912]];
    route.forEach(([x,y], index) => {
      disc(x, y, 6, ink);
      label(String(index + 1), x, y - 17, 24, 46);
    });
    label("START", 98, 825, 19, 90);
    box(672, 773, 98, 71, 3);
    ctx.beginPath();
    ctx.moveTo(660, 774);
    ctx.lineTo(721, 730);
    ctx.lineTo(782, 774);
    ctx.closePath();
    paint(yellow);
    label("SCHOOL", 721, 798, 17, 85);
    box(708, 808, 26, 36, 2);
    label("FINISH", 704, 948, 19, 90);
    label("FoldFleet   •   Free printable   /   whomm.github.io/foldfleet-site/", 425, 1034, 17, 730);
    ctx.restore();
  }

  // Millimetres from the top left. Use the same marks for the preview and PDF.
  function rulerMarks(line) {
    line(149, 202, 179, 202);
    for (let i = 0; i <= 30; i++) {
      line(149 + i, 202, 149 + i, 202 - (i % 10 === 0 ? 6 : i % 5 === 0 ? 4 : 2));
    }
  }

  function pdfRuler(paper) {
    const pt = mm => (mm * 72 / 25.4).toFixed(5);
    let stream = "q 0.1 0.18 0.26 RG 0.56 w 0 J\n";
    rulerMarks((x, y, u, v) => {
      stream += `${pt(x)} ${pt(paper.mmH-y)} m ${pt(u)} ${pt(paper.mmH-v)} l S\n`;
    });
    return stream + "Q\n";
  }

  function renderCarrier(canvas, { paper, ship }, forPdf) {
    const c = canvas.getContext("2d");
    const navy = "#172e44", deck = "#425869", white = "#ffffff", gold = "#ffce55";
    c.save();
    c.scale(canvas.width / paper.mmW, canvas.height / paper.mmH);
    const box = (x,y,w,h,color) => {
      c.fillStyle = color;
      c.fillRect(x,y,w,h);
    };
    function label(text,x,y,size,color=navy,width=60,align="left") {
      c.font = `bold ${size}px Arial, sans-serif`;
      c.fillStyle = color;
      c.textAlign = align;
      c.fillText(text,x,y,width);
    }
    function line(x,y,u,v,color=navy,weight=0.2) {
      c.strokeStyle = color;
      c.lineWidth = weight;
      c.beginPath();
      c.moveTo(x,y);
      c.lineTo(u,v);
      c.stroke();
    }
    function shape(points,fill) {
      c.beginPath();
      for (const [x,y] of points) c.lineTo(x,y);
      c.closePath();
      c.fillStyle = fill;
      c.fill();
      c.strokeStyle = navy;
      c.lineWidth = 0.35;
      c.stroke();
    }

    box(0,0,paper.mmW,paper.mmH,white);
    label("FOLDFLEET   /   NAVAL SERIES                                      01    •    FLIGHT OPS",14,17,3.6,navy,180);
    label("Mini carrier deck",14,30,10,navy,150);
    line(14,35,194,35,navy,0.7);

    shape([[15,86],[32,65],[38,42],[110,42],[116,79],[130,96],[130,190],
      [119,201],[119,241],[31,241],[31,221],[15,205]],deck);
    // Launch lane, angled recovery strip and arresting cables.
    for (let y=48; y<232; y+=8) {
      line(41,y,109,y,"#536b7b",0.18);
      if (y < 119) line(73,y,73,y+4,gold,0.8);
    }
    for (const x of [50,96]) {
      line(x,46,x,119,white,0.7);
      line(x,119,x+16,232,white,0.7);
      for (let y=50; y<114; y+=4) line(x-2,y,x-2,y+2,white,0.45);
    }
    for (let y=122; y<230; y+=7) {
      const x = 73+(y-119)*16/113;
      line(x,y,x+0.55,y+4,gold,0.8);
    }
    for (let y=181; y<207; y+=7) line(56,y,112,y-8,navy,0.85);
    for (let x=54; x<95; x+=5) box(x,47,2.5,9,white);
    for (let x=69; x<110; x+=5) box(x,220,2.5,8,white);
    for (let y=105; y<195; y+=10) {
      line(20,y,39,y,white,0.35);
      line(39,y,39,y+3,white,0.35);
    }
    box(104,101,21,56,navy);
    box(106,103,17,52,"#78909c");
    for (let y=107; y<151; y+=6) box(108,y,13,2,navy);
    label("01",28,99,8,white,18,"center");
    label("PARK",28,201,3,gold,18,"center");
    box(32,135,84,16,navy);
    label(ship,74,146.5,10,white,78,"center");
    label(ship,75,238,5,gold,79,"center");

    label("01   /   CUT",140,49,4.3);
    label("Cut around the deck",140,57,3.6);
    label("and the jet. Keep the",140,63,3.6);
    label("wings attached.",140,69,3.6);
    // Each fold ends at the leading and trailing edge of its wing.
    shape([[167,78],[171,90],[171,95],[192,107],[192,113],[172,109],
      [171,115],[178,120],[178,124],[167,121],[156,124],[156,120],
      [163,115],[162,109],[142,113],[142,107],[163,95],[163,90]],"#d7e6ed");
    shape([[167,84],[169,91],[167,97],[165,91]],navy);
    box(166,100,2,17,deck);
    for (const x of [148,186]) box(x-1,105,2,6,gold);
    c.setLineDash([1.1,0.85]);
    for (const x of [155,179]) line(x,99.6,x,110.4,navy,0.45);
    c.setLineDash([]);
    label("02   /   FOLD",140,139,4.3);
    label("Lift both wingtips",140,147,3.6);
    label("along the dashed lines.",140,153,3.6);
    label("Park the jet on deck.",140,159,3.6);
    label("03   /   CHECK",140,179,4.3);
    label("Print at 100% (Actual Size).",140,187,3.5,navy,54);
    if (!forPdf) rulerMarks(line);
    for (let n=0; n<=30; n+=10) label(String(n),149+n,208,3.2,navy,9,"center");
    label("0 to 30 must measure",140,219,3.6);
    label("exactly 30 mm.",140,225,3.6);
    line(14,250,194,250,navy,0.5);
    label("Mini display mat   /   Adult help recommended for cutting",14,258,3.4,navy,115);
    label("FOLDFLEET    +    01",194,258,3.4,navy,50,"right");
    c.restore();
  }

  // Artwork in millimetres. Rails are measured between the inner edges.
  // First Stop v3 page 1: roof, shoulder, side and clipped cab.
  const skins = [
    "data:image/png;base64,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",
    "data:image/png;base64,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",
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABdgAAAEZCAIAAAAL1tBdAACKqElEQVR4nO39eXgk2XneiX4nltwTO1BAofatq6o3NrvZ7Oa+SqREkbIWjixath7bM5btueM7nrGv78xcz+iZebzoSrYfe57xjO07tjaLshabpiRqIZtrN9ndZC/V3dVd3VWoDUABhR3IPZbv/hG5b8gEEshzTr4/FtH55hcR+b3xnRMZOIg4IX7h7/wDqmLJPLNknib1MYRIREzH44Lrez73O53eA4OqA4OqA4OqA4OqA4OqA4Oqo71BAICujMWtf/wzx0fjVh9zMPr42QeM9t8HMKg6MKg6MKg6MKg6MKg6MKg62hsEAICDonEgholIEJV/KipLXliqrGCwc0lEMKi0JCIYVFoSEQwqLYkIBpWWRASDSksigkFISEhICaUM48jNrsZhZkHExEGmwQsFJRd3L2vjqFFqbJAGoIJcPHvR06D2FSTdK4gmqoHUu4IwqIfU3yBpa3AQjqKQkJB6Suo/zW5NElQzZqS21M8RDGomYVB1CYOqSxhUXcKg6hIGVZfaG4SEhNRV9pMmV8QwU3GAm8tDRUxVUomoKHkh1sRRQ5S4yqA0WfUsGvxH7woW30IFpcm5qyiXf2pawbomKklWva9gqYlKkhUq2E20xqA0WaGCXVSQda8gVx1kJMmqh9HgP2WDkmSFKKKIIrp7tLJY32gyECOaveaGkPRRbnhHhqx6GK03KEdWPYyighLm3FUUFZQw566iqKCEOXcVRQUlzLmrKCooYc5dRVFBCXNGFFFEEZWChluTuPyj7j3FZPG92jH7vmcFg53L4nswqKwsvgeDysriezCorCy+B4PKyuJ7MKisLL4Hg5CQkJCSyebHs8Ol6a1JlbQk2VN7k0UfzNo4qpdaGxQDUEG9DWpfQe0Nku4GUUENJAwqL2FQZTkIR1FISEgtpQR3JjVcEVNMSVT9VFiydo5qJGttkAeggnob1L6C2htEE9VCwqDqUnODep/JaG9wMI6ikJCQ+sq+0uSpScEBlYmZiYsvi/9TK1rlRqKsehgtLiJZVqhg51FUUMKcUUFUsO9ZoYKdR1FBCXNGBVHBvmeFKKKIIrprtO+0nKxX1I4XlaVC0dILliqrHkZL77CQKStUsPNo6R1UUNVo6R1UUNVo6R1UUNVo6R1UUNVo6R1UUNVo6R1tK4gooojqGu07jQMxzCzBANG+ESSIiZiJNXFUBwyqDgyqDgyqDgyqDgyqDgyqjvYGAegJvltYn3vBd/P9TqRnCMOOT52ODE0ZVrjfueyZ/h+ymlwRowdMzDLs4AODi9dYaYz+FdTboPYV1N4gmqjqaF9BGFQd7c9ktDeo/VEUgJ7AvpteveXlM/1OpGcYViiUGAvFx9QdiJHhwNVkjhiihqt1VJXBKH3f0zgoyVob5AGooN4Gta+g9gbRRLWQMKi61Nyg3mcy2hscjKMoJOS+pZ5UDcNKsp9VK0rTyXrLM9sULzesntBGoah+juqiZX9SZYUKooKooMw5o4KoYN+zQgVRQVRQ5pxRQUQR7XGUqKT0Q6b93GW07zQMxDCVZtsq/ggGj8pDSApFaR/rKhGtMihRVqhg59EqgxJlhQp2Hq0yKFFWqGDn0SqDEmWFCnYerTIoUVaoYOfRKoMSZYUKdh6tMihRVogiKldUgt/5Dw6J9nOX0b7TZI6Y0mxb1U2GG8bxZI8KYuLiPz0c1UUFUckgMcuSVQ+jqKCEOXcVRQUlzLmrKCooYc5dRVFBCXPuKooKSphzV1FUUMKcEUX08KMNV18IMixhhkm0mCREVtjNkO+WBFdN0i3Ffu4+2mfqB2KqMqobKlJMcvGfqPLU/6x6KEvf59oapAGooN4GCQYVl2iiqkvtKwiDqkvtz2S0N0i6N1FIyN7Jmogww2L0HIVGWi4jHT65Wdp4h/ObVW+KFq8VkMzUd5o8vlqG8aFeEOxoZn0c1SGYSGODPAAVJCKNDWpfQe0NoomqDwyqjv4G9T6T0d7gABxFAegJDVfECINCwyI63p909gD77KTIqAwdcPEHOv7eaXlBVN0okYKy/iowObLqpdTdICqoukQFVZeooOoSFVRdooKqS1QQEhJSU+TYsfs6PvebJnPEEBGREIJrtXpRqpGyZNW7aJ1BSbJCBTuPooIy5owKUs0bqKDaUVRQ9SgqqHoUFUQUUUSZ67qNDtQdCsqSPdcrZNnLcfOxqOJldK22etBRQWSE4mY43mbRQ6P9ZL2i6gXX2lMgykzMwfxhEmXVy2iNQWmy6lFUDEAFGRWULOeuokL3Cmp/FEUF5cy5qygqKGHO3UV1ryBpXcFBOIoiimgvosECWsGlucjr/Lq5nfS9q7m1m+y5u22jDwjDTBx7ND77sAw1aXpFjICEhISEhISEhISEhISEhOyd1I96g+w5mXtXfSfbl2zaE5k8R0SSFKVhICYY1hLBqBYX31FSlp/ZzsR6OIJBGbKCQRiEQamShEEYhEF1JQyqLrU3CAnZC1nqJ9rBRFzvl4iI2XPlvCKmeHWiHFP4NJusV1T9VFiyHGnA4J4lDKouYVB1CYOqSxhUXcKg6hIGISEhSXPq/Cox6hQcvvpN08dXa0SLaYL0IBjP09Vg0Ze+Bovoa1D7CmpvsIi+BlFBTYBBldH7TIZ0NzgoR1EAGgjbxkcuDYdtI1vw59fzby5k2izcXQ/xCv7q6+Q7+8ywa4QpksdEZIzMUGcrcNlY9d64NZ9/cb52w0LYkbhlh4XR8nnNB4TveYXsjudW70yuXKTU7yNXm8l61UaQCC6VImY9HNUBg6oDg6oDg6oDg6oDg6oDg6qjvUEAWhELGf/F01NjCev+tvOtNzevzqfbLt5N7/AK/vy3qJDaX4LdY0XMYx8kO9bhQEwwnhF0/Oq98cwP0i8+X7OkEEYkMRyJj5iWfRCJt06RHSfvuYWagZjgbio5jlfNx6VE7UVUKso6JMkKBjuXdUiSFQx2LuuQJCsY7FzWIUlWMNi5rEOSrGCwc1mHJFnBYOeyDkmygkFIyP3LuqGV/XQcHeC2Uk4kSLLZU5O4OLpd84ZqMnirKiZFVjDYuQzeqopJkRUMdi6Dt6piUmQFg53L4K2qmBRZwWDnMnirKiZFVjDYuQzeqopJkRUMdi6Dt6piUmQFg5CQ+5dUF+W268px/UWP4dK/olAKJhlybnGnlqj6qaZkwTV9QI6semuQtDZIA1DBmpMWObJCBbuRmlcQTVR1qX0FYVB1WTyT0d4gdbSwmlLzoygkZEtZRyfr6oeuvg6L+itiuDyizfXvqiUFC+JgBJL1cNRokLU2yANQQWIi0tag9hVk3SuIJqq61L6CMKi6LJ7JaG9Q34OM9kdRSMhWsjpCxU7QeuG6pbWhZLt+b9S/IRvBIav/tJ67WEBC9l1y26jqknU3qH0FtTeIJqq61L6CMKi6ZDnSgMH9SL2bKCRkK9nwi3xXC+uGigb7n3PDQAwzSdK89ycrQ5EsUVYw2LmsdA9tDZbQ1qD2FdTeYAltDaKCassKMKimJCLdz2RId4OaH0UhIVvJuutf9nhs14aGS2Kkhqt+9pWmk/UykyDiUrNRVVauEdPFUb3U2iANQAUrF8bpaFD7CpLuFdT+KKp9E9W+gtofRQehgqR7BUnrCg7CURQSsqmkWpip3br1i2sBl+9GVM0eE8lRkqa3JgXP2BL1UigXJSo2Damy6lk0aPnMcmXVqygPQAWLBlFBNaMVg5pWsPxS8wrqexTVvoIVg6igstHSIIxcWfUwWjQoWVa9ig7GURRRRFtFmag03rL7uvrRYm9UR6Sk6oDc5+GYJlfEFEft6ob8ynmWpdzR8mS9xKyHo7poeQ4/oiqD/c6qh1FUUMKcu4qighLm3FUUFZQw566iqKCEOXcVRQUlzLmrKCooYc6IItqTaPUVFUEXb7OuHJdf9Jhgiu5glu7avSG14WJxSkes/lJ/RQxTaYSoPJSlpiSiyvxh0mTVa4P9TwMV3IdB1t2g9hXU3iCaqNpyACoIg2pLIpYhDRjch0HSu4lCQraTFXi3hSX4pf/gqN8bUiNK/5Eh51ZzxNS+oaAsvcXBgJ0kWfXaIOtukLQ2KHQ3qH0FtTeIJqq2HIAKwqDakkjofiajvUHNj6KQkC1lpb1zrWyysM5wnX35rZeOVxJcEtP68dWKU/re0xau+qkr2leQSeZr93qA3hUk3SuIJqo62lcQBlWneCajvcE+Z3Gw6H0UBaAjdusDmh7lpL4FqRVSHbKaP76a6q/WUVESUfVNa5Jk1UuDrLVBDn7oa5CISoPoUmWFCnYqufRDV4NEpLdB7ZsoEeldQSKCQcUl8SAY1PcgMwBHUUjIVpLaRtsvrA0q2pQo5+aT9QoRXGIUJKqqpNIT9bRxBIMyZAWDMAiDUiUJgzAIg+pKGFRdam8QErKppBqYiHdbuG4V9anc36OWtXKx+k+TgZjS5DUiOLwGbUgEb5ekEtHKuzJl1dNojUFpskIFUUFUUOacUUFUUOqcUUFUUIKsUEFUEFFEd4k2sEtP0Q9RPK6pZ1DIkXOzK2KoOLhdGSriqp+lF5JHBYvSu6yHo7poU4N9zwoV7DyKCkqYMypYHUUFJcwZFayOooIS5owKVkdRQQlzRhTRnkTrLqkoXhnSYl1Jrr/oOUxUur202qAs15u0geVIUu/JeiXYwQdG3cFBS3SvIDd5xoBe6F1BKh7H+53EgYEmqjraVxAGVad2ghgNKRrsdxoHit5HUQA6YXC7AHr//tB2IKY8bqlvCwn++KCtQda/ggHaGtS+glX3xfc5kwNGW4PaN9ESMKg6Ohvk4GIKvQ3qe5AZmKMoAI101ei17yHqGORysv3PucmtScHgFtfe76WgFJW9rIkjGJQhq14bZN0NBm9rbBAVVFjCoOoSfVB1iQqqLrU3CAnZQjLVUDU3b9N1dYSJqHhRDLdfUjI4uN6032m0vCJGCEFUaT+BFEKpaM1/pMmqh9FmBvufFSqICqKCMueMCqKCfc8KFew82sxg/7NCBTuPNjPY/6xQQUQR7UGUqmm/rvao6FSCnJtO1lsa3CqPFHHViJciUVEcnmNtHNVFmxvsd1aoYOdRVFDCnFHB6igqKGHOqGB1FBWUMGdUsDqKCkqYM6KI9iTadLLeVuvWLqsJXPpHjXujLwl1SvF4JcMdlc2viBHqS2ob1UBS26gGkoiqO7IkWfXUIOtukGBQaVlsotzRwipKIkIFlZYDcBQdhAr2Pw0Y3LMkIr37ICTkQUiNKHZ/Ff3KkGT9FTHMxRn6uSo/FSUFJy/M2jgaSIOktcHiX5L0Nah9BUn3CqKJqi0HoIIwqLYkEqXJerU2qPNBhphIY4OQkK0lE1WJ2jliGnpK1cI6wRRc7dOwN/qWUScUj1oSFKXlU5OE4pLLP2TKqoeyse3IkFUP5QBUkHU3SDCotEQTVV0OQAVhUG3ZeB4sQ1Y9lANgkPRuopCQLWXDb2Ltekr/f+XvNdxWSjDGsTsS5Kj746t1pv78TDv0djcIaF9B7Q1qDyoIQN/RvhvqbVBvdwCA1qD375sWk/USEXPtZMJ1F1jJHm0YsJciqx5GRcVY9X+lzrmrKCooYc5dRVFBCXPuKooKSphzV1FUUMKcu4qighLm3FUUFZQwZ0QR7UmUqQbedV3t4Krbe3iXZaWD5ci59WS9otKUBBFRrZQ+WoElyqqH0fJbFYMSZIUKooKooMw5o4KoYN+zQgVRQVRQ5pxRQUQR7ThaYfeeoiEVw6o5ZZIj5yZXxFBptq3KGwpKIsHlicO0cASDMmQFgzAIg1IlCYMwCIPqShhUXWpvEBKypeQ6xW0WrleaUJylmxr2hgJ26yvWH/SerLf/aRycHAyD3CqqgRyAWRgJBpWWaKKqywGoIAyqLQdgLlvtDZLeTRQSso2swLsszKTpUExTpHcrT3INV8TUjA4FL4WKUlAwRFc33iVXkjC4m0HS2iDpblD7CmpvEE1UbTkAFYRBtaUg0v1MRnuDmh9FISF3k8Slf50srB3BLDH1e0N2ZLgYhogar4jhyg+ufU9BWW9LjqxgEAZhUBsJg6pLGFRdwqDqEgZVl9obhIRsJevoamEdUNqgFDm3may3MrpVkkKhaOktfRzVRYmIRKUNSZIVKogKooIy54wKooJ9zwoVRAVRQZlzRgURRbSTaB279BQpfusH0tF0sl4KbkvmUuspXndYakSKRKlyoaQmjhqiTLUG5ciqR1EagAoyKihZzl1FSfcKclBAVFCmnFHBuigqKGHO3UV1r2CDQTmy6lGUBqAPIopo8yiXe0GgdusppCHMFFisu9dHarNc/CfD/UktJ+ulqt+mEJU12h45c0a0c+TMGdHOkTNnRDtHzpwR7Rw5c0a0c+TMGdHOkTNnRBE9/CgA9TS5IoaZhaiM6TGRojIYuAyQJ6veScFaG+QBqKDeBrWvIOtewQFoopob1L6CMKi+1PxMRggRXDGiq8EBOIpCQjaXDXDbhZutoTpMxHJcWNI9kmTd5IoYIUo/AklVUigU1c9RXbTKoERZoYKdR6sMSpQVKth5tMqgRFmhgp1HqwxKlBUq2Hm0yqBEWaGCnUerDEqUFSrYebTKoERZIYroIUTr2GXdJmvogoreJMm5cSAmGLbjJm9WlBLR2gVkyap30eI73DwqZ86oYD2ooMrR4juooLLR4juooLLR4juooLLR4juooLLR4jsaVxBRRFtFqW2U2wVB/+DyDwlofmsSUdUFVUSlewwEMZVeyB+tfDPo4qguWvRIxEwsTVY9i4oBqCCjgpLl3FVU6F5BQgXlyxkVrI2ighLm3F0FSfcKln7oWcEBOIoiimjzaJPpadutW7OwBpRnIy6+qN0bJdeSwkHm3P8MG66IYaKgEYnSi3oUi7J2jspRFkQkmrUieXPuPFq2pXEFCRWULOeuoiVb2lawDCqoelTXCpajqKC6Ub3PZKgyCiNXVr2KDs5RFFFEm0S5cZHW62oHE7XeG/0f4+iIfqfZYrLeJgOA1VKJaDDexUSsi6O6qCgZDEZgJckKFUQFUUGZc0YFUcG+Z4UKooKooMw5o4KIIrp7tPijDHObdYM+oiFcemp9zd5gktwuFw9a/c6j6WS9FBxZg1cKy/L+lSqrnhrUrWQDVkHW3aD2FdTeIJqo6lL7CsKg6rJyHixTVjDYhdS9iUJCtpB17N5TdKT13pAcSRJsdkUMVd2UXHpLOVk6ewmeqqWDo2YGWXeDpLVBobtB7SuovUE0UbXlAFQQBtWWgoXuZzLaGyS9mygkZEtZeb9Im4X1vCCGSx2/9k3pzXKQer/TIGp6RUwRobbkqn/yZNVDyaWfuhqkAaig3gYJBhWXaKKqS+0rCIOqS+3PZLQ3SLo3UUjIVrLJ7/Ht19URbnhRlFKMcrSEq372l1YDMRI08P1KIqH3NwMMqi5hUHUJg6pLGFRdwqDqEgZVl9obhIRsIet/j+9qYe2oNthwkJAUCYrS5NYkYqLiDENFJapk8J4K0bphOkmy6mG0YrBqgrS+Z9WzaOmNspYiq95GywZRQTWjpHcFRVUTRQUVjepeQc2PooNRwcpy8mTV0wpWvMqTVe+i+h9FEUW0aZQqfZuIiXi3Y52WcPkoXrs3JEfayXrL93WVm46olepEua6byJFVD6NcbvkyZdWzaNXZmURZ9TZaBBVUM1ptUJ6sehstggoqGy2iaQUroILKRvU+k6GGX1IkyapX0UE4iiKKaKto3W/y7dfVmKZ7Q3Ikybn546tJ1CamoBRCBMOTRKyHIxiUISsYhEEYlCpJGIRBGFRXwqDqUnuDkJAtZY3i8mOcmy5cu54uFPs9l1V1oD8pdQzLcUlMs1uTRIvX6kluskD/s+q1JI0N6l1B1t0gwaDiEk1Udal9BWFQdcnNF5Aryf1I7Q2S7k0UEnI3SW2jjYcCnRDN94YCbtsX8bBoNUdMs9dqSdFiHFKqJPcjS88MrF9AqiT3I/WvYIsFpEpyP1L/CmpvsMUCUiW5H4kKqi5hUHUpqgIwqKLU/igKCdlKtlqmk4W1oGaiFcUMMrEUObd8fHXD47VZsWjDzpUiqx5Gm7QeCbJCBVHB5hFpsuphFBWUMOeuoqighDl3FUUFJcy5qygqKGHOXUW1ryCiiLaLUttou4U1oZXFAbDeE1oOxIi2l2HJH+XSz9Kda1Jk1cNoo0EZsuphFBWUMOeuoqighDl3FUUFJcy5qygqKGHOXUVRQQlz7iqKCkqYM6KI9iTaOCjTfl29aT9EJRdc/m//c66/NYmp8uAkpREkinOHEevhqI7BMMhaGyTdDWpfQe0NoomqzQBUEAbVRhDpfiajvUHNj6IAtKT2yrD27V+OmWEPglLHb3+dXGXZw90JzMEhuOa9yvfqoebSlGZzxBCJ8tPPWVVZNwopSVYwCIMwKFWSMDjgBoUgIcgQgkXxu7nvWaGCMAiDUiUJg4NsEBKyjeyq8etNJwadfJryh7wjmInY92veK6UgQ1EaB2KYqDRcxaW3FJTERS/aOBpIg6S1QaG7wfJ/YFBJqXETNY3SFYVMzOyz73N5IVmS3L/UuIIwKE+S+zbIMKiuLL3Q1iAkZGtZ7gZVsrOFdaFissFgjfTZT2+u9mvgw3OdGs1UOl71vyjNr4ipGutWV9YhSVYwCIOtkCQrGITBVkiSVQ+k5zMRGUKEbWMoaoXDpmUY7yykfPa73ZTcso4D/1whSJAQQvjsV53h6GPw0GUdkmQFgzDYCkmygoQ8BFlHVwsPGMyek+93EjLSMBDDNf+pe1chyURUc1+YFFnBYOcSBlWXMKi61M+gEMxMQzH7f/7zD00OR4bj9nDMjobNeMRaXMt+6u9/g6h0ObE0OXdrUJDwqw0ccAVLIy9EJIjI85mLH9njD2oq9WuiMChDVjDYudTeICRkK9lwOUX7dTWEq3aCBBeXdE224P/h95fjYbOPOTS5IqbqLnkRvKGiFCTKk/Do4aiZQa1KNngVJN0Nal9B7Q1q2ESZOWyZn37iKNWSyXuez0TM3P8ku6iREIagQPrs+74g8g+tgoYwfJ9Ln8hEwjTE0bHIhWPDr8ytr20XhDjYlqNlEx08gwSD6srKuSjraRASsrWsJrjNpeXCKo5T7A5TlXGVYCZmTufcX/v6nf42pKa3JgkhiFmI4n4NXlRJFaK1bUKWrHoYJcFVHmXJChXspoJV/qTJChXssg/qXcHaJipHVvuPFlxvM11IRu2qFYTr+TLnXBc1BAkhfCZi8phKF/GI0URoKGbfXUn7fBgVZGbTEEfHYueOJi4eH37w+NC5o8mZsWjIMn7mHz+7vl0IOslB9sFagzLVCH2w4wqWD6SyZNXrClYZlCOrnlaQ9a4gooi2iVax67pMOlO3N5RAinbVdCCm/kFUTLVShWjV9x/r4aguWj+HnxxZoYKdR1FBCXNGBWsMKlvB6t/Qg7MDg0Tw2iDymbk0X68Q5DMLQa7PhkGiNKRRswMaCG6/qV74kP36pRaXjNmnpuIPHBu6fHz4wmzy/NHkO4s7f+GXnzNEcIPSQVVQCMHMf/1HL/zYk7MzY9GwbVTvH89n1/O52EMOsOWgD0qYMypYYxAVlC9nRBHtUbTSD4i47sqQputqSmCca9+R37AUx6tWk/UCAAAAUiOCJ08Xv+GYyt92DScAxVMEJiLayTqO5wdvlkdsMnk3mMF3Dzkc5glW8HFDMfu/+ewDl48Pn5iKjSfD1Qv4XboQlUleinSyH4I/5Tx+bvTUkThzZZVgO6YhVPzrGABgz8j/WxcA4JBgIsMKjZ9j3+13Kk0QZqjfKVRo8vhqPe5jK47OFf/p4KgOGFQdGFQdGOw7zOQ3O/83DWEYwiz9s03DMoVpFl/EwpZRPU4giIgmkuEff/pYxDYtU4QsI2QZIdsMXtiBLL22TcO2hG0ZlmlEQ+b/+KuvXLm1WboC5cARJJh5OGZ/4SOnKjuBmYh8ny3ToNK3ePnPc00raIjgWtlg4KbrzLl4f7VXvryoOlReIEhjz2Z3T4Nkb6L7BAZVZ3AM0gF3dgBko7rB79rBWcuxSi5CtXvDsKOhsTNWckbaEVozMiTJ8UrnK2L0bPRVwKDqwKDqwGC/MA3h+fyRR458/gMnTNMIW0bIDoZIDKs04GIFPw3DNIVVNTRT3kgwHBP8PHc0+Q//0rv2kMl21umRp44IKpJzvFTOjYbM4JogszSu1HgdSqsKBk83IiLLNMaToenR6LGJ2NmZxFba+dWvzXU4rmQYZAjh9fVsRtom2itgUHUGxaAcv9UA0Bd2vQZU8yliahFmyIyN9fNZROrQfCCm+mkgikr9HLU0yBJlhQqigk0MypQVKqhTBZNR62OPTrdKuCtK99dU/kbCDQsUEyhOfEKGoNXt/NJ6rnFrB23fcX2i4jQ3nROsGwyyvP/y5I++Z3Z2PDo7HpsYCkdCxVOmF99e+9WvzQlBgndJo/O/dKEPatwHe2YQFVRTam8QErKVJKoZfumqp+yCYRmjF9htcnZxoAjTpug4Gfbe1q4VUtRIftl8IIaJiUu7lKl4PiZUilLpLJFlyqqH0bI3likrVBAVRAVlzlmbCgYDEDeX0sG9MdVTkrS/3FSUroJpeOABWaaore7ubGWcnOOJ8gUmh7U3gtlwd0muRQWFQcT0sUeO/MT7jleWZXI93zDETnCBD9em0ZhVINt/euUl+qCGfRAVRAUHoYKIItqyd1Ple46Jd1u3G6yIceZHulqjz3S9NxAtyvqBmMoZrKh9IWqXUyha+TumTFn1MspSZoUKdh5FBVWPooL9ia5u5zyfQ5bRYuku8HzOFTzX47zj5V2/4Ph518sViv+yBS9bfpH3Mnk3k/cKjnfrfrr4gXyoe8P1ihfFtKNtBdN5z/PZ89kyhSAhBAW3bhnBrVt7cNT00zt2tO8o+qDqUVQQUUQRVS1KbaNNl9GSPewNRImo6RUxzCzaDt0pES2OzZcmEJIkqx5GiWoMSpIVKth5lAgV7ENWPYwSoYJ9yCrAJ2amte380np2cjiSdz3H9QuuX3D8nOPlHD9f8HJOcdCkPJKSzbs5x0/n3F/49PnT0wmf2RDC89k0xB99f+Ef/Yc3PJ9zjue47Hp+51k1XoJzsHuDyfU8xyvWR9R+2zM1TtZbU8FgTkFDFGfYNRrmlQmm3qtr0vVtI1igdaLlGfwOtOUQoQ/2IaseRolQwT5k1cMokeYVRBTRVtGaBs/NOkANu3QjFeHSdz11uTckqaAM0SYDMaLZa24IqRBlalhAgqx6E+XKG9XvSJ1z91HNK8iooIw5dxFFBfuVMzMJIsf1/8IvP+szFVzf83zH9V2Pg7ljW5eMiOhzTx07PZ1grgS2Us7adt4whOezIcgQJEiU160edgjWMA0RpFE+2TjMveF67La9IkZU2mS7CrZZV7TNqv0WGtOo+1wcRbuJStoHexLFmYysOXcVDcrI+lYQUUSbRFt9DzY/1nGLpdVnD3sD0XK02RUxLV6rJUX5FWviqE6Kcq+uHXSUKsn9yEGoIKGCKkuuvEIF+yaXN5vPZtd+3bxTP4qxnXWYgvl6yefKSsF9O7Zp2KYRPIbJtoxM3ttKF4LHP3f1uT1odUxE5PlcaDtHDBNxxxVsui5XySZptN1C3aZafS6OortKJfrgfiTOZFSXTJXDoJYGISFbyVbLtF9XL5j2tzcgWz++mrnmSZgqSv0cwaAMWfXWYM2ZixxZoYKooDoGRTD7vKDyQIllCMsqPso6ZBm2KUK2GbaNkGWEbTNiG7ZlHB2LBuuWf3780emZsWg8bNmWESxc/GebtmnYlrBMI5iMJhIy/8Fvv/5b37xlEHk1O+pQ7beeI6bhrK+ugi3/cNW4pd3SaLtyd5vSt4nCIAzWIElWvTbIHS4MCamTrKP1wnoOx+xyFiBHjeSWjQMx5Z1a186Ukxz8YH0cUQuDUmXVQzkYFSRUUF05GBUkqSvITMHzmP+bz1783FPHDEOEbcMyDcsQpikaJ0CpJogGPx84NvTAsaE2C1dzO5ijl0Ttacgh2RdCMFHB9YmIm4yrdFXB9nSV5H7WRR9sJRXog/uTg1FB7b8HuVUUElJvSdTF4Us/RNs//UhSI6llu8l6RenoqqIM3gi++fRwBIMyZAWDMAiDUiUpiFgQMaeyztRIhGphpuppZ0uTylHjGI3ns+sxUeUvFqL0OnjSdfA6mNz37kqamEsDIYftl4Qg5kLD3VVl08WsioM09RUkrtoRzdam8iy7bdpGzS+WzZMop4EmCoMwqL9BZi0NQkK2/h5kKhHIdgtT++9MRWGiymTd1e+23xuQZdlysl6hvqx7X5KsYLBzSTCouCQYVFySOgbfXtj2fPZ9tkyDqDyGQsH/GmzVYxoieIpQe3zm5Y3s6lYwMQ0fqKM2komctnPEtNpIY33brNthVp1/+kFIamtQA0kwqLgkGISE1FRSxwtrOAhTRbd7A7IsGwZiuPJntKp3RWkEh6qGcqSOMgkK/iBX/NOfFFn1MFoyyLUGpc4ZFUQF+54VKqhfBX2fmfnuarp6MMXz2fPZ9XzH9R2PXc8vuL7j+o7r5xz/6Fh0aiQS3KIbPMT6uasrr97ccD0/W/ByBS/veHnHr/5ZcP2C6xUczuTdTN4lErUXlQgiFqLUNuofU9vTvSGYmQtOzQQ1FbhyRUvTCnJpgRZw6fHV1CYrZtF2I8UPDD4ZfVD7PogKooJU09mlzhlRRHsSrVqOy52g5brVEX3gyuOrq9/cdW/IUUEZovUDMUxEJETtwyBqpRrR4KtBJ0d1USrdl8cyZYUKdlNBrjIoS1aoYJd9UO8KshIV9JmJ6NZS6gu/9G3Pp1zBdVzOO77r+Y5fHHwJ7jzyi+cM4u/+1IN/9VPnfGZTiOB3h9/5zu0/enGh9ItE+YNqPqkcNQ2jnAYzMbEQ5PvlxA7Wb0Djg5+a0LaCu6y6W1Ydg6Oo/n1wfxUk0ryCZYOyZNXr78GyQVmyQhTRw4hSNbv1FC3Z695AtCybPzWp7g9dJcnBflYiSjVfDbJk1cMoEdeMy8qRFSrYebQOSbJCBTuPVndAebLqaQWp2mbfszJEaRii9J/iYkIQkefzi2+vVW2mSY2IyDSEx+w23NcTXFbTYVaez02rbwgKbowquF6rdXuwN4QgonyrK2Ka0LyCu6zTaVbtPxdHUa36YM+j1e7kyarXFawcLiTJqtffgzpXEFFE2/bu6mV3PdYNDrvsDUTL0WaT9RanPixeZc0cjNwEkoNNyh8NvhpYI0d1UWJBpb+UyZMVKogKooIy56x0BX1m9ve1ZcMg0xCWaVRfJSwEEdHMWPTBkyPRkGmZImSZIdsI22bIEpGQFbaNkGWGbSNsG2HbDNtmyDYithmyjJBthCwzZBlh27AtwxAiGja//Pz8P/n9q4Ygn+mA9gZ1cEVMqwoWTwrbnE8W23fbtlFKo/Umyls6wJaDPihhzqjgoFaQ5ckKUUQPIdr4JdhmXS3vTSpb6nZvSFJBGaJNHl8tiIgoWJpKJ6kVqUiUiUkUh6HkyaqH0YpBYnmy6mEUFZQw566iqKCEOXcVla2Cp6cTQzHbMouDIGHbCNlm1ShJ/c9StLiAbRm2aYRswzaNoZhNRMGEMsHjk/7e5x+iHpHOucWcmQ9qbzAHj69uQ/sKkmi5YvFzudOsWmyi5r/og3uLytYHex4tGzQMChmGZQpicj32fPaL3afrLRtCmKao2RRxh+v2PDo4FZQqK0QRPZxokdIQRLueouE4TOU8otu9UZaGEMIk9ql8QlO3n4O5/8pPJ5Cq+j2JNn98deObylGcz5CLw/T9Tqf3wKDqwKDqwOChYQjhM/8vX3j06UuTB/cpgcVmf9fpFM9n0xA3l3aC3XZAOy3Ycptbk4KaMXPTChYTa51aJ8nvuhGqmjN4Fz/7QJ4mekAMjsFkxJoei56Yivs+31pKL65ndrLO3raZiFnHJuI92dT+GZwKkqYGAWhFzVfgrl+aml4RU+n+3eyNMsm4nYjY25lCKuv6DauYhhiKWZPDkbmlVOMd5XrQfI4YIQRz5akPQhAzVUkFonV/7pMkqx5GGwxKkRUqiAqigjLnrGgFhSDBdPt++qmLk67nm2ZpAsx9E1jsZGPFP2JU/ozRhOASm6WNbLDQAe2NYMttBmJEk1c1W+6EXbPafQsNn9vfPhiPWJ97+sRTFyfGhyJExMypnPN/fPnalZsbrdb9+U+efe8Dk0PxULD9e+uZP3xh/uuvLpW3/KknZj/39PFkLFTO4d565plXlp559V6+4NXlbFvG4+fGf+FHL1iWUW56GzuFf/jbry1vZF2fG5MURKYhmNkvnuQyM+UKXirr3N/KvTW/9cwrSzsZx/O5wz05ORz+oXfPfvTR6Wi4ePrHPr90fe2f/qc391wFQwjbMn7mw6eefGBiJBEu74rvvLH8lRcXbt9Pt1rXNMT4UOTPf/jUY+fGJoYiwb1+zFRwvLzjL65nnru68qXv3d3JOKWrY1pmZRpiPBn+ifefeM+FiamRSHD/YO2m7n/pe/NVm2rnKB6xPvve409dmpwYjpTtvHR97asvL746t6HoUfTA++BuNUIUUd2iVMMu69Yvrgmi4UVRCsHM48nwjz45+8NPzMbDVibv/vLvvvHSjXUisi3z/GzyCx8989DJkZBlOJ6/tp3/P7781ss31l2fg3V/7uNnP/zQkemxqG2KTMH91pXlP3353hu3N9tvOYjOjsf+3PtOfPLdRwuO98K11d979vbcUorkaTlV0SaPryYqjW+VTrU4GNmqSAWilTNrZnmy6mG0waAUWaGCqCAqKHPOqlaQiInurqR9Zp/ZaDGYEKwRnO6I5ov0jODZ2J7PjsdO6cHYruencu7iWpaZPebymclB7I02c8RUfXD5rUoFubPTwY6yard6xb8kfdA2jUdPjz52dmx8KBwsnC24w3G7zeeenUm++9xYMlZcZmYs+tI7a9Vbdjw/YpuPnR0tGz9/NDmeDL98fe2+mwvGR8pbfuzs2E9+4MTj58cNUTwn3844r2TWC65X/ktgXZINu5WYyPPY8fxM3n3q4uTHH525uZT65pWlH1xf99vuq5BlPH1p4mOPzjxxfvzYZNwyK4ttZQp7rkIyaj1wbOSzTx9/4tzYzFg0HDLLyd5bywzF7FbrRkPmw6dH/8LHzjx4YmRqJBIOmdXtkplOTMVPTMYfOjXyG8/MXb2z6XrcKqvypi4dHz4yGo203NRo1aZaZnXpxMife9+Jd50ZPToei4YrdgqO98qN9fZ7ozEq0VH0oPugTFkhiuhhnCPV0n5dLeHq841aTEOcnEr81AdOfviRI6emEpYpdrJuPGoTkRA0HLP/6g+de+rSZNg2844Xj1injiR+5iOnDUM8f201+Lb6xGMzj54eZaaNVP6BqeGRWDiT9+6tZ7YzbqstU6kKj58ff/rS5OUTw67Hyaj9zdeWg4EYSVpOdbT5FTHUcBaroqz7fpAkq54alCINVHCvknU3SDCouJSpiTItbWRNQ5iGSZ3h+ez57Hl+MFbier7rccHzC45fcL1C8Fhrj3OOl817ecfLO37e8XKlFwXHzztu3uG84xVcv+D6ecctOFxw/bzjOZ7vuJ7jsuOVRmRcr82Vsz3fG3UPZmrBLhVsjwrfR100USFoKGZHQ6ZtGhT8XmybwUVMrdYN22aktDwRRUNmyDKqF742v/Xcm/cfOzsWDVvBOyOJ0MOnRn74idk/+cHCvfVseeHheOjd58ffd3kqbBcbsO/z4mrmPz53Zzvj+Fz50Ookm2NRlMyhmD09Gr10fPj+Zu74ZGxqJPrN15bSObd6dwQp2aZxYjL2kUemn7489cjp0dFEqH57ptF+1zWVQtC5meRTFyffe3Hy/Q9OxUt7oIxtGZYhmq5rGuKJ8+M//cFTn3hsxqquQdUy8Yh17ujQscm4z/S73771/XfWDnpTZ6YTj58f/9BDRz7w4FQ8YtVd/BZpqH5n+6p+vFKOY3tvvweJqnxKkhUk5EFLbvhjRLuFGw4FGiCqTNXtDcsUl44PP315MhGxF9YyJ6cS5QGbZMS+fHL4qYuTyaj97Tfuf//t1dmJ2E++/+T7L0+9dmvjhWur0ZD5mSePPzA7tLSRfeHa6txS6qc+cOLEVOI9F8bfXtj+7lsrrbZczErQw6dHTk8nfJ9dz5+diE2ORCIhM1fwSI6WUy1bDsQQUcM4l0oyaPFc3zDkSnI/komLY2rV/vqdVQ/lAFQwEBob1L6C2hsMRP8NBn9Lfu3mxhe/eSubdwtuMFbi5xyv4BTHUApuMMLiF1yv4HiOx8FQi+P5nuc7HgXDJZ7vex4Hv/cKQcmo5XhccHzPL9klqkpjP/Jgd47r1Zalhl0r2Dnt09jPuv1oog25N5xJ72Kw7oPurmSevbry2NmxDzx4JBIyg0+IR6yf/uDJm0s76zv58oVLj58be+Lc+GTVrS7za5lvv3H/qy/f83y/nBw3S5Kata0yUyORTz52dGYsxszPXLmXK3jVC47EQxeODX30kekff/r4WDJsNBmpaGO/uRREYdt86NToJx+b+eij06enk2232WRTZ6YTn3pi9pPvPlp1YQ5n8t7aTt4QYjwZioSsYKwnGjJ/5InZ7XRhcT27uJY5oE2FLOOR06MffvjIhx+Zvnh8uNU+2sORkIOMJDiKHpAsn4tSDXIlCQl5UJKr32y7cFdfvIpStTcEkWWK129u5B0/HrFOTiXKsZFk6PFzY9GItZEqPPfG/S9+6+bJqcQn3nV0eiwyNRyNRSzLEo+eGR1JhL752tJvPDN3byM7Ox4dioVOzyQfOTP6vbdWWm2ZiISgRMQ+MREfitlbGWd9O3/ySOLC7NCbdzaDi2JKifa75ZTkrpP1Nh5b1ZCCBJciejiqkzCouoRB1SUMHpoMxhzmlnb+p199iXpHK4NCsGkYpiEsU9imYZnCMg3bMoI5LDyPry/uBAsGv4RU0i1vbjdH+5HMgplaXX4TXADLxBxM1ttgMLgmttVf57i8hcoOaZJG42+WDWlQOY1uDXYuu2qirUxzvZM2xkrbqXpn7t7Ov/7jd87ODB2bjAWXsVimcWF26PHz43dX0zcWdwwhklH7M+899vj58fJquYL37Bv3v/y9u1UTEBZt1H0+My2spVM5l5iEENGQGY9YsbAVDhlG6W9qtmVcPjHy13/sgev3tm8upaqfqHXpxPBf+NiZT7xrpnoIhuvHdLh9ueukaYipkeh/9SMX3ndpKmwb5TypYRYEpiYNyRDiU0/MPvnAhFV1C9Hqdv7qnc2Xb6ybhvH4+bGLx4bHksWbs6Jh8z0Xxm/fT/3GM3MHtKl4xPpbP37p4VOj8Uhp6pwmtxQwdd+e5TmKHpCsGOSD7eyQkLLJmoP1bl+abb9ZVKV4OsFN9kbB9a7MbXzvrZV42PrYu2aCN4Ol42HrzEzSMsS99ezaTt5x/c10IZVzPC88mgwdHYtuZ5xo2DQMsbCaeXthO2Ibr86tP3VxcnosOjEUbrNlIrJN48ETI+ND4UzBu764/fbC9sx49L0PTLx1d/PGvZ3q3Ous9Es2eXw1EYnS93SwuIqyypAmjmBQhqxgEAZhsF9ZkSBDiNZRMRy3w5ZhmkbYKo+blJ5gbZth24yGjJBthi0zEjLDISMashJRK2QalmmEbCNim6HSwiHLCFnFJ17blmGbwjQNQ5BlGnNLOz/0P/xZH/dG8NNo+DUxwPWbzaBTW8E2iKoXu6bRns43dWhNtNskm1H/QZm8+87C9jOv3vv0e2aPjsXKy33+Q6c2dvI37+1EQuYn3330gWPD5V/yiejthe0Xr62+s7jdPkkmcj3/H/zWa8+8es/1OWQZD50aff/lyacvTV08PjxUmryGiMK2cWIy/rMfPfPrX7sRDBQG23zo5MjpI4nyKIzP7HlMRLZVc+tTV7vdMo0z04nJoXB5FMZnLri+KUTtZlk0rGsIEY9Y7zozdupI5c+YPvPvP3v7X/7BteDWqpmx2F/79IUvfOxMuY1fPjHy/svZf//1OZ8PZFO2Kc5MJ8sF8n3OFLyIbVpmbUG4631Vta4UR9ED7IMyZQUJeTiyuh901VO0QdS8qHj1PL6xtCOIZsaiVBuKhMwjI1HTEKmsE9wuRMy5guf5PJYIHZuI3bmfNkVplnpmn3llO593vIhtxiNWmy0TUSxsfua9x2bGYktr2e+9tfLa3MaPvOfYxePDxybiorS0DC2nLJvdmlQa0ys7U1EWRWBFC0cwKENWMNi5LAoYVFYWhTwGmbza7AKEIGaaHI586X/5eDJqmaZhmaLVOMV+CHaB63Gf9wYTM9f/ilii4PjMbIhy4RoqGLzTZEfWREt/42qRRnGzLbYSfFzwhKaD3FfNDbbJuVma1Rcy1a3bsHTx4+oWTmWdf/VH105OxYNH/wRvjsRDj50dv3p789Zy6uc+fvbkVLycRsH1f/OZuW9cWWqSc9MkqWjQcb03bm3cWNz+/e/cfv+DU/+vzz+SjFnlph62zY8/OvMn31+4vrDdaIGJXM//nW/dyhW8d58bf9fZsZoPaF/u+iRrSp/Ne199efGN25vvuTD+8ceO1nxo5Y+lVErS+MgjR6ZGItWLvX5r49r8VibnBguvbGauzW/eWt4p3/RkGGJ8KPzI6dE3bm86pet9mm7qys2Nt+52vanqSzm2M86VufV/8aU3/9uffPCpi5M1e5A6aGa1sijkOYr2WhaFvgYhIVvKmm6wy1G0ts/oAxMFj7FsvzcqizPnCu79zax3fDgesSK2EawZsU3TEBupwsJqJpV1PJ9EME0XsyAaT4ZDlplzvHTp2N50y0Rkmca7zo6NJEKxiPVj7z3+oYemExHLNMXkcHh8KLS6lScZWk7VzxazwfV97poeSCJiKs8jJEtWMNi5JBhUXBIMKi5JCYPB/RC2ZYwlQ9GwFbKKt2wEv2L7zMVZe9v+cz2/6T/PL/6qHmyquFcksB+ymn995wpu1cLUroLt6SqrHm7qAJto09zafxB3srDPtL6T/9J3737/7dXym6YhHj8//lc+df4LHzt7YjIeKs3Rm8m7//7rc6/Mre1kC50mWTlvE3nH20oXFtcz33pt+R//zmvrO4XyE5dMQ0wMh49OxIaCR0FVbTmTd9+4vfn3f+3lX3/mxpt3t+qffS72sNuJiAquf+Xmxj/44pV//ZW3X7+9kck3TCDdsOWQbT59aXI8WXkmFDP92Uv3XnpnzS/dDuR6/Py11a98f6F6xYnhyAcfOlKe6rjVpv7kBwvf735TwcI+88vX1/7PP7z2K7//xuu3NzM5t+ZXi12aSitJShxF9yGpZJBlygoS8uBlFbz7uroOxTShyd6oIp1zb95LuT4fHY+NDYUt00hG7UTUNk2xtpNfWMt4TNmC6/t8dDx67uiQbZmPnB4dTtg7GWdtO99my9GwdWIqPpoM26YRtc0jo5FzR5OWaRhCPHBs+D0XJmVpOVWy/oqYYiupGm0SisqKD10cwaAMWcEgDMKgVEkykxBMZBiCS/OSiGB4RpBfN2tBLUJU3+DT8qudmi7Rb7/xSOW2lGp2sg6Xlq/KtCbn1ruEyp/VSVbt4W42dRhNtHWenRts5YiJXri2cno6cWYmOT0aXC9NE8Ph91yYODMzFItYQQLZvHdjcecPXri7uJYNbo3pMMk6g8x0fyv37deWP/3E7LvOjiVLT+60TOPsTHJ6NLqddoKFV7ZyL99Yf/Ht1eeu3n/u6v2dnHv6SLLeG3e3232f13cK7yzuvHl36xuvLr3w9upmqvDQqZEWu6xmXcsU544OJaKlqViIXJ9vLafub+WqF55fTb91d4ur9slQzL58YsQyRbtNef7NpdTyRrbbTbmef2s59bVXFp+7unLl5vrCaqacc91+anSkyVH0cPogJKROso5d1m1cQRO47d7g2iWZaGMn//3rqz/xwZOjidAHHpyKhsyj47HhuL2ZKqxu5dI5xzLFlZsbyZj92Lnxv/RJvrmUet/lqZF4+MVrK6/OrbfZ8sRw+IMPHomFzNXt3PNvrVy5uWGbxoVjQ09fmjozk3z0zOhXXpwnGVpOlWz51CRWXHKzOdx1ko1niTJk1Us5ABWUIY0DlDCouFSriZqGMM1gCpnKY2cN0TB9aAM+c8Hxg0cv5QpetuBm8l465+YK7nbGOTuTfPTMmM/ceK9Tf/1Wzw9SzUaqUFlytwq2p6us9rPuITXR2m9NIcgwxPsvT40PhYlI1C4cyJNTCcuouvKIm74sytXt/PfeXDk+Gf/J958M5mQxhEhE7URplISZFtbS/+m5O+/Mb2fybvNN7TbCVQ77Pu9knVfn1k8dSZQHYojo+ER8Yjjy9nzx7qSrdzaXNrKbqfybd7Z6VTLP5/nVzB+/OL+0mXvj1kbjwpV1uH5dQ4jheKgylQxTruDlHb88Z3GwcN7xM3nX9fzyE6nDtjkxHKmecrhuU8ycLXj5gueVpknqfFPZvPcfn7v98vX12/dTwf1KTRy1rX4rOQinanUvpMgKEvJQJLWNcrugLrS2xY2vmYgolXOv3t76zuvLH3jwyBMXJh46NZqIWIagb7++/MbtTWbK5r0vP393Yij8yOnRH33y2Np2/thEbHEt8/y11Ss3679xqrc8ORT50MNHwrb5ytz6l5+/+7WX79mW8eDJkeOT8YdPjZ6YisfCVqbg7u1gfkCyYSCmasG6s07VZPk7gTtYWEVZMqapQR6ACpb+q6dB7SuovUG1mmh5XphgwISZhKC37m4trGUyeXcn42Tybirr7mSLL9I5J1vwiGgn66YyhXTOyztewfPdqifOMNF/+akLj54ZY276F59++h1JhJokRLS6lReV5ZtXsJmV5p/VPo32iNrRDUmaaDWWafylT5xrOV8OkdEw11D7nfPq3Ho0bD5+bvzEVKJxEp/1VP6Fa6u//a2becfresc2M+i4/uu3Nj766Ez1giOJUKJqVuBrd7caPqjZdM7N0mglfZ9Xt3Nfe+Xerlk33VTINqonD07nHM/zGw36PucLnhURQZc2DRELm6L1ppgpnXM8jxtrtOumsnn3P3zr1q5VEHs5Eup/qtbYf/qeFSTkYchm4+ate4qulA65LfZGwfGW1jMvvbOWKXjbGUcUr6nM/7s/vZ7Nu5dPjoQtc2k9u76T/62v33xlbp2I8o73zCv3ZsaiqawzPRYLWcarN9effeP+d15fXg2unWyxZc/n7Yzz6tz6N64sBc9Iclz/tVsbP3hnjZnurWWjYTNb8Oqq0d+G1O7x1X0fJdqPFCSIS5PwaeGoTsKg6hIGVZcwKIkURMxsGTXfcT6zKcQ/+u0r3359mVpgCJGIWa7LBdd3WzwNuunH93dvsE/MPFY1NUY1y5vZ4H6s4PHVTStYmWyVGzfA1Y+vbpVG8AFtTy25nEa3BjuXXTXRZobIMHYdmKrfWpsPcj2+vrD961+78d/+xIONlyy98NbKl757p2YSnyZJcmOSwQc2fq7jeldubmymC9ULJ6N2NGS12xvNfnVuX+6OZMNGSw82rdsy26ZRvmiNmVNZx/H8RoOO66dybjRcHNEyDRG2TVHzQfWb2s44Bc+rzqTjTTVxVN/rd6t+U6nKUXTPsmyw+ln1fc8KEvIQZN0RYpejaLMvILUJjmrNvz4qe2N1K/el79750nfvVIcd13vj9sbf/7WN8aHwcDy0lXY2Unnfr9nGb37txn/45s2RROjISPTa/Jbj1pykNd3yKzfWfv6Xv12XpuvyP/rtK7v46J9scWuSIOKqP2YpKqnq/EqerGAQBmFQGwmDMkgiEmSZBlHxQhii4s9Uzqms0mJdwxRhUXygdcg0wyEjapuRkBmLWBHbfPj0SM1OKNM/vz6zYYjJ4XDZZkBw8cbiWmaXCnZIV22j1RYOYV919UG9ovUH+cwF12sclSCi7eJEg90n2cIgE+Udv+7kdfcku3TUhWy62d0Mel7VkF7twnXWhKhapmFTTFSz47vdVKOjVmh5FD20PggJqZOspquF9aPbvcFEgjZShc10gZn8YNa02qjj+Wvb+Y1UwXV9Kcp9ALJxIIaZWLAIfhKRopKKz80k1sURDMqQFQzCIAxKlaRgQQaTT3btnSDB3DDvu3Tk2ER8OB6Khqxo2IxHrFg4+GfGIlY0ZMUjVtg2wiEzZBkhywzbhmUaZu3FNURU904f/RokfOKhWGh8KFK2GZRJCMo73uJ6mpi4dQWD0yWmdnDpf23aRrBE+y2QkKiJNjXtuL7XelqWkGkY9Y2h3QcJQaenkz/3iXPxSJO/cj19eWplK/dPf/+Ntkm23JuNC1umcenEcN2lN6msky247fdGk13RttydyOa5c/2WicnzfObiTE5CiETUsgyj0aBhiFjEKg81+j4XHL/8QY2bMoRIxuzgopduN9XcUYtSaHkU3X8flCorSMhDafwNR4fOF9YCLv3odm+UZfBcSkEt97PHvu9LUe4Dkk3OFYITu/LpnbqSSsNzUmUFgzAIg9pIGJRGcvGKGOLim4KI6G//5IPUPRw8qTo4jRCicVymj34FCUE0MxpNRu3y5T9l48sb2bWtQvV+oJYVbEewSzvMqvUWDmPntDbYIBvOg13P/41nbtTNolLN5z98+qFTo3VPCm/zQQ+eHP3UE7PnZoYaJ4ghoqNj0fddnnp1bv3ZN5bzjt9hkm0+1zaNh0+NDsdrZgvaShfSOXe3kjVJrydFaZN58IKZCq7v+2SYRERCUCJaHD2p25RliGjIKkvP52yhMmjWdFNDUds2jT1sqnNHWh9F92eQ5coKEvIQZB1tFtZxHIaCjk/d7w3Ismz51CTV4ar/aQkMqg4Mqg4MSkUwEFOH57Ffulmh7m6R4h/kKRjbEERkCFG+rcms3LogF8Ig8uj0dFII8nw2KxNkEAmaW0q5nm8awvMrf6RSpYJ7YD8Gg2uhv/P68jeuLLVa5r0XJy8eH64ZiGn9QcmY/d6LEx99ZKbpKAwRWaZxejr5Ux889fbC9tJ6xvU6T7q5wZBlPHy6fiBmYS2zVprOsMW2DgYuXRfRFp85lQ2eYWQSkRAiGrYsQ9T9mmIIsi3DNitPQHNcf7N2EoHGTcUiltmw8zvZ1MExQH0QgEGj+oi3Ww/Qs49Ue+pmb4Ay9QMx3HC2qiiCRPnLQQ9HdcCg6sCg6sCgJASzRBZvSeCawRPTFGY3gymez67nF1w/X/AKrp8teEMxe3I4Un3tCfV1bwRmL58cIao7ByIieu3mevUUuU0rWJxUs81dRVWT9bZPo80S5WlaD3RfddVEm07WS91n2Gr5d50Ze+/FyeNT8fI79zdzGzv5oXhoaiQSXFc1mgg9dXHyQw8d+erLi8sb2RYbb3rfUP3nDsVCj5weu3xiJBGtnMh5Pl9f3L63nmlfnLqP6EmZmvyawdTYkDzPn19NH5uMRUImEQki2xRTI9GheGhtuzJ+NDESPT4Zr74vLJVz5+7tuF55ZLX5pqZHosNxe7PqIe6dbKpzl92uospRdM9UDLY/rACgHXXfwLu0fx07B1PlbKG7vQFKaHtFTFWT0LUpwKDqwKDqwKBENN5AxEy3lnd2sk6u4GXyXibnZvJuJu9WXuRdnymddbcyhXTWzTleNu/mHK/g+AXX9zw/53h//TOX/vufesj3ufEv7X2BfSKih0+NEtUMOQmDiOild9aIqsulUgX3RFcGe7ATmm5CCEpE7J/64KmnL02V33Q8/+tX7n3rytK7z41//sOnE1E7KFciav/Nz15a3shupPIFp+2zulp8sm0Z0ZD5xIXx/+efe3B2PGaXrgXzmbfThfmV9Eaq0GIjXdnqCfVbLrj+C9dWLxwbHk0UH/slhPjgw9N3VlLfLF2aJAQ9cX7ih5+YrV5xbTv37NXiLV1tNvWRR6cX1tLfem25q011mPyedtPg9EEAQBvQU0ATmj2+mlhQ5dkTwd8XlZNEIhin08YRDMqQFQzCIAxKlWQgiThkCSrBpZlrf/YffmNpI9tqXVOIRNRyvOLjq6ujJMg2DSGo2Q1P3K+9QYJ85njEDq6IMaruSzKESGWdK7fWmdkP9kiLClJxw9xorMogEXHbtkHNr92o2cSBt5yummgL2xwk23TdpvYaPygetn7mI6cfPDkSC1fOqW4u7bz0zuqf/mD+1bm1jzw6HQmZwYiJaYgjI9FPvvvoeir3g3fWOkiSq/ekIHH+6NDHHpv5xGNHL58cKbcBIio4/gvXVtd38m0cVS3eULH99sGOtpwruF99aeGT7z56diZZXuIDD069cmP1W68tBRdVREPmxeNDj50dr97Kylbu2deX845X3inNN/XQ9Ktz699+fbmrTe2n+tocRbX/moCE7HXjrz5IMO32pakfpZ3A3e4NyLJsOlkvEQkhiksqK4lKM+HIlBUMwiAMSpUkDKpv0CDyhG3VD5m4nu8z2ZYhhCAq3qzD5BOL8mhFK4PE5LhMxJm8Rw30y68phMf08KnRsWTYZy7/Eu4zm0K8cmN9Y6dgGiKYH6Z9BRtN7dVgiy2I4mZkaqIkWmTcat1OFg5bxtGJ+J97/8mj47HyMp7PX/zGzW9eWfJ83tgp/PP/dPUXfvTipRMj5Z3z8ceO3llJvT2/ncq6bZIURKZh/Nefu/znP3qWiCzTGIrZsYg1FLOTUbt6FMbzeXU793/90VtzSzu77Y0WFdtvUVpRs7Dv0/3N7Ny9nQeODY8PFa9kCdvmj7/v5HA89JUX5y1TfPbpEx96eKb6Gre7K+mrtzfzrl/aKy03FdnTpvZcfX2Ootp/TUBCHoCkCqL9wrt86aqJqHnRxd6ALMuGgRgu3+pV3WbUk0GrZ9bHEQzKkBUMwiAMSpUkBX+NZTINoxgskXf8+5tZIq49P2DTMCzTsC0jGjbHk2HTMAyDwpYZCZuxsBkL28FTrhNROxo233Nhgqh440/l4/u0N4JSfPDhI0TEPpFZtQjRV19eZGYyircvUYsK7jZBTPlf27ZRmgGm9XaCJcSB7quummjTdAOzrT6o2VUR9R908kjir/zQhRNTibBdrEeu4H391cWX3lld3coxU87xvvP60lOXJidHIhNDkWCZ0UT4Y48eXdvK/9Y35tonaRjiwuywN8NEZBgUskwhqA5mvnlv599/48Y7C1vZvNvGUfG/zV31qkZ1G66rAhdc/w+fvzMxFP7Ue44FbwpBJ6YSn3nv8YdOjRpCnJ5OjCXD5VV8n1+4tvKVF+/6/kFtqlNH3R8JVTmK9qAPNnQNeZKEhDwQWftdusuXJmlLcS90szcgy7LNHDFCbdnkBEqCrHooYVB1CYOqSxiUSHL1o22C31SjIfMXf+7dtmXEI1Y0bMbCVixsRUJm8Z9t2pYRss3gFqT2tFjisP36PhtCfPxdR6lqbIiZDEPkHe/PXlogIvZF5ft+9wq2p6sk97PuYTXRXR5c0bXByeHIE+cnPv7Y0UhpFMb1/Pub2d/7zq1by6ng2VW+z+s7ha+8OD8xFPn4Y0eDtiQEPXBs+GPvOvrS9bUb97YrT1DiJkmG7CY3yJXJO96rc+tfeXH+j1+cz+a92lG2zhxxJwvv3gdb51i/8JWbG3/yg4WxofCTD0wGb4UsY2YsNjMWq1vTZ/7268t/+oOFa/NbB72pOlnvp4sdq+hRdE+yZLCq4UmQFSTkIckSxQ7QrqfoRzCc0GSP7Lo3IEtS68l6i18Ofc7jwIBB1YFB1YFBiWh8fHUsYv3FT57rZF2/9Gd7Ls92UPrrjmUYkkzTaxrCZ37kzNj52eGa+5J8Ngzx7BvLi2sZQwi/9o9SClVwT3RjsM2FQG02X/3nz4ZtPHhy5GPvOlq+L4aIVrZyz7x678Vrq9sZp3rJ7725cmIycXZm6ExpQpNYxLp4Yvhz7zvxL7/81k62vPDuSTKTz+y4firr3F1J311Jf/XlhW9eWar7xFb4zAfx4Gbf59q2Rz6z32I+3Ezefe7qshAkhHjg2HA8YjVOtu16/nbGefPO5m8+c/3Fa6utnvZds6nZoXjU3vOm2sPM3PncylXrDUofBAC0Q8d+oqOnQ6bZQAwzicosMsXBrvKQF5MiUVG58kcTR3VRQeULp5mlyQoVRAVRQZlz1rCCxETEdtVkvQHMVHArM7wIUdxG8DubECSo+JYhSpMcUP1GmtOXvSGIPf7JD5wUgnyv6r4kQULQb3ztOjELg9jn9hUsxVp6IyrPvNk6q2CD7XfRYbScLvqg5/PCamY0sZ2M2oE9x/NTOafitGHdhbXM2/Nb5Sl413Zy69u5akfTY9Gpkci1u1vlfXdlbv3ffOWtVNYp2S9u2XG9F67dH42HPvPUifJO8pkvnxixTVFeuC5JEmQIUXejWHkU5vb91B+/OH/l5vpmutD5ntxOF24t7YyXbthhovnVNBHvs0bprDu/mi7vCiKaX0nvZAuttnx/M/vVlxburWd+/pMXTk0nhmJ22DaD4VTH9XOOt7GTvza/9W//5O25pZ1s3m2TVbCpxfXMz3383JmZ5HAsFAntvqldHc2vpq/Nb5YPDTeXd7Yyhe7bsxpH0V70Qdb0exBRRFtEywflIm2PohrCpZ/c9d6QpIISRJsNxAgiKi1dkiRUjTKxhFn1JEoiKCVLlRUq2HkUFZQ25w6jqKAMOQc/Qw2T9QpB5Wk7WuH5XHC8guvnHS/v+LmCFzzEOpN3cwVvO+M8cGz40TNj1Veg9MWvEOT7PJoM/dhTJ4jIKP3N3/PZEOKtu5vfem3JMIRXHoWp3XKTCpbg0nVAnh+8Kq3FHefcFPn64Ham8Iu/8VK7bBvW/Se/99o/+b3Xmi4cbPmL35j74jfmmm+zYcvvLGy/s3D1f//y1TYL1yVpCJGIWa7Lecfz2l/H0vGe/N5b97/31v0mG9hfjW4u7/zK7772K7/bsLtar7uTdV54a+XqnY1j4/ELx4bPzQ5Nj8aIaHEt8/qt9ddvbSyuZeoMtspqJ+s8/+b959+8f3o6+dCp0QeOD++6qV0d/eKvN2stmh5F998HZcsKUUQPI1qkeHDepafoR/kOzu73BqIBzR5f3f7PXIoQjM0Vpw7TwlEdMKg6MKg6MCgLTMwc3EBU/AMNkxC0kcr/2Q8WMnk3nXPTOTebd9N5N5NzM3k3k3ezeTfv+JYpUlk3lXWyBTfv+K5Xf+/BX/30A4+eGfN9MqqGdA5/b5iGcD3+Lz58Zjge8nyuvvlCCPrfv3TV9XzLFHX3nDSvIBMz+z57PjNx6dogCrYZj1jBLLvtPe66AJWn8z3IfaVME90rA2Lw7mr67mr6G6/eC3qx6/kFxy+4/h4s311JLW9kvv3a0v431RMGpIIaGwSgFQ2z07b/0tSxd3Dxu5663BugTKs5YkTtJUYqytKVUtzJwipKGFRdwqDqEgYlkUS1V8QEj3N+Z2H77/6bF9usW3W5ge/5frApUbplyTQMn/3ybSkNHJ5BIdj3KRmz//KnHqhc3UoUjMi8cmPtj164awjhetx5BWPFWTlEOufe38wurmVuL6du3995+fpasAO7bSptQROFwVaSmLi2D+5ry47rO66fJlcqg6R7BUlng5CQbSTtdWH96HZvQBI1GYjhqv9waWElZcM3hRRZwSAMwqBUScKgBgYFMVlG/a1JnseWSUIYxetEiicJojjjpiBBwiBhCBIiGN1gImKfgmcuC2bfbzYRCh/23jAN4br8Cz96aXI4Ur4cJkiMmf7nX3/Jr1wjs3sFfY+I6Q+fv/P9t1fm7u0sb2Q3dqqetcNNfuySZCu49tVAN1EYhEEYhITUTNbRwbr6wUS8170B2WKyXiJR1WDUlWXPUmUFgzAIg9pIGJRG2rVzxHg+F1zP9dgUVJlco3pdIsMIHuzCzMH4CxkkgjfZJ4989slx629W4sM1aBjCdfnMTPKvfvqB6qlqPN+3TONf/sGbr15fMw3hlQebdqugT0xEL7y1Ur2wIYRhEjGVJ4vZJUmq2ZNNQBOFQRgcLIMdHDcgIXWSFVH9ZquFtabbvVGSYeHHhRsx/JRvZch0WVRHBZFNftTwLOYdsgpslKMh4ceEFxK+Q4bH5JBRIMNjIUvb6FjWD8TUPIZO1O5VpSSXa6iLozoJg6pLGFRdwqBUsubWJJ9ty0jn3G4NFp+/yyQEJaOhaMicGokQVe4G8plrZgU+YIPB58Yj1j/6K0+GbdPzObjux/XYMo2X3ln9ld99zTSEX7NmRxUMRl58j1gwMfnMwZUyJKjpplrKNnS7Kd2bKAw2ShhUXVYZlCgrSMhDafzNaL+ufpT6frd7wxb+rJWdNXPTRm7UdO65kXkvOu9FNzzbDzYqKCbcWTN7MbQTIf/Fwui8G3W4eAI2a2Uv2DuTRiHtWw6LDJtbbK944UUv6pLoe9voXDabrLd0XK0sraAULIhK84dp4QgGZcgKBmEQBqVKMsiLmS3LCLL1mWzL+Pori//rb74kiDz2eTeDQhAJTkTtn/3ouY8+OjM2FLEMEY/aQzE7GrKIihPZ+j5Zpri9nGJig4Rf3icHZtAQwvP9B09NPHlxMnhAEhF5PlumWNrI/o1/8azjeoYQfu2NRZ1U0GP23L0nWXrWUjlcIZi4M4iyONiWo0oThUEY1N9gsd9LkRUk5KHI8itiKs1W22JhLSevLbkOjHexNyzmWSvzt5PXnwhvmMQeCZv4rhf93fTsf87M7LAVLHzSyvx4bPHz8Xki+hfbZ//In170IsFGPhBe/Wzs3lkrXWDDI7KJM2w+mxv/Z9vnVjnks2j6uRLK+pvqA0TVT0hISEhISMmlbRo+s20ZhhD/9Pde+/lf/ubiWiY4Gdh13eCEIZN1f+87N//Tc7czeffs0aHp0WgsbPlcHMgJhj/ent/62//Xdw0hgq/Qgzbo+WwK8fxb9//Ov3o+GAxyPd80xHam8Jd/5Zv31jOWIXzmg06jlSQq3tvleux67PnMwbU2QhjGLs/xhISEhISEVF2WX3e+sJZ0vjcE0Yjh/H+Grz0e2rzrxr6YPvZLWxeezY8PCeeT0fufiN4vL3bGTj8a2gq28Gho64ydrvugeTf671In/tfNi1/LTeXZvGCnPhRZDQtfkrbRiWw+R0xpaEuU3lBTMhXH6bRxBIMyZAWDMAiDciUZ/P5PhhCLa5m/92+e/+aVpWAcwPe5Q4Psk0e8upn94tdvfPHrNx47N/6Fj5/7kSePxyM2Ebmeb5nG4lrmL/3SN9a28oYQPh+SQY/ZEPQfvjmXybv/7K8/bVvG2nbuL//yt964uWGZwZOS+lFBJmI2DWEIYVjlswsiolzBW9/JZ3JOcemDbjlKNFEYhEHtDZK+BiEhW8riKy72gg4W1gkOrkkm6mZvRIQ3a2aPW5lttr6WnfxyZibL5uuFob+UuHPEzI0YTrBuRPjHzOyoUbhaGJo08+ft1Ekz8yyPMYnisYZpi62X8yNvu/GE8I6a2YRwmQVVXa0rU1NpLls8mFMQVf7Gpqyk2tEnSbKCQRiEQW0kDEogmQURTw5HX7y28jf+xbP3N7KlEYquDQoSwZ0+L19fe/nG2j//j2/89IdO/+QHT89OxDdThZ//pW8srmWKM+MeokGfyTKNP/jenVzB++s/dunv/usXbixuFz32sYIkttPOzaWduyvpxbX0neXUnfup+dXM8kZmbSefL3hUnnNn4JsoDMJg/9M4YIPc9zQgIQ9Z1tHVwtrQymLrvRE3vNNWOiL8N53E205i0YuQoE3H+u307IjhrHjhYOHTdvq4mcmy+d3C2DEz+67Q5nEze8TML/mR8qaOmrmfjs+veOGTVjYh3Dk3/rIz7JDRSRqSyBaPr+ZmbyoluTRaVhqglyIrGOxcwqDqEgZVl6oY9ImFoH/1R2+9eG0luHOnOAqz27qNBpkoeJCzIYQQdOd+6ld+97X/8w/e+okPnLp2d/Pa/Fbl+USH69f1fEOIr7608NWXFoL0ih77VEHPYyL6H/7vF/OOV3koVSsGvonuWcKg6nJwDEqVFSTkIcj6Vt9+XS3hymUene8Ni/yk4Qribd/OsFncDonXCsPVawT3IuXZWPLCBvGDbJywMhftnaVcpLxMzPDO2ekhw50wCzHh2YKTwhXVHy1HU2m7NxpCxVvqmSq7VkEpWATXRhFr4ggGZcgKBmEQBqVKkkTxydPPXV0iJmFQ8TqR/RkMrnkxSBgmpXKFX/uztwPp+n6//HrMBgkWLFh43FEaB13BdN4hKu6lYi2Y2CcWHBQFTRQGYXBgDLKWBiEhW8ryDTBE5W7eauHyYKx2lIx3vDcKLLZ8yycxbDhx4QbHDYP4jJWJG+6mZ9/xYjb5l+3t41Z227cesFKjRiEqvNNW+pHQ1jdyE1zal2t+6Ou5yWuF+KyV+2Bk7bK9/WOxe3NOrBBcbyJPU2ktGyfrZRIkiIo/yy9Uk5U3dXEEgzJkBYMwCINSJVmWhhDCKH639cqgT+x5LARZljCF8MvXkvbJb/Ccps7T2NXgPqUhSIjiXnJ99jz2fPZLp19oojAIg4NkUKKsICEPSZYQtNvCWo7C7GlvpNm86cZzbJyx0ufs1LhZGDLcGTP3Xw7d+n8Pv/2Z2JJJfMTKT5v5EPkx4b0/snY5tBMS/pSZv2inYoYnBBExEW149nO5sefy41/OzFwtDI0azmOhTbs8Wa9UTaWFbDpZb3FMu9xmVJREojg8r4sjGJQhKxiEQRiUKsmyLE3OdgAGmVyfu9qyJPKgK1i+J0lXg32XMKi6hEFISG1lVTfgomyzro4wM7Ooc77b3sizseBE5pz4Q6Htz8WXztiZ6078g+G1s3Z6zo3d8yIh8t8fWpsw8led5JfT01/LThHxzybu/lBsZdhwHrG3fpAfDjY7ZeZ/NLp03kpcCu28K7SVZWPei3rB5YcNnyunbP746hJCA8ltoxpIGFRdwqDqEgZVlzCouoRB1SUMqi6Z20UhIfWV1DbafmEN6HpvMNEW27+8de6Z7KRJ/IHw2p+Pz18MpW448f+cnvl6diIk/PdH1yfMwg0n/mJ+ZNO3Nn37xfzYnBOfMPMfDK+Fhc9ETDRuFD4aXf355J0PRtZMwd/MTfyr7VNptqRpG7vLFk9NotKtniVJXPweEYpEuep/ejhqjNZalCUrVBAVrMRQQflyRgVRQZlzRgVRQRmyQgW7riDpWUFEEW3du+tov66eVA5tDZE2e8NlmnNiv5ma/XpufNRw4oa36dlLXviWG9vw7ZDwf3Nn9svGkbtudNGLeETE9JaT+Lc7x8eNwqofzvnGt7Pjc05sSLgkiJhYUM43l73wnBt3qg64crac6mirgRjardkoEG1oE1Jk1cNog8FD+lxUsFdRVFD1KCqoehQVVD2KCqoeRQVVj3Ldfw/rcxFFtN/RxjbfZt3dDnWq0Tjy0rBIuz3psnjTSV5zEiHBUeHt+JZHgokEUYGN7+bG6tbe9K1XCsPBe8x0043ddGOVTxaVz2Nu/8kytJwKbW9NYhJU/FeWqkSrGgR3u64S0erRPnmy6mEUFZQw566iqKCEOXcVRQUlzLmrKCooYc5dRVFBCXPuKjpIFZQoK0QRPbxo6c1d1tVtHKaIoD3tjZJkEnk2Nn3bZcFy1veAo02uiGHmqtd1IWWkIEHExEysiaM6CYOqSxhUXcKg6hIGVZcwqLqEQdVl2WCAJFlBQh6CrH2z0v6bL6zpSAwzBw672huQZdlwRUxxEVH7rsKy1PTlyqqHEgZVlzCouoRB1SUMqi5hUHUJg5CQkKpJahvtal0laTu2JEmNZJfNr4gRtUN3gQyeeM2kRrSoWB9HddHgBxeHIVmSrFBBVBAVlDlnVBAV7HtWqCAqiArKnDMqiCiinUSJqEYxt+spdddC6EGp55dkXaj/NZI/2mQgRgT/49q3WL0oUfHeLKmy6mGUiIUQRa/SZIUKdh5FBSXMGRWsjqKCEuaMClZHUUEJc0YFq6OooIQ5I4poD6J1gzJt161dVB9E0PGJutobiJZlsytiGsb7SmNdXF5C/mjgoXJjnhxZ9TDKVe9xQ1TOnFHB6ndRQQlzRgVrgqigfDmjgtXvooIS5owK1gRRQflyRhTR3kRr36qeI6nJuvrCzV7usjckqaAE0bZPTVKa4vedvh0ABlUHBlUHBlUHBlUHBlUHBlWnZLD+9y4AdKfLFq9nB6lMytvfPJSlfiAm2I+iccEqFImWWgazTFn1LFpn8NA+FxXsVRQV7FNWPYuign3KqmdRVLBPWfUsigr2KaueRVHBPmXVs2j737/kzBlRRHsTrT1q7dZTdKebvYFomZaPr+bSasGLaqlElEgwc/BSD0cN0RqD0mSFCqKCzQ1KkhUqiAqigjLnjAqighJkhQruoYKsZQURRbR1766Ci1eFtVy3fgUtKHf9hvd32RtyVFCGaJNbkwQRBfNu1UuBKKKIIooooogiiiiiiCKKKKKDHKVqdlmXNKb7vYFo8WXTyXqp7vqihilnFIiW/vJQGoWUI6seRst/WqEag1LnjApWR1FBCXNGBWuDqKB0OaOC1VFUUMKcUcHaICooXc6IItqTaPWFIFwrm61LulL02d3eQLQYbT5Zr1BfUm2blyQrGOxcEgwqLgkGFZcEg4pLgkHFJcGg4pJgEBJyAKTooKfoPBjT5d6ALNMwEFM1tl15T0FZfIOr/i9BVjDYuYRB1SUMqi5hUHUJg6pLGFRdDpJBibKChDwESTXXgPAuCze+oT61nb+LvQFZpvlkvYKISwM2wQvlZOkNZtbEEQzKkBUMwiAMSpUkDMIgDKorYVB1WWWwyWS9kJAaS6ZaBnCyXmKmqgnJayMy1Eh+2WKy3tJPpWUJliorGOxcloBBVWUJGFRVloBBVWUJGFRVloBBVWUJ7Q3KlRUk5CHIEkxdLKwhe9gbkAEtHl8tBAU/iUhNyUJwaaYgPRzBoAxZwSAMwqBUScIgDMKguhIGVZfaG4SEbNn4qULxkpA262pJTeevenvXvQFZkvVXxDARBQ9VKj9pSU1JB7ZlSSQMqi5hUHUJg6pLGFRdwqDqEgZVl9obhIRsJ0sIot17in6IksMu9wZkWTa5IqY8rFUe3FJRkiAKJgtiTRzBoAxZwSAMwqBUScIgDMKguhIGVZfaG4SEbNn4q64CKTf/ThbWCCYuzczbzd6ALP9s/vhqHSg2AC3bPRHBoPrAoOrAoOrAoOrAoOrAoOqUDLLGHgFoRk2L72CcRcMeUtXtu90bIKD546u1oNg69P1ugEHVgUHVgUHVgUHVgUHVgUHV0dcZAL1Ew36ioaVDp8XjqwUxU3FK39KcMmpJEoJLf4XQwxEMypAVDMIgDEqVJAzCIAyqK2FQdam9QUjIlo2fmGrgduuSjnBgmrveG5Al2ezx1YKIRPA/obgMXPY9DRiEQRiUKisYhEEY1EbCoOoSBlWX2huEhGwua2i3sJ5DMYJI7GVvQJZli8dXB/8tvaGiLI7PMROzHo5gUIasYBAGYVCqJGEQBmFQXQmDqkvtDUJCtpTll8UAd76wJgS9nqnrvQFZkk0n6xVVP5WW1M3CKkrqZmEVJXWzsIqSullYRUndLKyipG4WVlFSNwurKKmbhVWU1M3CKkrqZmEVJXWzsIqSullYRUndLKyipG4WhoTURDYbWemwp2jDfvYGJFGrx1c3eVM5RHnISRdHdcCg6sCg6sCg6sCg6sCg6sCg6mhvEIBdqbviod1C2tHY8TvaG6BIy8dXs/qy7kIpSbKCwc4lDKouYVB1OTAGWaqsUMHOJQyqLmFQdan9URQSsrmsHmvg3dfVkUrH73ZvQAY0DsQwEZGovYhKQVm8ZU2QNo5gUIasYBAGy8Cg6rLKoERZoYIwWAYGVZeDZFCirCAhD0dSxwvrPyjTzd6ALMtmk/VS6VF0ovKWclKw4GDyMF0cwaAMWcEgDMKgVEnCIAzCoLoSBlWX2huEhGwlufoaECpNW9ty3eqFdYGJqDRbb3d7A7IoW92aFIzVCEhISEhISEhISEhISEhIyIqsILpZWBf2szcgSVDjFTHMxEyCmIlEMMRFSkoSTMEYvS6OYFCGrGAQBmFQqiRhEAZhUF0Jg6pL7Q1CQrZs/MxUoXhdWJt1STsCb4L3sjcgA9nkiphgjEaoLoMXot9pHLTBvqeBCu7TYN/TQAX3abDvaaCC+zRIRMEUB5JkhQp2a7DvaaCC+zTY9zRQwX0aJNL2KAoJ2VrW0EFP0Q2mYDSh670BWZItbk1i5WVwqyqXRi0lyar3BssBObJCBTuXqKDqEhVUXVZVUKKsUMHOJfqg6hIVVF1qfxSFhGwp697YpafoCbd4LUuNpJfNJutlJkHEpcGt4IVqUnBwqRSzLo5gUIasYBAGYVCqJHtkkHU3qH0FYVBJCYOqS+2PopCQLWXVzThMXByS7GDhCl6B3GyT9yWFyXfqb0EqG+9qb0CWZJOBmOJyAlIVyXKkAblniQqqLlFBSMj+SvRB1SUqCAkJqZqso4uFmYg5u0JOutmGJMZ3mry5h70BSUTNB2I4+MGlO5iYSFRJdaLB5aCskaO6aMWgTFmhgqhgOYoKSpgzKogK9j0rVBAVLEdRQQlzRgURRXTXKFMNvMu6tQszF1LkpLl5WGLqJ+UNjmxd7w1EA9lsIIaIiKpWFrVSoWhNWJqsehgta6myQgU7j6KCqkdRQdWjqKDqUVRQ9SgqqHpU+woiimjzaAXefd36oQri5vcrqcTe9waigagfiLFTN2PL90l9hBDCNEzmiM++8g29CTCoOjCoOjCoOjCoOjCoOjCoOtobBKAV3ob5L/7ZlbBtZgvuvbVMbHmzzcJMIuNbXPvLudII3w2lrlupt4MHJ3W1N0CZ+oEYs7AeSt3oSyoHgdHyuVCaAIOqA4OqA4OqA4OqA4OqA4Oqo71BABrxib7z7bfLMtR+YWGJyGkWLe9EUQ/2zPyq7e4Y7FCXewOUwZETAAAAAAAAAAAA4JDAQAwAAAAAAAAAAADAIYGBGAAAAAAAAAAAAIBDAgMxAAAAAAAAAAAAAIcEBmIAAAAAAAAAAAAADgmNZm8GAAAAAAAAAFkJh8OJeCwcDq+urTmOy3t97HcymYhGIq7rbm3vTE1OuJ6XSqWy2VxvswUAHBwYiAEAAAAAAACACslE4vTpk7Mz067nXr9x8+atO0KIRDx++dIDU1MTlmk6jru4tHz9xtz29g4RGYYxMT527uyZ8fFRIcTOdurqW9fWNzYdx6ne7Injx979rofHx8f+9M++Pr+4mMvl95beU08+cfb0yfmFe9/41rOf+8ynXc998fsvv/raGz1wDgA4FDAQAwAAAAAAAABFJsbHH3v0oU9/6hNPPvHuTCb77379t27euhMOhd775ONf+JmfeuDCWduyPc9/6dUrv/obX7xy5Y18IZ9MxD/20Q9+9kc+deb0SRK0srL2O7//pa99/VuL95arL3t54MLZn/qJz544fuzOnfn1jc1WAzFCiOq1GuVnPv3J9z315De//dwL33/pC3/+p0zTcBz31dfeqFsSACAtGIgBAAAAAAAAgCI/9ImP/JWf/8LkxEQoZOcThWQyQURDQ8m/+9/9P45MTt65O7+1vX3h/NmPfuj983cXtra2b9+5e+b0qb/51/7y8PDw0tL9XC535vTJ/+5v/Y2V1bW19Y1Woy22bcVjMdM0Pc/LZLOhUChk20IIJg6HQ67rOY7DzLZth2w7XyjksrmC4wghotFILBbLZrMrq2vBpgSJcDg0MjJsWWah4GQzWcd1D29/AQC6BwMxAAAAAAAAAFAkmYin05mvf/NLP/G5HzVNk4hs20rE4+lU+tnrc1/+oz+5c3fhs5/51E//xGdPnz45fWSqUCj8yKc+EY/HX3r5yu/+/n/e2Nz6m7/wlx9+8NJjjz5y6/bdN996u+mnvO/pJz/0gacvX3zg6ltv/+L/9ks/+ec+80Mf/+jo6PDq6vqxY0eFEFffvLa5tf3+p95jGMatO3f//W///h/80Z+EbPuxRx4eGRleur9y6/adYFPhcPgv/uznf/bzP2HZ9sbm1i/9yj//3gs/qLsrCgAgFRiIAQAAAAAAAIAif/LVr//glSv5XP7TP/yxRDxBRK7r3Vta/p9+8R/mc/mNzc0L58+9/6n3hEOha29fn19YTMTj586esS3rzWtvv3NjrlAoXHnt6sUHzp86cXxqcqJxIMa2zAvnz77rkYdOnz75zvW5f/trv5nOZIaSyYmJsfGxMSKxs5Oanp56/N2P3r+/evPWnYcevHTpgQvnz54eGkr6vv/YYw+Pjgxfef3qtbevBxuMRiPrGxupVPrkiePDQ0Pve+o991dWy1EAgITg8dUAAAAAAAAAUOTu/OKrV15fvr/ieX7wDjNnc7k3rr518/bty5ce+Jmf/vGZmenX33jr+y+9cu/esm3bw8NDQhhbW9vpdKZQcDY2Nn3fTybj0Wi0cfvhcPhjH/ng5csPvHXtnd/84u9effOa4zjCMIQwlpbv/8cv/eG/+v/92p0785ZpLd5b+tXf/O1rb19n5rHR0dGREduyLj1wIZlMLC/fn7t1O9hgoVB4/oUf/MZv/c6z333eZ//kieOTkxOHt78AAN2DK2IAAAAAAAAAoIjneZ7X5H3LNN//vid/4nOfefdjj75zfe53fu9LV9+8ls5kXNdNp1LMfiIRj0YijusMDSUNYaTSmVyuySOlLcs6f+4MEaXT6fWNDdetfNj6xsa3n/ve3bsLn/mRH5o9OrN4b+n7P3jlR374EydPHg+F7EgknE6bx2aPmoa5ubW9vb0TmQwTUS6Xvz5387svfH9iYvyp9z4RjUbDodBB7R3QJYL8sLvJQqMLIJhNPyfI73ceaoOBGAAAAAAAAABoRzgUetejD/3FL/zM4489sr6x9eqV19+5cdOyrXg8tr2TevOtdx588NLFC+evP3hzZyd1+dIDlm3dvHVn+f5K46Zc17szPz81MXH50sWPffgDN+ZupVKpIMTMrut6nkcc4BOxz0zMRGQaZjQaHRkZTqXTqXS6vEHP93yffc/P5fPEJAQJIQ5nt4BdEexHnSbNAAw4GIgBAAAAAAAAgBYwCSFGR4b/x7/3t0+fPGnblmnuTE5O/PzP/cz1G3PffvZ7t2/Pf+e55z/+sQ89/tij0Uhkc2vriXc/msvlX7/65vz8YuP2MtnMb/3273/8ox98+MHL73/6qVeuvPHsd5+vfFrrx09Ho5Hh4WQoFLp56/ba2sZBeAUAHA4YiAEAAAAAAACAJnBwKYppxuKxsdHRUMgmoiNTk5/65MeIaO782eXlldffeOuVK69/6ctf+bEf/eHH3vUwM6czmd/8rd979crr1detlPF9Xt/Y/K3/8B+3P5362Ic/8N//rb9x9a1rRnANCzOxz+w3HY0ZGxu9fOlCKGRfv3Hz3r2lA7QNADhgxC/8nX9QrW9ef+vm9Wv9ygYAAAAAAAAA+o5lWWdOnzQNc2V1bW19PRSyT504YVlm9TL5QmFtbX1jc8swjPGx0dGRkenpqXAodHd+YW19Y2tru1D7DOnhoaHx8VHbtpeW7vvsDw8NDQ0lHce5dfvu2OjI0FDScdylpeWC4xybPRqNRra3d+6vrM5MT8Xj8VQqfXTmyF/7qz//5BPv/of/33/2x3/6tY3NrSBJIcTq6tr2TmoomZicnMhmc+sbGzs7qcPdYQCALsAVMQAAAAAAAABQg+u6b79zoyzz+cK1d1o+ENr3/ZXVtdXVtbvzC6ZpNr0Qhoi2tre3trfLcmcnRQvF18v3V6onlLlzd778en7hXvBi9ujM7NFpx3Xur6wG4yx1Sa6tb6yt45YlABQAAzEAAAAAAAAAsF+YKNvsMUm94t7S8u/8/n+2bfv6jZtu0wc7AQAUAQMxAAAAAAAAACA7d+cX/u9f/ff9zgIA0AM0ep45AAAAAAAAAAAAgNxgIAYAAAAAAAAAAADgkMBADAAAAAAAAAAAAMAhgYEYAAAAAAAAAAAAgEMCAzEAAAAAAAAAAAAAhwQGYgAAAAAAAAAAAAAOCWt9daVap9MpPJS+t4h+J9ArDCEM07Qs0zRNwzANwzCEKNpj8pl93/d9z/M81/V8z/OZ+5wxAHoxsH1QBhuGYQwPjxpGR3+98NlP7Wyz7x90VgAcAsIwEskhQ3TW+H1/a2vDl6Dx4+wLANATBrYPamJDYqxvfO2P+52D5lgqX3UkhDBK2OFwPBEbHh5OJpOxaCwSCdu2bZgGEfme7zhOLpfPZDM7OztbW1vpVNrN5/0SrMshCYBDBn2QiNz+/05HkWj04ceejESjnSycz+e+/9w38/ncQWcFwCEQskOPvPu94XCkk4Vz2ewzf/aHuWz2oLPaFZx9qX7kB6CPoA+SHGdfemP1OwEgL7ZtDw0PHTt2bGZ6eurIkZHh4XAkLIRhGEIIQSRE1d+bmImImdn3mdnP5/KbW1v3l5fvLS3Nz89vb207jtM3JwCoCfogAAAMGjjyA9Bf0AfB4YCBGFCPaZrT00eOHTs2Ozs7Pj4ejoTD4XAoFLIsq8PL8okoEonEE/HJyYlz58/lc/m1tbX5hYX5+fnlpWUP974B0Bb0QQAAGDRw5Aegv6APgkMGAzGyIIQwTSuRHBIdd/WeE41GhoeHR8dGJ8YnRkZGhoaGItHipciOx45XO6DLzEzBFXeiNEBct0Fh2pGYHYklwtF4YmhkemZ2dW11Y31ja2srm+3ZRfuGIcLh8NGZGcs097mpfKGwubm5vbPj+wpfSQj2hgwNSdE+2C3s+6mdbc9zlb5kFwCgATj72jMyfGkCDZChISnaB7sFZ1+ygYEYiTAt6/jps7Yd6lcC0WhkaGh4eHgoHAoLIVKZQipTaLVwcAiqPgyJtlPjGVZkdPxILDkyPLq9vd3bUwEjEY994qMfiEY6uoO9DWvrG6+89ubK6hoGrQcQGRqSon2wWxyn8PbV1zzP7VcCAABQBmdfe0OGL02gATI0JEX7YLe4TuEazr5kAgMxssDMgmhm9kQk0tFkkAdHJudmcgfYRe1wbHwy1tttJhKx9z313kRiv5u9M39veT0ViiZleOIDOHwkaUgq9sGuyGWz77z5Gv4gAwDoO8wsBM0cPdHhVNwHh4pHfkm+NIHqSNKQVOyDXZHLZd++irMvicBADNACpmw+b5r7va44Xyjg8DTQoCEBAAAAHYIvTdAT0JDAQIKBGKA8QgjP95974WXb2m97zmSyjuMS4SA+iKAhAQAAAB2CL03QE9CQwMCCgRhVKRTyN69fc/FENCISJIR4/ZXvN0yV1TW+z47r+r6PY/gggoa0DyzbPn3ugVAo3O9EAADgAMHZVwV8aYKegIa0D3D2pTQYiFEVZt5YXy3k+zbhkzwYwghHwlOnT1n7HkrP5XKrq2ubm5u4S3kAQUPaD6Fw5BRf6HcWAABwsODsqwy+NEFPQEPaDzj7UhoMxCiM5zj7+ZuMECIUDtt2/8dQHSdfyOf3fFenECIWi/7QJz+WTCT3mcndu/N/+mdf9VwX8/YPIIffkLTpg0RkGvt96iQAACgBzr4CcPYFegLOvnD2NbBgIGZwEUIMDY2MTkz1OxHaWL2/tnp/z4chZjZN473vec/4+Ng+M7ly5bWvfvWZ/V8bCVTk8BuSNn0QAABAh2hz5O/xl+bXnsHJ12By+A1Jmz4IVAcDMYOL7/uJoeFjJ073OxFyCvmV+0t7Xl0QEdP6+jrzfi9E3NreZvZxPBxMBBEfbkPSpg8CAADoEG2O/D0++/J9nHwNJoffkLTpg0B1MBAD9kDLoVshKDiiHiaGaXqe91u//TuhUGifm9rZ2cnl85hufTAxTNNXpiHJ1QcBAAAcPHId+XH2BXqCUg1Jrj4IVAcDMaALPM/NZjJbG2s721uZTKqQy7muQ0SWZYcikVgskRwaHh4dj8Zipnl4TcvzvO2dneeff1Hs+54i3/cdx/G8QZniC1SjREOSsw8CAAA4OOQ88ivxpQnkR4mGJGcfBKqDtgI6olDIb2+ur6+ubG2uO4W84zjBVFjBZYRCGGY6tbO1ub66bIfCwyNjYxOTQyNjh/M0NSGEbVvHjs3uf7r1bDa7vHw/l8vhds0BRPKGJHMfBAAAcBDIfOSX/EsTqILkDUnmPghUBwMxYBd8309tb63cX9xcX0vvbOdy2cZlmH3X9V3XyeeyRJRNp3a2N0fGxienjiaGhg3DOOgkI5HIj3/ux5LJxD63c/v2nT/8w68UCnnPw6nAICJnQ1KiDwIAAOghShz55fzSBMohZ0NSog8CpcFADGiH6zqp7a3F+Tury4tND0BNyeWyuVw2vbOdz+WPHjuRGBq2LPvgkmRmy7KefM8T+59ufSiZ/NrXvrH/ayOBisjZkJTogwAAAHqIEkf+Hn9pPvMNgSk2BhI5G5ISfRCoDgZiQEs8193Z2rx7e25lacHzvG5Xz+Wy9+Zvua5z/OSZoeFRc98XHLZCCEFMKysrjuPsc1MbG5tEjNniBhMJG1KpD95YWVrcRx8sHD959kD7IAAAgF4xoGdfuClpUJGwIeHsCxwOaBmgOcy8s725ePf20sKdPW/E87ylhTumYQohhkfHD+hKE8MwPN//0n/+g3B4vzdkbm9vuy6uix1QZGtIVX3w7p434nne0sJd07AOtA8CAADoCTj7AoOGbA0JZ1/g0MBADGhOPp9dXlpYWtz7eUCZpcU7VsiOxGKRSGz/W2vE87zt7e1vfPPb+z/K+T57nreHwW+gAbI1JIX6IAAAgJ6g0JFfti9NoCiyNSSF+iBQHQzEgOasr9zf2lhvdSwbHhk5duz47LHjwyPDRHTn9u3Uzs7Ozvad27cbF/Y8b2tjfX3l/tHjpw4iVSGEZZlHZ6ZN09znpnK5/Oramu/7mLd/AJGtISnUBwEAAPQEhY78sn1pAkWRrSEp1AeB6mAgBtTDzE6hsL56P72z3Ri1bfvi5Qdnjh6dmJgcHhmJRCJElEgk8/n8xsY6kViYn/c8t26t9M72+ur9iakZOxTq+eV5zByNRj//+Z9MJpL73NSt27f/4A++srK6ij/LDCDyNCTl+iAAAIB9otyRX54vTaA08jQk5fogUB0MxIB6mP2d7c10asdxCnWhcCQyM3P04UceHRsft+3KNOAjo6NElBwasiwrnkjcuXUrnU5Vr+g4hXRqZ2d7c3R8Qoj9Dng3YlnWE48/vv/p1hOJ+Fe/+nUcJwcWSRqSin0QAADAflDxyN/LL82vfR0nXwOLJA1JxT4IlAYDMaAe3/c3N9YKhXzd+5FIZObo0QcffnR8YsJqNgF4LBY7c/bc2Nh4Lpe9ezvnujWjwoVCfnNjbXh0zDB6fBgSQggSy8vL+Xx9zt2ytr7Rk5SAisjTkJTrgwAAAPaJckd+eb40gdLI05Da98GH5OuDQHUwEAPqYZ93tjZdt/4ZclNHph98+JHzFy60WdcwjLHx8aNHZ7c2NtfX16pDruvsbG2y3/u7fw3DYOI/+dM/2/9065ubW57n4g7lwUSehqRcHwQAALBPlDvy9/hL03Xx5TSYyNOQ2vfBc/L1QaA6GIgB9TD72Uzac+vvrkwkEqOjHV00ePrM2fX19brDkOd62Uya2e9ZouUte976+sYffeVP93/vJTNjrriBRZ6GpFwfBAAAsE+UO/LL86UJlEaehqRcHwSqg4EYUA8zOU7B9xsOQ8lkcCfkrgjDaDyY+r7nOIUD+pJlZkzwBvaPJA2pJ33QONw+CAAAYD/g7AsMLJI0JBX7IFAaDMSoim3ZFy4/ss/DViI51OxtbjqWbJhm0xsjG0kmk7FotNl2faImW548cjQaS3SyZQA0o3UfbPKXk676YLR5H2x+IrD/Pmiapm3Zuy8HAAAqc5BnX9T8yG8YvTj7agLOvsDAcnBnX4fcB3H2pTQYiFEVwzQnj8wcyKaFME1TCFH3O1shl8tkMrFYbNcNpHZ2stlsw1aFaVrU7LLDRHKo1UkJAIOIEKZpHUwfNKnZlb/ogwAA0AkHefZFzY/8+Xwvzr6aLI8jPwA1HODZF/ogaILR7wSAdAgSoXCkcWbvjY2N+0tLnWxhdWVle3ur7k3DMEPhiGh6HAIAVIE+CAAAgwaO/AD0F/RBcMjgihi5cJ2CY+7r2WaGYZimaZY24nme53nN7gciCiaSMOoH44QhYvFEJp3yvJqnr63cX7516+axEyfaXJ7HzLlcLpPJOIX6KcdNy4rFE8JochjyfZ/9FlNYCaq343o+5rsCEoM+uCuuW2i1QwAA4LBhct2C4+DsqzobnH0BxUAf3BXXKexnddBzMBAjC0IIJr5/b9Gy93WnXzKZHB8fH04mA7m+vrG1sdFqgqhoLB6Lx+veNIQxNDyytbFWyOeq30+lUkv37t1fXp46cqTVkchxnKuvv/baq69ubKzXhWzbHhoeMUSTi7By2Ww2k266QSFobGx0eKRoZ2N9fWtjPZVKNfcDgASgD+6K6zhM3Hj1LwAAHDI4+2q6QZx9AeVAH9wVnH3JBgZiZIGZC/n822+9vs9nt506derokdGjR8aCba7evzd/51arhY/MzDYehoRhjIxNLi3OE+3UhVbuL//ZH3/l8kMPPXDx0tDwcF00n8/fW1y88uor29vbjZ9lh8IjY5OiYfiZiHa2N5fvLbRKcmQoOjM1GkxCntpcXV68fefOnVYLA9B30Ad3hZmcQh7nAQCAvoOzr1ZJ4uwLqAX64K7g7Es2MBAjEcxcNwS7B3zPNQ3Dtkwi8jyPfc9pfR2a1/CENiIyDCMeT4yMjuWymVw2Ux1yXXdzc+P1K696njd77NjwyGgikdjc3GTfX11dmb97Z3lpeWd72294mkAkGhsZHYvHE43XAVLpuW6tkmTfMw0RXJtnGsL33Hxuv3sJgINDxT7oeeiDAIABpQ9nX80eutSHIz/OvoBGKHn2hT442GAgRj9E+Qn2zLS3QU/TssYnj6RTqbrDEBH5vr+5uXntrTeX7t2LxeORSCSTTvvMO9vbGxvr2Uz98gHJoZHxySNmZ89+q4O58sxdIQRhsisgN0Jo2QeLr9EHAQCgkdoj/x7/5Czfkb9y9iX2eckQAAeMpn2w+Bp9UEswEKMfXPXFSXvutEPDo2MTk5n0TjpVf3keEa2vra2vrXW4qXgiOTYxOTQ8urdM6g6shEk+gdwwa9kHi6/RBwEAoJHaI//ef2WS7Mhf/WstjvxAajTtg8XX6INagsdX64bn+W7pujjDMAxjj0ciOxSemJqemT0RjkT3fCwTQoQj0ZnZExNT03YovLctGIYoX87neZ7nYdJ+IDUH0Acj++uDEfRBAAA4UHD2BUB/8X2cfQHFwECMbnieV35wmhDCNE2r9fOw2x9d4omh6dkTsydO2aHQHo5EQgg7FJo9cWp69kQ8MdTt6gGWaZqmWf70QsFpemc1APLQVR9sT7EPHj+9rz54/DT6IAAAHCi9P/Lj7AuAbnBdnH0BxcCtSbpRcAq5qjnnbNsOhUOO6+5ta9FY/MSpc6FQ5O6tG+lUk5nA2xCLJ4+fOjt99NjeRoIDQuGQXfVEyVw+V2g9qRUAMtD7Pnj6XCiMPggAAPKCsy8A+gvOvoByYCBGN/L5fKZqvqhQKBSNRtPp5jNI7YoQwg6Fjxw9Fo3F11eX11fv72xv7bpWcmh4bGJqbOLI0MioHQrvZ3KpaDQaCoXKMpvN5PP5PW8NgEMAfRAAAAYNHPkB6C/og0A5MBCjG7lsLp1Ol2UkEo7HYqvU6bRSjQghwuHI2PhkNBYbHh3f2drMpFPZTDqfzzlOIXhOm2Gath0KhyPRWDwWTySHRxLJoWg0vrdJwquJx2KRSGU4OZVK57J4chuQGvRBAAAYNHDkB6C/oA8C5cBAjG7k8/l0Ku04jmVZQohoJJpIJPa/WdOyEsnhWDw5MjqRSe/kspl8Puc6xfsVTdO0bDscjkSisVg8GQqHy5NL7ZNEIhGNRImImV3XzWQyhQIuzANSgz4IAACDBo78APQX9EGgHBiI0Q3P8zLZzNbW9tjYqBAiFosODyWFED155plhGJFoNBKN7n9TnSCEGB5KxmLFw9DW1nYul/N9zBkOpAZ9EAAABg0c+QHoL+iDQDnw1CQNyedyy0tLwUhtNBoZHh4Kh/d1m2JfEEKEw+Hh4aFoNEJEnuctLy3lc7gqDygA+iAAAAwaOPID0F/QB4FaYCBGQ7LZ3MLiYvkhZ5FIePrIlNmjK+UODcMwjhyZCpduj/Q8b2FxMYvbI4EKoA8CAMCggSM/AP0FfRCoBW5N0pBMJjN/927VYShydGZ68d4S1T5/XgiRz+W2NtZbbYeZXc91CoX9XNQnhLBDIcu02gxI53O5xksHTdOcnZmORiKB9Dxv/u7d6unQAZCWzvtgQY4+WMijDwIAwL7o4sifl+PIj7MvoBfqnX2hDw42GIjRENd1Nze3lu4tzR6bjUQikUh4enoqmUxsbm55tUeine2tXLtL3djzPCefT6dSjlPgLm9NFIZh2aFEImGHw6ZpErU8DDmF+uexmaaZTCSmp6eCCcNzudzSvaXNzS3XdbvKAYC+gD4IAACDBo78APQX9EGgFhiI0RBmzufzc3NzI6MjkUjENM1EIj4zfSSXy6XTmerFCoV8oeEQULcpz/Nc18llM/lcznWdTsaGhRCWZYcjkagQ+ULe9dxu78+MRMIzM0cSibhpmkSUTqdvzM3l8/meTLgFwEGDPggAAIMGjvwA9Bf0QaAWGIjRE8/z5uZunjlzZnh42LIs0zRPnjy+vr6Ry+XrhoTbI4SwLCsxNGSHQtlMOjgS+Z7n+X7j8LAwDNMwDNMsHoNi8XDpsrquME1jeGjo5MnjwTHIdd3Njc2bcze7yhyA/oI+CAAAgwaO/AD0F/RBoBAYiNETz/OWlpYW7y2OT4yPjIyYpjkzfWRhcnJnJ7WTSu1hg+FIJByJuK6by2YLuVyhkPc8l30mCgZohTCEaVqhUDgUiUSiUcvae9OKRaNTkxMz00cCmUqlFu8tLi0t7XmDABw+6IODjBAiEo0ZptnvRADoAaGQeo8d6Rc48gPQX9AHgUJgIEZnbs7dmpycHBkZCeTx47PbO9t7OwwFWJaVSCYpmSQi9oNxYZ+IDMMwTVP0aFryycmJ48ePleXS0tLNuVs92TIAhwz64GBi26GLD72Lubu7ygGQEyEM2w71OwuVwJEfgP6CPgiUAAMxOjM/Pz91ZOrIkenR0REimpgYO358dieVXllZ3f/GhWGYQpT/4NurP5dNTk4cPz47MTEWyI2NjVu3bs/Pz/dk4wAcMuiDg4kQIhqL9zsLAHoGrojpChz5Aegv6INACTAQozOO48zfnZ+cnHj88ceJyDTNmenpXK6ws5PqybRPvT0zE0KEw+Ezp0/NTE+bpUv65+bm5u/OO47Tww8C4NBAHxxYjB79fQwAoBw48gPQX9AHgRLgTFFz1tbWbly/sbi4GMzzFIvFjh6dPn3qhCXf5AWWaZ4+deLo0elYLEZEnuctLi7euH5jbW2t36kBsHfQBwEAYNDAkR+A/oI+COQHAzGak8vlFhYWX3nllZ2dHc/zDEMMJZPnz5+dmZkOh8P9zq5COByemZk+f/7sUDJpGMLzvJ2dnVdeeWVhYTGXy/U7OwD2DvogAAAMGjjyA9Bf0AeB/ODWJP3Z3t5+/bU3pqdnzp8/n0wmbNsaHxt96KFL9AYtL93PFwr9TpDCodCRI5MPPXhpfGw0uCQvk8nMzd18/bU3stlsv7MDYL+gD2qA7/sbG2vhjERnbwBISD6f9xue7TqY4MgPQH9BHwSSg4GYgSBfyD///PNDQ0PRaMSyLNM0j85MM7NpmHfuzvf36fSmaR49OnPx4vmjM9PBO67rLi/ff/755/OFfB8TA6CHoA+qTiGf/+63v97vLAAAKoEjPwD9BX0QyAwGYgYC3/NXV1aff/553/cuXLgQvDl9ZMoyzXA49Na1d/qY2/lzZ86fOzMxMV5+Z25u7sUXv7+6soq/qgFtQB8EAIBBA0d+APoL+iCQGQzEDAq+78/fnbcti31+4OIDRGSa5tjY2MWLVjwee+f6XDqdOcyBYdM04/HY+XNnjh8/Njw0VJ4k/Npb11599dX5u/M4BgHNQB8EAIBBA0d+APoL+iCQFgzEDBC5XO7OnTvMzMTnzp2zLMu2rdGR4VDITsQTd+7evX9/NZ3JHEIm8VhsamrixPHjR6Yn47FYcAxyXff69euvvvLq3bt3MT0V0BL0QQAAGDRw5Aegv6APAjnBQMxgkU5nbt++47qu7/snT56Mx+OmaQ4lk7FoLBaPJpPJpeX7W5tbBcdh5p5/uhAiZNvDI8PTR6ZmZ2eOTE1ZlllKLH379u2XX3p5YWER01MBjUEfBACAQQNHfgD6C/ogkBAMxAwc2Wz25s1buXw+n8+fPHkymUzatm1Z5uzRmeGhofGx0fmFxbX1jUwmWygUenV1nGEYoVAoFouOj40dm505cmQqkYgHIcdxd3a2b9++/dJLL99bvNffebMAOATQBwEAYNDAkR+A/oI+CGRDTJ241O8cNMcy+p1BC0ZGRy5duvTgg5cnJydt2xZCBO+7rnd3fuHu3fmV1bVMJut5nud5exseFkKYpmmaZiwWnZwYP3782PFjs+UxYGZ2HGdlZfWNN9548803Nzc2e2UNACVAH+wQF7dLAwC6BGdfqh/5ATgg0Ac7BGdfBw0GYg4caU8FhBCGYRyZPvLkk++5fPmybdvlkO8zs7+1tb20fH/x3tLS0v18Pt/tkUgIEQ6Hp6enjs5MTx+ZGh4eEsIwDFFewHGcq1evvvDCi8tLy77vH8SlgADIDPpgh+BUAADQLTj7Uv3ID8ABgT7YITj7OmgwEHPgSHsqEGDb1tDQ0MmTJx+4+MDs7Gw8Hi+HPM9zHNdxHMdxNre2t7a2t7d3Uql0JpvJ5fKO41RftmcYhm3bkUg4Fo0lEvGhoeTw8NDI8JBdxCrPCk5E6XR6YWHx2ltv3b59e3t723HcQ/UMgEygD+4KTgUAAN2Csy/Vj/wAHCjog7uCs6+DBgMxB47kpwJEJISIxWJjY6Ozs7MnT52cnZ1NJBLl6/QCCoVCPl8oFAoFx3Fd13M9z/M83w+ORIZhmIZhmqZpmZZlhWw7FAqFw6FQKFS9EWZOpVILCwu3b91eWFhYX9/IZDLSDgMDcGigD7YHpwIAgG7B2VcZRY/8ABw06IPtwdnXQYOBmANH/lOBMolEYnJqcvrIkemZmYnx8ZHRkVgs1mphDp4Cxz4RCWEIQXVHrmoymczm5uba6tq9e/eWlpdX7q+kUqkD8QCAyqAPNgWnAgCAbsHZFyl+5Afg0EAfbArOvg4aDMQcOAqdCgSYpjk5OTkzMz0zMzM+Ph6NxWLRaCQSsUO2YXRqxvd9p+DkcrlMNpvNZNbW1u4t3bu3uLSysoJZwQFoD/pgHTgVAAB0C86+VD/yA3DIoA/WgbOvg+b/DzbYT5xy7capAAAAAElFTkSuQmCC",
    "data:image/png;base64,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"
  ].map(src=>{
    const img=new Image();
    img.onload=()=>{ if(activeTool==="train") updatePreview(); };
    img.src=src;
    return img;
  });

  function railway(canvas, config, preview) {
    let c = canvas.getContext("2d");
    const ink = "#102f44", teal = "#007b78", gold = "#ffbd45", white = "#fff";
    const box = (x,y,w,h,color) => {
      c.fillStyle = color;
      c.fillRect(x,y,w,h);
    };
    function label(text,x,y,size,color=ink,width=180,align="left") {
      c.fillStyle = color;
      c.font = `bold ${size}px sans-serif`;
      c.textAlign = align;
      c.fillText(text,x,y,width);
    }
    function line(x,y,u,v,dash=false) {
      c.strokeStyle = ink;
      c.lineWidth = .22;
      c.setLineDash(dash ? [1.5,1] : []);
      c.beginPath();
      c.moveTo(x,y);
      c.lineTo(u,v);
      c.stroke();
      c.setLineDash([]);
    }
    function outline(x,y,w,h) {
      c.strokeStyle = ink;
      c.lineWidth = .25;
      c.strokeRect(x,y,w,h);
    }
    const name = config.stationName.toUpperCase();
    function sign() {
      box(0,0,80,22,white);
      box(1,1,78,5,teal);
      label(config.stationSubtitle.toUpperCase(),40,4.7,3,white,74,"center");
      label(name,40,17.5,9,ink,75,"center");
      box(1,20,78,1,gold);
    }
    function base() {
      box(0,0,180,68,"#dbe7df");
      box(10,2,160,26,"#88a59b");
      box(0,31,180,34,"#a3b4b7");
      for (let x=1;x<180;x+=4) box(x,39,1.7,18,"#655452");
      for (const y of [42.7,52.5]) {
        box(0,y,180,.8,ink);
        box(0,y+.25,180,.2,white);
      }
      for (const x of [34.96875,145.03125]) box(x-.2,35,.4,26,white);
    }
    function deck() {
      box(0,0,160,26,"#f1ede2");
      for(let x=8;x<160;x+=8) box(x,0,.14,26,"#c4c1ba");
      box(0,21,160,2,gold);
      for(let x=1;x<160;x+=3) box(x,24,2,.7,ink);
      box(6,5,14,12,teal);
      label("01",13,14,8,white,12,"center");
      label("FIRST STOP",154,13,4,ink,26,"right");
    }
    c.save();
    if (preview) {
      c.scale(canvas.width/210,canvas.height/132);
      box(0,0,210,132,"#faf5e9");
      label("FOLDFLEET    /    FIRST STOP",9,12,4,teal);
      label("DIGITAL PREVIEW",201,12,4,ink,60,"right");
      label(name,201,20,5,ink,74,"right");
      // Millimetres. One pinhole camera for every face, including rails.
      const az = 41*Math.PI/180, el = 23*Math.PI/180;
      function project(x,y,z) {
        x -= 90;
        y -= 34;
        z -= 12;
        const depth = x*Math.sin(az)+y*Math.cos(az);
        const k = 284/(275-depth*Math.cos(el)-z*Math.sin(el));
        return [95+k*(x*Math.cos(az)-y*Math.sin(az)),
                59+k*(depth*Math.sin(el)-z*Math.cos(el))];
      }
      // Subdivide large faces to keep local affine error below one pixel.
      function face(img,origin,u,v) {
        const nx = Math.ceil(Math.hypot(...u)/4), ny = Math.ceil(Math.hypot(...v)/4);
        const point = (i,j) => project(...origin.map((a,n)=>a+i*u[n]/nx+j*v[n]/ny));
        const w = img.width/nx, h = img.height/ny;
        for(let j=0;j<ny;j++) for(let i=0;i<nx;i++) {
          const [x,y]=point(i,j), [a,b]=point(i+1,j), [d,e]=point(i,j+1);
          c.save();
          c.transform(a-x,b-y,d-x,e-y,x,y);
          c.drawImage(img,i*w,j*h,w,h,0,0,1.025,1.035);
          c.restore();
        }
      }
      function panel(w,h,paint) {
        const sheet=document.createElement("canvas");
        sheet.width=w*10;
        sheet.height=h*10;
        const ctx=c;
        c=sheet.getContext("2d");
        c.scale(10,10);
        paint();
        c=ctx;
        return sheet;
      }
      face(panel(180,68,()=>{
        base();
        box(10,28,160,3,"#758f87");
        box(35,39,111,21,"rgba(15,32,48,.33)");
      }),[0,0,0],[180,0,0],[0,68,0]);
      face(panel(160,8,()=>{
        box(0,0,160,8,"#95c9c4");
        for(let x=2;x<160;x+=8) box(x,1,4,6,teal);
      }),[10,28,8],[160,0,0],[0,0,-8]);
      face(panel(160,26,deck),[10,2,8],[160,0,0],[0,26,0]);
      const rise=Math.sqrt(22**2-4**2);
      face(panel(80,22,sign),[14,9,8+rise],[80,0,0],[0,4,-rise]);
      const start=34.96875, length=[110.0625,0,0];
      if (skins.every(img=>img.naturalWidth)) {
        face(skins[0],[start,40.4625,25],length,[0,15.075,0]);
        face(skins[1],[start,55.5375,25],length,[0,2.15,-4.3]);
        face(skins[2],[start,57.6875,20.7],length,[0,0,-20.7]);
        face(skins[3],[145.03125,57.6875,25],[0,-19.375,0],[0,0,-25]);
      }
      label("1:160    /    9 mm gauge    /    Static display    /    Assembly untested",9,127,4.2,ink,193);
      c.restore();
      return;
    }
    c.scale(canvas.width/config.paper.mmW,canvas.height/config.paper.mmH);
    box(0,0,216,297,white);
    c.translate((config.paper.mmW-180)/2,0);
    label("FIRST STOP    /    STATION SCENE",0,18,6);
    label("100%   /   30 mm",165,13,3,ink,30,"center");
    line(150,17,180,17);
    for(const x of [150,180]) line(x,15,x,19);
    label("01    BASE    /    9 mm between inner rail edges    /    Cut only the outside border of each piece.",0,27,3.4);
    c.save();
    c.translate(0,31);
    base();
    outline(0,0,180,68);
    label("PLATFORM   /   02",90,17,4,white,150,"center");
    c.restore();
    label("02    PLATFORM    /    Fold both sides down, then turn the feet inward. Tape feet to the green area.",0,109,3.4);
    c.save();
    c.translate(10,126);
    deck();
    for(const y of [-8,26]) {
      box(0,y,160,8,"#95c9c4");
      for(let x=2;x<160;x+=8) box(x,y+1,4,6,teal);
    }
    outline(0,-14,160,54);
    for(const y of [-8,0,26,34]) line(0,y,160,y,true);
    c.restore();
    label("03    SIGN    /    Fold the ridge and feet. Overlap the two feet fully and tape together.",0,175,3.4);
    c.save();
    c.translate(0,210);
    sign();
    c.rotate(Math.PI);
    c.translate(-80,0);
    sign();
    c.restore();
    outline(0,180,80,60);
    for(const y of [188,210,232]) line(0,y,80,y,true);
    label("END VIEW    /    DASHES = FOLDS",90,188,3.5,teal);
    line(100,218,104,196);
    line(104,196,108,218);
    box(91,218,26,8,teal);
    box(112,217,3,1,gold);
    box(127.3125,201,19.375,25,ink);
    label("TRAIN",136.5,215,3,white,17,"center");
    line(88,226,166,226);
    label("Yellow edge toward the rails.",90,233,3.4);
    label("Center the cab and tail at the white marks.",90,239,3.4);
    label("Print at Actual Size with Fit off. Check the line above before cutting. Adult help with scissors.",0,250,3.4);
    label("Use page 1 of First Stop v3 from Gumroad or Whop for the locomotive. Skip its spare sign.",0,256,3.4);
    label("FoldFleet    /    1:160    /    Static display    /    Assembly untested    /    Personal use only",0,265,3.3,teal);
    c.restore();
  }

  function renderActiveSheet(canvas, config, forPdf = false) {
    if (config.tool === "carrier") return renderCarrier(canvas, config, forPdf);
    if (config.tool === "schoolbus") return renderSchoolBus(canvas, config);
    if (config.tool === "winter") {
      renderWinterSheet(canvas, config);
    } else if (config.tool === "train") {
      if (config.scene) railway(canvas, config, false);
      else renderTrainStationSheet(canvas, config);
    } else {
      renderBusActivitySheet(canvas, config);
    }
  }

  /**
   * Zero-dependency pure PDF 1.4 generator embedding a 300 DPI JPEG canvas image
   * at exact physical US Letter (612x792 pt) or A4 (595.28x841.89 pt) dimensions.
   */
  function canvasToPdfBlob(canvas, { paper, tool }) {
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    const base64 = dataUrl.split(",")[1];
    const binaryStr = atob(base64);
    const imgBytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) {
      imgBytes[i] = binaryStr.charCodeAt(i);
    }

    const encoder = new TextEncoder();
    const chunks = [];
    let offset = 0;
    const offsets = [0];

    function pushStr(str) {
      const bytes = encoder.encode(str);
      chunks.push(bytes);
      offset += bytes.length;
    }

    function pushBytes(bytes) {
      chunks.push(bytes);
      offset += bytes.length;
    }

    function startObj(num) {
      offsets[num] = offset;
      pushStr(`${num} 0 obj\n`);
    }

    const pw = paper.ptW.toFixed(2);
    const ph = paper.ptH.toFixed(2);
    const contentStream = `q\n${pw} 0 0 ${ph} 0 0 cm\n/Im0 Do\nQ\n` + (tool === "carrier" ? pdfRuler(paper) : "");

    pushStr("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

    startObj(1);
    pushStr("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    startObj(2);
    pushStr("<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

    startObj(3);
    pushStr(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
    );

    startObj(4);
    pushStr(
      `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
    );
    pushBytes(imgBytes);
    pushStr("\nendstream\nendobj\n");

    startObj(5);
    pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

    const xrefOffset = offset;
    pushStr(`xref\n0 ${offsets.length}\n`);
    pushStr("0000000000 65535 f \n");
    for (let i = 1; i < offsets.length; i++) {
      pushStr(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
    }

    pushStr(
      `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
    );

    return new Blob(chunks, { type: "application/pdf" });
  }

  function buildShareUrl(config) {
    const shareUrl = new URL(window.location.href);
    shareUrl.search = "";
    if (config.tool === "carrier") {
      shareUrl.search = new URLSearchParams({ tool: "carrier", paper: config.paper.id });
      shareUrl.hash = new URLSearchParams({ ship: config.ship });
      return shareUrl.toString();
    }
    if (config.tool === "schoolbus") {
      shareUrl.search = new URLSearchParams({ tool: config.tool, paper: config.paper.id });
      shareUrl.hash = new URLSearchParams({ name: config.childName, stop: config.stopName });
      return shareUrl.toString();
    }
    shareUrl.searchParams.set("tool", config.tool);
    if (config.tool === "winter") {
      shareUrl.searchParams.set("paper", config.paper.id);
      shareUrl.hash = new URLSearchParams({ name: config.childName, destination: config.destination });
      return shareUrl.toString();
    }
    if (config.tool === "train") {
      if (config.scene) shareUrl.searchParams.set("scene", "1");
      shareUrl.searchParams.set("station", config.stationName);
      if (config.stationSubtitle) {
        shareUrl.searchParams.set("sub", config.stationSubtitle);
      }
    } else {
      shareUrl.searchParams.set("name", config.childName);
      shareUrl.searchParams.set("stop", config.stopName);
    }
    shareUrl.searchParams.set("paper", config.paper.id);
    shareUrl.hash = "generator";
    return shareUrl.toString();
  }

  function copyToClipboard(urlStr, targetEl, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(urlStr)
        .then(() => {
          targetEl.textContent = successMsg;
        })
        .catch(() => {
          targetEl.textContent = `Share link ready: ${urlStr}`;
        });
    } else {
      targetEl.textContent = `Share link ready: ${urlStr}`;
    }
  }

  function setActiveTool(toolKey) {
    activeTool = Object.hasOwn(TOOL_META, toolKey) ? toolKey : "bus";
    const meta = TOOL_META[activeTool];
    els.tabs.forEach((tab) => {
      const selected = tab.dataset.tool === activeTool;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
    });
    els.canvas.setAttribute("aria-label", meta.previewBadge);

    els.status.textContent = "Generated locally in your browser — no email or login required.";
    els.heroEyebrow.innerHTML = `<span class="dot"></span> ${meta.eyebrow}`;
    els.heroTitle.textContent = meta.title;
    els.heroLead.innerHTML = meta.lead;
    els.downloadBtn.textContent = meta.downloadLabel;
    els.previewModeBadge.textContent = meta.previewBadge;

    els.heroBenefits.innerHTML = meta.benefits.map((b) => `<li>${b}</li>`).join("");
    const school = activeTool === "schoolbus";
    document.getElementById("holiday-promo").hidden = school;
    document.getElementById("school-promo").hidden = !school;
    document.getElementById("minibus-kits").hidden = school;
    document.querySelector('a[href="#minibus-kits"]').hidden = school;
    document.querySelectorAll("[data-minibus]").forEach(link => {
      link.hidden = school;
      if (school) link.removeAttribute("href");
      else link.href = TOOL_META.bus.starterUrl;
    });
    els.modalOffers.replaceChildren();
    els.starterStripText.innerHTML = meta.starterHtml;
    if (meta.detailUrl) {
      els.starterStripText.insertAdjacentHTML("beforeend", ` <a class="alternate" href="${meta.detailUrl}">Details</a> `);
    }
    if (meta.alternateUrl) {
      els.starterStripText.insertAdjacentHTML("beforeend", ` <a class="alternate" href="${meta.alternateUrl}">${meta.alternateLabel || "Whop · $0.99"}</a>`);
    }
    els.starterStripCta.href = meta.starterUrl;
    els.starterStripCta.textContent = meta.starterBtn;

    updatePreview();
  }

  function updatePreview() {
    const config = getConfig();
    if (
      els.canvas.width !== config.paper.previewW ||
      els.canvas.height !== config.paper.previewH
    ) {
      els.canvas.width = config.paper.previewW;
      els.canvas.height = config.paper.previewH;
    }
    if (config.tool === "train") {
      railway(art, config, true);
      els.downloadBtn.textContent = config.scene ? "Download Free Station Scene PDF" : TOOL_META.train.downloadLabel;
      els.previewModeBadge.textContent = config.scene ? "Station scene · One sheet" : TOOL_META.train.previewBadge;
    }
    els.paperLabel.textContent = config.paper.meta;
    renderActiveSheet(els.canvas, config);
  }

  const OFFERS = {
    bus: `<a class="modal-offer-card" href="https://whop.com/foldfleet/mb-build/" target="_blank" rel="noopener noreferrer">
          <div class="offer-top">
            <span class="tier-pill tier-paid">$2.99</span>
            <span class="offer-tag">Draw & Color</span>
          </div>
          <h3>MB Build — 2 Foldable 3D Paper Minibuses</h3>
          <p>1 full-color + 1 paint-your-own foldable minibus shell, practice fold strip &amp; swappable badges. Instant PDF.</p>
          <span class="offer-cta">Unlock MB Build — $2.99 →</span>
        </a>`,
    drawing: `<a class="modal-offer-card" href="https://whop.com/foldfleet/draw-a-twin-locomotive-perspective-color/" target="_blank" rel="noopener noreferrer">
          <div class="offer-top">
            <span class="tier-pill tier-paid">$2.99</span>
            <span class="offer-tag">Most Popular Starter · Only $2.99</span>
          </div>
          <h3>8-Step Perspective Drawing Kit</h3>
          <p>Draw a twin-unit locomotive step by step in crisp perspective + coloring sheets. Instant PDF.</p>
          <span class="offer-cta">Unlock Starter Kit — $2.99 →</span>
        </a>`,
    model: `<a class="modal-offer-card" href="https://whop.com/foldfleet/twin-locomotive-printable-paper-model/" target="_blank" rel="noopener noreferrer">
          <div class="offer-top">
            <span class="tier-pill tier-paid">$6.99</span>
            <span class="offer-tag">22 cm Foldable Model</span>
          </div>
          <h3>22 cm Twin Locomotive Paper Model</h3>
          <p>Cut-and-fold twin locomotive paper model with railway liveries &amp; illustrated assembly guide.</p>
          <span class="offer-cta">Get 22 cm Model — $6.99 →</span>
        </a>`,
    world: `<a class="modal-offer-card" href="https://whop.com/foldfleet/station-layout-paper-train-dispatch-game/" target="_blank" rel="noopener noreferrer">
          <div class="offer-top">
            <span class="tier-pill tier-paid">$12.99</span>
            <span class="offer-tag">Complete Station Scene</span>
          </div>
          <h3>Station World &amp; Dispatch Game</h3>
          <p>Full tabletop station layout, passenger coaches &amp; railway dispatch mission cards.</p>
          <span class="offer-cta">Get Station World — $12.99 →</span>
        </a>`
  };

  function renderModalOffers(config) {
    const carrier = config.tool === "carrier";
    document.getElementById("carrier-offers").hidden = !carrier;
    const school = config.tool === "schoolbus";
    document.getElementById("holiday-offer").hidden = carrier || school || config.tool === "winter" || config.tool === "train";
    els.modal.querySelector(".modal-viral-strip").hidden = school;
    els.modalSwitchToolBtn.hidden = school;
    if (school) {
      const meta = TOOL_META.schoolbus;
      els.modalTitle.textContent = "Your free school bus activity is ready!";
      els.modalSubtitle.textContent = "One page to color and connect the dots. No scissors needed.";
      els.modalOffers.innerHTML = `
        <a class="modal-offer-card" href="${meta.starterUrl}">
          <h3>Build the 3D bus · $0.99</h3>
          <p>${meta.starterHtml}</p>
          <span class="offer-cta">${meta.starterBtn}</span>
        </a>
        <a class="alternate" href="${meta.detailUrl}">Model details</a>
        <a class="alternate" href="${meta.alternateUrl}">Get the same model on Whop · $0.99</a>`;
      els.modal.querySelector(".modal-dialog").scrollTop = 0;
      return;
    }
    els.modal.querySelector(".modal-dialog").scrollTop = 0;
    if (carrier) {
      els.modalTitle.textContent = "Your flight deck is ready!";
      els.modalSubtitle.textContent = "Check the 30 mm ruler at Actual Size. Ready for a bigger build? Each Open Beta kit is sold separately.";
      els.modalSwitchToolBtn.textContent = "Try the train station sign →";
      els.modalOffers.innerHTML = OFFERS.drawing + OFFERS.bus;
      return;
    }
    if (config.tool === "winter") {
      const meta = TOOL_META.winter;
      els.modalTitle.textContent = "Winter Break Screen-Free Activity Bundle";
      els.modalSubtitle.textContent = "Your free ticket is ready! Grab all 6 winter break kits in one $2.99 pack, or explore individual kits below.";
      els.modalSwitchToolBtn.textContent = "Make a matching station sign →";
      els.modalOffers.innerHTML = `
        <a class="modal-offer-card" href="${meta.starterUrl}" target="_blank" rel="noopener noreferrer">
          <div class="offer-top">
            <span class="tier-pill tier-paid">$2.99</span>
            <span class="offer-tag">6-in-1 Winter Break Pack</span>
          </div>
          <h3>Ultimate Screen-Free Winter Break Pack (6-in-1)</h3>
          <p>All 6 printable kits in one bundle (A4 &amp; US Letter · Digital Preview).</p>
          <span class="offer-cta">${meta.starterBtn}</span>
        </a>
        <a class="alternate" href="${meta.detailUrl}" target="_blank" rel="noopener noreferrer">Bundle details (Gumroad)</a>
        <a class="alternate" href="${meta.alternateUrl}" target="_blank" rel="noopener noreferrer">Get the same 6-in-1 pack on Whop · $2.99</a>
        ${OFFERS.bus}${OFFERS.drawing}`;
    } else if (config.tool === "train") {
      const meta = TOOL_META.train;
      els.modalTitle.textContent = `${config.stationName} ${config.scene ? "scene" : "sign & ruler"} ready`;
      els.modalSubtitle.innerHTML = 'Print at <strong>100%</strong> and check the 30 mm bar.';
      els.modalSwitchToolBtn.textContent = "Switch to Personalized Kids Bus Generator (Zero Scissors) →";
      els.modalOffers.innerHTML = `
        <div class="train-pair" style="max-width:480px;margin:auto">
          <article>
            <h3>First Stop v3 <span>Free</span></h3>
            <img src="./assets/first-stop-341.png" alt="One blue paper locomotive and a standing Qingchuan sign">
            <p>The locomotive is separate from your ${config.scene ? "scene" : "sign"} PDF. Already have it? Just print page 1.</p>
            <div>
              <a href="https://weiming74.gumroad.com/l/first-stop-free-paper-train-activity" target="_blank" rel="noopener noreferrer">Get the train · $0 on Gumroad</a>
              <a href="https://whop.com/foldfleet/first-stop-free-paper-train-activity/" target="_blank" rel="noopener noreferrer">Backup · Whop</a>
            </div>
          </article>
        </div>
      `;
    } else {
      els.modalTitle.textContent = `${config.childName}'s Activity Page Is Ready to Print!`;
      els.modalSubtitle.innerHTML =
        "Your free PDF is ready. Try drawing a locomotive next or fold a paper minibus.";
      els.modalSwitchToolBtn.textContent = "Try the Custom Train Station Sign & 1:160 Ruler →";
      els.modalOffers.innerHTML = `
        ${OFFERS.bus}
        <a class="modal-offer-card" href="https://whop.com/foldfleet/mb-family-pack/" target="_blank" rel="noopener noreferrer">
          <div class="offer-top">
            <span class="tier-pill tier-paid">$6.99</span>
            <span class="offer-tag">9-Page Complete Pack</span>
          </div>
          <h3>MB Family Pack — Build + Draw + 3-Stop World</h3>
          <p>Includes both 3D minibuses, guided drawing sheets, 3-stop play map, stand-up signs &amp; mission cards.</p>
          <span class="offer-cta">Get Family Pack — $6.99 →</span>
        </a>
      `;
    }
  }

  function openUpgradeModal(config) {
    renderModalOffers(config);
    els.modal.querySelector(".modal-dialog").scrollTop = 0;
    els.modalShareFeedback.textContent = "";
    els.modal.hidden = false;
    if(config.tool==="train") {
      els.modal.querySelector(".modal-dialog").scrollTop=0;
      els.modal.querySelector(".train-pair a").focus({preventScroll:true});
    }
    els.modal.setAttribute("aria-hidden", "false");
  }

  function closeUpgradeModal() {
    els.modal.hidden = true;
    els.modal.setAttribute("aria-hidden", "true");
  }

  function generateAndDownloadPdf() {
    const config = getConfig();
    const meta = TOOL_META[config.tool];
    els.downloadBtn.disabled = true;
    els.downloadBtn.textContent = "Generating 300 DPI PDF…";

    requestAnimationFrame(() => {
      try {
        const offscreen = document.createElement("canvas");
        offscreen.width = config.paper.exportW;
        offscreen.height = config.paper.exportH;
        renderActiveSheet(offscreen, config, true);

        const pdfBlob = canvasToPdfBlob(offscreen, config);
        const filename = config.tool === "carrier"
          ? `FoldFleet-Carrier-${sanitizeFilenamePart(config.ship)}-${config.paper.id}.pdf` :
          config.tool === "train"
            ? `FoldFleet-${config.scene ? "Station-Scene" : "Station-Sign-160-Ruler"}-${sanitizeFilenamePart(config.stationName)}-${config.paper.id}.pdf`
            : `FoldFleet-${config.tool === "winter" ? "Winter-Express-2027" : config.tool === "schoolbus" ? "US-School-Bus" : "One-Sunny-Stop"}-${sanitizeFilenamePart(config.childName)}-${config.paper.id}.pdf`;

        const url = URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 15000);

        els.status.textContent = `Downloaded ${filename} (${Math.round(pdfBlob.size / 1024)} KB) — print at 100% / Actual Size!`;
        openUpgradeModal(config);
      } catch (err) {
        console.error("PDF generation failed:", err);
        els.status.textContent = "Could not generate PDF in this browser. Please try 'Print Directly' below.";
      } finally {
        els.downloadBtn.disabled = false;
        updatePreview();
      }
    });
  }

  function printDirectly() {
    const config = getConfig();
    const offscreen = document.createElement("canvas");
    offscreen.width = Math.round(config.paper.exportW * 0.65);
    offscreen.height = Math.round(config.paper.exportH * 0.65);
    renderActiveSheet(offscreen, config);

    const img = document.createElement("img");
    img.src = offscreen.toDataURL("image/png");
    img.alt = config.tool === "carrier" ? `${config.ship} mini carrier deck` :
      config.tool === "train"
        ? `${config.stationName} custom train station sign and 1:160 scale ruler`
        : `${config.childName}'s ${config.tool === "winter" ? "Winter Express ticket" : config.tool === "schoolbus" ? "School Bus activity" : "One Sunny Stop printable activity sheet"}`;
    els.printMount.innerHTML = "";
    els.printMount.appendChild(img);

    img.onload = () => {
      window.print();
    };
  }

  function applyQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const qTool = params.get("tool");
    const qName = params.get("name");
    const qStop = params.get("stop");
    const qStation = params.get("station");
    const qSub = params.get("sub");
    const qPaper = params.get("paper");

    if (qTool === "carrier") {
      const details = new URLSearchParams(window.location.hash.slice(1));
      els.ship.value = sanitizeText(details.get("ship") || params.get("ship"), "CV-16", 32);
    } else if (qTool === "schoolbus") {
      const details = new URLSearchParams(window.location.hash.slice(1));
      els.rider.value = sanitizeText(details.get("name") || qName, "Noah", 24);
      els.school.value = sanitizeText(details.get("stop") || qStop, "Maple School", 28);
    } else if (qTool === "winter") {
      const details = new URLSearchParams(window.location.hash.slice(1));
      els.passenger.value = sanitizeText(details.get("name") || qName, "Liam", 24);
      els.destination.value = sanitizeText(details.get("destination") || params.get("destination"), "North Station", 32);
    } else if (qName) els.childName.value = qName.slice(0, 24);
    if (qStop && qTool !== "schoolbus") els.stopName.value = qStop.slice(0, 28);
    if (qStation) els.stationName.value = qStation.slice(0, 24);
    if (qSub) els.stationSubtitle.value = qSub.slice(0, 30);
    if (qPaper && PAPER_SPECS[qPaper]) {
      els.paperRadios.forEach((r) => {
        r.checked = r.value === qPaper;
      });
    }

    if (qTool === "carrier" || qTool === "winter" || qTool === "schoolbus") {
      setActiveTool(qTool);
    } else if (qTool === "train" || (qStation && qTool !== "bus")) {
      scene.checked = params.get("scene") === "1";
      setActiveTool("train");
    } else {
      setActiveTool("bus");
    }
  }

  // Tab & tool switcher listeners
  els.tabs.forEach((tab) => tab.addEventListener("click", () => setActiveTool(tab.dataset.tool)));
  els.ship.addEventListener("input", updatePreview);
  els.rider.addEventListener("input", updatePreview);
  els.school.addEventListener("input", updatePreview);
  els.passenger.addEventListener("input", updatePreview);
  els.destination.addEventListener("input", updatePreview);
  els.switchToolLinks.forEach((el) => {
    el.addEventListener("click", () => {
      setActiveTool(el.dataset.switchTool || "bus");
    });
  });

  // Live input listeners
  els.childName.addEventListener("input", updatePreview);
  els.stopName.addEventListener("input", updatePreview);
  els.stationName.addEventListener("input", updatePreview);
  els.stationSubtitle.addEventListener("input", updatePreview);
  els.paperRadios.forEach((r) => r.addEventListener("change", updatePreview));

  // Preset chips
  els.busPresets.forEach((chip) => {
    chip.addEventListener("click", () => {
      els.childName.value = chip.dataset.name || "Liam";
      els.stopName.value = chip.dataset.stop || "Sunny Park";
      updatePreview();
    });
  });

  els.trainPresets.forEach((chip) => {
    chip.addEventListener("click", () => {
      els.stationName.value = chip.dataset.station || "Denver";
      els.stationSubtitle.value = chip.dataset.subtitle || "TRACK 1 · EXPRESS STOP";
      updatePreview();
    });
  });

  // Actions
  els.downloadBtn.addEventListener("click", generateAndDownloadPdf);
  els.printBtn.addEventListener("click", printDirectly);
  els.copyLinkBtn.addEventListener("click", () => {
    const urlStr = buildShareUrl(getConfig());
    copyToClipboard(
      urlStr,
      els.status,
      activeTool === "schoolbus" ? "✓ Link includes the name and stop. Share privately." : activeTool === "winter" ? "✓ Link copied with name and destination." : "✓ Custom link copied! Share it with a friend, parent group, or railfan club."
    );
  });

  // Modal listeners
  els.modalCopyLinkBtn.addEventListener("click", () => {
    const urlStr = buildShareUrl(getConfig());
    copyToClipboard(
      urlStr,
      els.modalShareFeedback,
      activeTool === "schoolbus" ? "✓ Link includes the name and stop. Share privately." : activeTool === "winter" ? "✓ Link copied with name and destination." : "✓ Link copied! Paste it in your parent group, homeschool chat, or train forum."
    );
  });

  els.modalSwitchToolBtn.addEventListener("click", () => {
    const nextTool = activeTool === "train" ? "bus" : "train";
    closeUpgradeModal();
    setActiveTool(nextTool);
  });

  els.modalPhotoLink.addEventListener("click", closeUpgradeModal);
  els.modalAffiliateLink.addEventListener("click", closeUpgradeModal);
  els.closeModalBtn.addEventListener("click", closeUpgradeModal);
  els.dismissModalBtn.addEventListener("click", closeUpgradeModal);
  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closeUpgradeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.modal.hidden) closeUpgradeModal();
  });

  // Expose helper for automated verification
  window.__FoldFleetGenerator = {
    getConfig,
    setTool: setActiveTool,
    buildShareUrl: () => buildShareUrl(getConfig()),
    generatePdfBlob: () => {
      const config = getConfig();
      const offscreen = document.createElement("canvas");
      offscreen.width = config.paper.exportW;
      offscreen.height = config.paper.exportH;
      renderActiveSheet(offscreen, config, true);
      return canvasToPdfBlob(offscreen, config);
    }
  };

  applyQueryParams();

  // Only the tool belongs in the canonical URL, never personal details.
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = "https://whomm.github.io/foldfleet-site/" +
    (activeTool === "bus" ? "" : "?tool=" + activeTool);
  document.head.appendChild(canonical);
  if (activeTool !== "bus") document.title = TOOL_META[activeTool].title + " | FoldFleet";
})();
