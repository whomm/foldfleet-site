(() => {
  "use strict";

  const PAPER_SPECS = {
    letter: {
      id: "letter",
      label: "US Letter",
      meta: "US Letter · 300 DPI PDF",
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
      ptW: 595.28,
      ptH: 841.89,
      previewW: 840,
      previewH: 1188,
      exportW: 2480,
      exportH: 3508
    }
  };

  const els = {
    childName: document.getElementById("child-name"),
    stopName: document.getElementById("stop-name"),
    paperRadios: Array.from(document.querySelectorAll('input[name="paperSize"]')),
    presetChips: Array.from(document.querySelectorAll(".preset-chip")),
    canvas: document.getElementById("sheet-preview-canvas"),
    paperLabel: document.getElementById("preview-paper-label"),
    status: document.getElementById("generator-status"),
    downloadBtn: document.getElementById("download-pdf-btn"),
    printBtn: document.getElementById("print-sheet-btn"),
    copyLinkBtn: document.getElementById("copy-link-btn"),
    modal: document.getElementById("upgrade-modal"),
    modalChildName: document.getElementById("modal-child-name"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    dismissModalBtn: document.getElementById("modal-dismiss-btn"),
    seeTrainsLink: document.getElementById("modal-see-trains-link"),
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
        .replace(/^-+|-+$/g, "") || "child"
    );
  }

  function getConfig() {
    const selectedRadio = els.paperRadios.find((r) => r.checked);
    const paperKey = selectedRadio && PAPER_SPECS[selectedRadio.value] ? selectedRadio.value : "letter";
    return {
      childName: sanitizeText(els.childName.value, "Liam", 24),
      stopName: sanitizeText(els.stopName.value, "Sunny Park", 28),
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
      size -= 2;
    }
    return size;
  }

  /**
   * Renders the black-and-white home-printer-friendly personalized
   * "One Sunny Stop" activity sheet onto any canvas size.
   */
  function renderActivitySheet(canvas, config) {
    const W = canvas.width;
    const H = canvas.height;
    const ctx = canvas.getContext("2d");
    const u = W / 850; // Base unit relative to 850px reference width

    // Crisp white paper background
    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    // Outer printable frame
    const pad = 34 * u;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 2.6 * u;
    drawRoundedRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 16 * u);
    ctx.stroke();

    // Inner subtle dashed border
    ctx.strokeStyle = "#555555";
    ctx.lineWidth = 1.2 * u;
    ctx.setLineDash([6 * u, 5 * u]);
    drawRoundedRect(ctx, pad + 8 * u, pad + 8 * u, W - (pad + 8 * u) * 2, H - (pad + 8 * u) * 2, 12 * u);
    ctx.stroke();
    ctx.setLineDash([]);

    // Top Header Band
    const headerX = pad + 24 * u;
    const headerY = pad + 26 * u;
    const headerW = W - (pad + 24 * u) * 2;

    // Small top tags
    ctx.fillStyle = "#111111";
    ctx.font = `700 ${12 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.textAlign = "left";
    ctx.fillText("FOLDFLEET · ONE SUNNY STOP (PERSONALIZED EDITION)", headerX, headerY + 12 * u);

    ctx.textAlign = "right";
    ctx.fillText("ZERO SCISSORS · ZERO GLUE · PRINT & PLAY", headerX + headerW, headerY + 12 * u);

    // Main Personalized Title
    const possessive = config.childName.endsWith("s") || config.childName.endsWith("S")
      ? `${config.childName}'`
      : `${config.childName}'s`;
    const mainTitle = `${possessive.toUpperCase()} ONE SUNNY STOP`;
    ctx.textAlign = "left";
    ctx.fillStyle = "#111111";
    const titleSize = fitText(ctx, mainTitle, headerW - 190 * u, 34 * u, 20 * u, "800");
    ctx.font = `800 ${titleSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(mainTitle, headerX, headerY + 52 * u);

    // Driver Badge Box (top right)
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

    // Divider line
    const div1Y = headerY + 78 * u;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 1.8 * u;
    ctx.beginPath();
    ctx.moveTo(headerX, div1Y);
    ctx.lineTo(headerX + headerW, div1Y);
    ctx.stroke();

    // =========================================================================
    // ACTIVITY 1: COLOR YOUR PERSONALIZED MINIBUS
    // =========================================================================
    const act1Y = div1Y + 18 * u;
    ctx.textAlign = "left";
    ctx.fillStyle = "#111111";
    ctx.font = `800 ${16 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText("1. COLOR YOUR MINIBUS", headerX, act1Y + 14 * u);
    ctx.font = `500 ${13 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(`Draw yourself in the driver's seat and color ${possessive} bus!`, headerX + 220 * u, act1Y + 14 * u);

    // Illustration Box
    const sceneX = headerX;
    const sceneY = act1Y + 26 * u;
    const sceneW = headerW;
    const sceneH = 340 * u;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 2 * u;
    drawRoundedRect(ctx, sceneX, sceneY, sceneW, sceneH, 14 * u);
    ctx.stroke();

    // Smiling Sun (Circle #1)
    const sunX = sceneX + sceneW - 76 * u;
    const sunY = sceneY + 62 * u;
    const sunR = 30 * u;
    ctx.lineWidth = 2.6 * u;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.stroke();
    // Sun rays
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI * 2) / 10;
      ctx.beginPath();
      ctx.moveTo(sunX + Math.cos(ang) * (sunR + 6 * u), sunY + Math.sin(ang) * (sunR + 6 * u));
      ctx.lineTo(sunX + Math.cos(ang) * (sunR + 15 * u), sunY + Math.sin(ang) * (sunR + 15 * u));
      ctx.stroke();
    }
    // Sun face
    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.arc(sunX - 9 * u, sunY - 5 * u, 2.5 * u, 0, Math.PI * 2);
    ctx.arc(sunX + 9 * u, sunY - 5 * u, 2.5 * u, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sunX, sunY + 2 * u, 10 * u, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Fluffy Clouds (outline for coloring)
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

    // Ground horizon line inside scene
    const groundY = sceneY + sceneH - 36 * u;
    ctx.lineWidth = 2 * u;
    ctx.beginPath();
    ctx.moveTo(sceneX + 18 * u, groundY);
    ctx.lineTo(sceneX + sceneW - 18 * u, groundY);
    ctx.stroke();

    // Roadside Stop Sign inside scene (Circle #2)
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

    // Big Friendly Minibus Coloring Outline
    const busX = sceneX + 68 * u;
    const busY = groundY - 196 * u;
    const busW = 450 * u;
    const busH = 166 * u;

    // Roof Destination Sign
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

    // Main Bus Body
    ctx.fillStyle = "#FFFFFF";
    ctx.lineWidth = 3.6 * u;
    drawRoundedRect(ctx, busX, busY, busW, busH, 30 * u);
    ctx.fill();
    ctx.stroke();

    // Passenger Windows + Driver Window
    const winY = busY + 22 * u;
    const winH = 66 * u;
    const windows = [
      { x: busX + 24 * u, w: 86 * u },
      { x: busX + 124 * u, w: 86 * u },
      { x: busX + 224 * u, w: 86 * u },
      { x: busX + 324 * u, w: 102 * u } // Driver window
    ];
    ctx.lineWidth = 2.6 * u;
    windows.forEach((win) => {
      drawRoundedRect(ctx, win.x, winY, win.w, winH, 12 * u);
      ctx.stroke();
    });

    // Cute steering wheel inside driver window
    ctx.lineWidth = 2.2 * u;
    ctx.beginPath();
    ctx.moveTo(busX + 394 * u, winY + winH);
    ctx.lineTo(busX + 382 * u, winY + winH - 22 * u);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(busX + 380 * u, winY + winH - 24 * u, 13 * u, 6 * u, -0.35, 0, Math.PI * 2);
    ctx.stroke();

    // Side body belt stripe + Personalized Bus Nameplate
    const stripeY = busY + 102 * u;
    ctx.lineWidth = 2.2 * u;
    ctx.beginPath();
    ctx.moveTo(busX + 6 * u, stripeY);
    ctx.lineTo(busX + busW - 6 * u, stripeY);
    ctx.stroke();

    // Personalized Side Panel Box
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

    // Front Headlight (Circle #3) & Rear Tail Light (Circle #4)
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

    // Front & Rear Bumpers
    ctx.lineWidth = 2.6 * u;
    drawRoundedRect(ctx, busX - 10 * u, busY + busH - 28 * u, 18 * u, 14 * u, 5 * u);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, busX + busW - 8 * u, busY + busH - 28 * u, 18 * u, 14 * u, 5 * u);
    ctx.fill();
    ctx.stroke();

    // Wheels (Circles #5 & #6)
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

    // =========================================================================
    // ACTIVITY 2: FIND & COUNT THE CIRCLES
    // =========================================================================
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

    // 6 Numbered Coloring Bubbles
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

    // =========================================================================
    // ACTIVITY 3: FINGER-ROAD & CALL OUT THE STOP
    // =========================================================================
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

    // Winding double-line road with center dashes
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

    // Start: Cute Home Icon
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

    // Finish: Personalized Stop Flag Card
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

    // Role-play prompt at bottom of Activity 3 box
    ctx.textAlign = "center";
    ctx.font = `600 ${13 * u}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    ctx.fillText(
      `Take turns calling out: "Beep beep! Next stop: ${config.stopName}!"`,
      headerX + headerW / 2,
      box3Y + box3H - 16 * u
    );

    // =========================================================================
    // FOOTER
    // =========================================================================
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
   * Zero-dependency pure PDF 1.4 generator embedding a 300 DPI JPEG canvas image
   * at exact physical US Letter (612x792 pt) or A4 (595.28x841.89 pt) dimensions.
   */
  function canvasToPdfBlob(canvas, paper) {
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
    const offsets = [0]; // Object 0 is always free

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
    const contentStream = `q\n${pw} 0 0 ${ph} 0 0 cm\n/Im0 Do\nQ\n`;

    // PDF Header with binary marker comment
    pushStr("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

    // 1: Catalog
    startObj(1);
    pushStr("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    // 2: Pages
    startObj(2);
    pushStr("<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

    // 3: Page
    startObj(3);
    pushStr(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
    );

    // 4: Image XObject (JPEG / DCTDecode)
    startObj(4);
    pushStr(
      `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
    );
    pushBytes(imgBytes);
    pushStr("\nendstream\nendobj\n");

    // 5: Page Content Stream
    startObj(5);
    pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

    // XRef Table
    const xrefOffset = offset;
    pushStr(`xref\n0 ${offsets.length}\n`);
    pushStr("0000000000 65535 f \n");
    for (let i = 1; i < offsets.length; i++) {
      pushStr(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
    }

    // Trailer
    pushStr(
      `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
    );

    return new Blob(chunks, { type: "application/pdf" });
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
    renderActivitySheet(els.canvas, config);
  }

  function openUpgradeModal(childName) {
    els.modalChildName.textContent = childName;
    els.modal.hidden = false;
    els.modal.setAttribute("aria-hidden", "false");
  }

  function closeUpgradeModal() {
    els.modal.hidden = true;
    els.modal.setAttribute("aria-hidden", "true");
  }

  function generateAndDownloadPdf() {
    const config = getConfig();
    els.downloadBtn.disabled = true;
    els.downloadBtn.textContent = "Generating 300 DPI PDF…";

    // Yield one frame so button state paints smoothly
    requestAnimationFrame(() => {
      try {
        const offscreen = document.createElement("canvas");
        offscreen.width = config.paper.exportW;
        offscreen.height = config.paper.exportH;
        renderActivitySheet(offscreen, config);

        const pdfBlob = canvasToPdfBlob(offscreen, config.paper);
        const filename = `FoldFleet-One-Sunny-Stop-${sanitizeFilenamePart(config.childName)}-${config.paper.id}.pdf`;
        const url = URL.createObjectURL(pdfBlob);

        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 15000);

        els.status.textContent = `Downloaded ${filename} (${Math.round(pdfBlob.size / 1024)} KB) — ready to print!`;
        openUpgradeModal(config.childName);
      } catch (err) {
        console.error("PDF generation failed:", err);
        els.status.textContent = "Could not generate PDF in this browser. Please try 'Print Directly' below.";
      } finally {
        els.downloadBtn.disabled = false;
        els.downloadBtn.textContent = "Download Free Personalized PDF ($0 · No Sign-up)";
      }
    });
  }

  function printDirectly() {
    const config = getConfig();
    const offscreen = document.createElement("canvas");
    offscreen.width = Math.round(config.paper.exportW * 0.65);
    offscreen.height = Math.round(config.paper.exportH * 0.65);
    renderActivitySheet(offscreen, config);

    const img = document.createElement("img");
    img.src = offscreen.toDataURL("image/png");
    img.alt = `${config.childName}'s One Sunny Stop printable activity sheet`;
    els.printMount.innerHTML = "";
    els.printMount.appendChild(img);

    img.onload = () => {
      window.print();
    };
  }

  function copyShareLink() {
    const config = getConfig();
    const shareUrl = new URL(window.location.href);
    shareUrl.searchParams.set("name", config.childName);
    shareUrl.searchParams.set("stop", config.stopName);
    shareUrl.searchParams.set("paper", config.paper.id);
    shareUrl.hash = "generator";

    const urlStr = shareUrl.toString();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(urlStr)
        .then(() => {
          els.status.textContent = "Custom share link copied! Send it to a parent or homeschool friend.";
        })
        .catch(() => {
          els.status.textContent = `Share link ready: ${urlStr}`;
        });
    } else {
      els.status.textContent = `Share link ready: ${urlStr}`;
    }
  }

  function applyQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const qName = params.get("name");
    const qStop = params.get("stop");
    const qPaper = params.get("paper");
    if (qName) els.childName.value = qName.slice(0, 24);
    if (qStop) els.stopName.value = qStop.slice(0, 28);
    if (qPaper && PAPER_SPECS[qPaper]) {
      els.paperRadios.forEach((r) => {
        r.checked = r.value === qPaper;
      });
    }
  }

  // Event listeners
  els.childName.addEventListener("input", updatePreview);
  els.stopName.addEventListener("input", updatePreview);
  els.paperRadios.forEach((r) => r.addEventListener("change", updatePreview));

  els.presetChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      els.childName.value = chip.dataset.name || "Liam";
      els.stopName.value = chip.dataset.stop || "Sunny Park";
      updatePreview();
    });
  });

  els.downloadBtn.addEventListener("click", generateAndDownloadPdf);
  els.printBtn.addEventListener("click", printDirectly);
  els.copyLinkBtn.addEventListener("click", copyShareLink);

  els.closeModalBtn.addEventListener("click", closeUpgradeModal);
  els.dismissModalBtn.addEventListener("click", closeUpgradeModal);
  els.seeTrainsLink.addEventListener("click", closeUpgradeModal);
  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closeUpgradeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.modal.hidden) closeUpgradeModal();
  });

  // Expose helper for automated verification
  window.__FoldFleetGenerator = {
    getConfig,
    generatePdfBlob: () => {
      const config = getConfig();
      const offscreen = document.createElement("canvas");
      offscreen.width = config.paper.exportW;
      offscreen.height = config.paper.exportH;
      renderActivitySheet(offscreen, config);
      return canvasToPdfBlob(offscreen, config.paper);
    }
  };

  applyQueryParams();
  updatePreview();
})();
