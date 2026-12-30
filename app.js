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
        'Type any city or station name (like <strong>Denver</strong>, <strong>Tokyo</strong>, or <strong>Qingchuan</strong>) to generate a 300 DPI printable sheet with an <strong>accurate 30 mm calibration ruler</strong>, a <strong>5 mm precision stop challenge gauge</strong>, and a <strong>fold-and-stand station sign</strong>.',
      downloadLabel: "Download Free Station Sign & 1:160 Ruler PDF ($0 · No Sign-Up)",
      previewBadge: "Live Printable Preview · Train Sign & 1:160 Ruler",
      benefits: [
        "Exact 30 mm print calibration + 1:160 N-scale bar",
        "5 mm precision stop challenge gauge",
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
   * calibration + 1:160 scale bar), 5 mm Precision Stop Challenge Gauge, and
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
    ctx.fillText(mainTitle, cX, curY + 5.5 * mmY);

    curY += 7.5 * mmY;
    const subLine = "Includes: (1) 30 mm Print Check + 1:160 N-Scale Ruler  (2) 5 mm Stop Gauge  (3) Custom Fold-and-Stand Sign";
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

    // =========================================================================
    // SECTION 2: 5 mm PRECISION STOP CHALLENGE GAUGE
    // =========================================================================
    curY += sec1H + 4.5 * mmY;
    ctx.fillStyle = "#111111";
    ctx.textAlign = "left";
    ctx.font = `800 ${3.6 * mm}px ${fontStack}`;
    ctx.fillText("2. 5 mm PRECISION STOP CHALLENGE GAUGE (CUT & PLACE BESIDE TRACK)", cX, curY + 2.2 * mmY);

    curY += 4.2 * mmY;
    const sec2H = 34 * mmY;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 0.45 * mm;
    drawRoundedRect(ctx, cX, curY, cW, sec2H, 2.5 * mm);
    ctx.stroke();

    // Draw the 160 mm long Stop Challenge Strip centered inside section 2
    const stripW = 160 * mmX;
    const stripH = 16.5 * mmY;
    const stripX = cX + (cW - stripW) / 2;
    const stripY = curY + 6.0 * mmY;

    // Cut outline
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 0.5 * mm;
    ctx.strokeRect(stripX, stripY, stripW, stripH);

    // Approach Zone (0 to 115 mm), 5 mm Perfect Stop Zone (115 to 120 mm), Overshoot Zone (120 to 160 mm)
    const stopStartX = stripX + 115 * mmX;
    const stopW = 5 * mmX; // EXACT 5.00 mm window!

    // Light hatch on approach zone
    ctx.fillStyle = "#F3F3F3";
    ctx.fillRect(stripX + 0.3 * mmX, stripY + 0.3 * mmY, 114.7 * mmX, stripH - 0.6 * mmY);

    // High-contrast 5 mm STOP TARGET ZONE
    ctx.fillStyle = "#111111";
    ctx.fillRect(stopStartX, stripY, stopW, stripH);

    // White inner crosshair inside 5 mm stop zone
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 0.35 * mm;
    ctx.beginPath();
    ctx.moveTo(stopStartX + stopW / 2, stripY + 1.5 * mmY);
    ctx.lineTo(stopStartX + stopW / 2, stripY + stripH - 1.5 * mmY);
    ctx.stroke();

    // Diagonal hazard stripes in overshoot zone (120 to 160 mm)
    ctx.save();
    ctx.beginPath();
    ctx.rect(stopStartX + stopW, stripY, 40 * mmX, stripH);
    ctx.clip();
    ctx.strokeStyle = "#CCCCCC";
    ctx.lineWidth = 0.8 * mm;
    for (let dx = -stripH; dx < 45 * mmX; dx += 4 * mmX) {
      ctx.beginPath();
      ctx.moveTo(stopStartX + stopW + dx, stripY + stripH);
      ctx.lineTo(stopStartX + stopW + dx + stripH, stripY);
      ctx.stroke();
    }
    ctx.restore();

    // Precision 1 mm ticks from -20 mm to +20 mm around the 5 mm Stop Zone
    ctx.strokeStyle = "#111111";
    for (let rel = -20; rel <= 25; rel++) {
      const tx = stopStartX + rel * mmX;
      if (tx < stripX || tx > stripX + stripW) continue;
      const isMajor = rel % 5 === 0;
      const tickH = isMajor ? 4.5 * mmY : 2.5 * mmY;
      ctx.lineWidth = isMajor ? 0.38 * mm : 0.22 * mm;
      ctx.beginPath();
      ctx.moveTo(tx, stripY + stripH);
      ctx.lineTo(tx, stripY + stripH + tickH);
      ctx.stroke();
    }

    // Labels on the Stop Challenge Strip
    ctx.fillStyle = "#111111";
    ctx.font = `800 ${3.0 * mm}px ${fontStack}`;
    ctx.textAlign = "left";
    ctx.fillText(`APPROACH TO ${config.stationName.toUpperCase()} → → →`, stripX + 4 * mmX, stripY + 7.5 * mmY);
    ctx.font = `600 ${2.4 * mm}px ${fontStack}`;
    ctx.fillText("Slide your paper train cab nose smoothly toward the black 5 mm stop band.", stripX + 4 * mmX, stripY + 13 * mmY);

    ctx.textAlign = "center";
    ctx.font = `800 ${2.8 * mm}px ${fontStack}`;
    ctx.fillText("OVERSHOOT", stopStartX + stopW + 20 * mmX, stripY + 10.2 * mmY);

    // Callout arrow & label pointing to exact 5 mm band
    ctx.font = `800 ${2.9 * mm}px ${fontStack}`;
    ctx.fillText("EXACT 5 mm STOP ZONE", stopStartX + stopW / 2, stripY - 1.8 * mmY);

    ctx.fillStyle = "#333333";
    ctx.font = `600 ${2.5 * mm}px ${fontStack}`;
    ctx.textAlign = "left";
    ctx.fillText("Challenge: Stop your train nose inside the exact 5 mm band on your first try! Best score:  [   ] mm", stripX, stripY + stripH + 8.5 * mmY);

    // =========================================================================
    // SECTION 3: CUSTOM DOUBLE-SIDED FOLD-AND-STAND TRAIN STATION SIGN
    // =========================================================================
    curY += sec2H + 4.5 * mmY;
    ctx.fillStyle = "#111111";
    ctx.textAlign = "left";
    ctx.font = `800 ${3.6 * mm}px ${fontStack}`;
    ctx.fillText("3. CUSTOM FOLD-AND-STAND TRAIN STATION SIGN (DOUBLE-SIDED TABLETOP TENT)", cX, curY + 2.2 * mmY);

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
      ctx.fillText(config.stationSubtitle.toUpperCase(), x + w / 2, y + inset + 6.6 * mmY);

      // Large Bold Station Name
      ctx.fillStyle = "#111111";
      const stationUpper = config.stationName.toUpperCase();
      const sFont = fitText(ctx, stationUpper, w - 18 * mmX, 13.5 * mm, 6.5 * mm, "900");
      ctx.font = `900 ${sFont}px ${fontStack}`;
      ctx.fillText(stationUpper, x + w / 2, y + h * 0.67);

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
    ctx.fillText("Free Train Head Starter ($0) & $2.99 Drawing Kit → whop.com/foldfleet/", cX + cW, footY);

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

  function renderActiveSheet(canvas, config, forPdf = false) {
    if (config.tool === "carrier") return renderCarrier(canvas, config, forPdf);
    if (config.tool === "schoolbus") return renderSchoolBus(canvas, config);
    if (config.tool === "winter") {
      renderWinterSheet(canvas, config);
    } else if (config.tool === "train") {
      renderTrainStationSheet(canvas, config);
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
      els.modalTitle.textContent = `${config.stationName} Station Sign & 1:160 Ruler Is Ready!`;
      els.modalSubtitle.innerHTML =
        'Print at <strong>100% / Actual Size</strong> and check the 30 mm bar. You can complete this station activity and <strong>First Stop ($0)</strong> completely free — or add the optional <strong>Draw a Twin Locomotive ($2.99)</strong> kit below.';
      els.modalSwitchToolBtn.textContent = "Switch to Personalized Kids Bus Generator (Zero Scissors) →";
      els.modalOffers.innerHTML = `
        <a class="modal-offer-card" href="${meta.starterUrl}" target="_blank" rel="noopener noreferrer">
          <div class="offer-top">
            <span class="tier-pill tier-paid">$2.99</span>
            <span class="offer-tag">Optional Same-Series Drawing Kit</span>
          </div>
          <h3>Draw a Twin Locomotive — Perspective &amp; Color</h3>
          <p>8-step perspective drawing &amp; coloring sheets · No cutting needed · Digital Preview (A4 &amp; US Letter · Household use).</p>
          <span class="offer-cta">${meta.starterBtn}</span>
        </a>
        <a class="alternate" href="${meta.detailUrl}" target="_blank" rel="noopener noreferrer">Drawing kit details (Gumroad · $2.99)</a>
        <a class="alternate" href="${meta.alternateUrl}" target="_blank" rel="noopener noreferrer">Same drawing kit on Whop · $2.99</a>
        <a class="modal-offer-card" href="https://weiming74.gumroad.com/l/first-stop-free-paper-train-activity" target="_blank" rel="noopener noreferrer">
          <div class="offer-top">
            <span class="tier-pill tier-free">Free · $0+</span>
            <span class="offer-tag">Free Cab Starter</span>
          </div>
          <h3>First Stop — Free Paper Train Activity</h3>
          <p>Complete the 1-section blue cab, standing sign &amp; 5 mm stop challenge free on Gumroad ($0+ · Digital Preview · A4 &amp; US Letter).</p>
          <span class="offer-cta">Get First Stop Free on Gumroad ($0+) →</span>
        </a>
        <a class="alternate" href="https://whop.com/foldfleet/first-stop-free-paper-train-activity/" target="_blank" rel="noopener noreferrer">Or join First Stop free on Whop ($0)</a>
        ${OFFERS.model}
        ${OFFERS.world}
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
    els.modalShareFeedback.textContent = "";
    els.modal.hidden = false;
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
            ? `FoldFleet-Station-Sign-160-Ruler-${sanitizeFilenamePart(config.stationName)}-${config.paper.id}.pdf`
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
        els.downloadBtn.textContent = meta.downloadLabel;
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
