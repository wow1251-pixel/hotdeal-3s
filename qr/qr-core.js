/* qrcode-generator(MIT, Kazuhiko Arase)를 hotdeal-3s용으로 감싼 순수 함수 모듈.
   DOM 없이 동작하므로 quickjs 등에서 그대로 테스트할 수 있다. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(root);
  else root.QRCore = factory(root);
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";

  var MAX_BYTES = 2331; // 버전 40 · 오류정정 M 기준 바이트 최대치(qrcode-generator 자동 버전 선택)
  var EC_LEVELS = ["L", "M", "Q", "H"];

  function getQrcode() {
    var lib = typeof qrcode !== "undefined" ? qrcode : (root && root.qrcode);
    if (!lib) throw new Error("qrcode-generator 라이브러리를 먼저 불러와야 합니다.");
    // 기본값은 라틴1 근사라 한글이 깨진다 → UTF-8 변환기로 교체(라이브러리 내장 함수)
    if (lib.stringToBytesFuncs && lib.stringToBytesFuncs["UTF-8"]) {
      lib.stringToBytes = lib.stringToBytesFuncs["UTF-8"];
    }
    return lib;
  }

  function utf8Length(s) {
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(s).length;
    var n = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x80) n += 1;
      else if (c < 0x800) n += 2;
      else if (c >= 0xd800 && c <= 0xdbff) { n += 4; i++; }
      else n += 3;
    }
    return n;
  }

  /* 입력 해석: 빈 값 거부, "example.com/x"처럼 스킴이 없으면 https://를 붙이고,
     그 밖의 문장은 그대로 텍스트 QR로 담는다. */
  function normalizeInput(raw) {
    var s = String(raw == null ? "" : raw).replace(/\r/g, "").trim();
    if (!s) return { ok: false, reason: "empty", message: "내용을 입력해 주세요." };
    var isUrl = /^https?:\/\//i.test(s);
    var looksDomain = !isUrl && /^[\w.-]+\.[a-z]{2,}(:\d+)?(\/\S*)?$/i.test(s) && !/\s/.test(s);
    var out = looksDomain ? "https://" + s : s;
    var bytes = utf8Length(out);
    if (bytes > MAX_BYTES * (out === s ? 1 : 1)) {
      return { ok: false, reason: "too_long", bytes: bytes,
        message: "내용이 너무 깁니다(" + bytes + "바이트). 링크는 2,000바이트 안쪽으로 줄여 주세요." };
    }
    return { ok: true, text: out, bytes: bytes, prefixed: looksDomain, isUrl: isUrl || looksDomain };
  }

  /* QR 행렬 계산. rows: ["0101...", ...] 문자열 배열(1=검은 점). */
  function buildMatrix(text, ec) {
    ec = ec || "M";
    if (EC_LEVELS.indexOf(ec) < 0) throw new Error("오류정정 수준은 L/M/Q/H 중 하나여야 합니다.");
    var qr = getQrcode()(0, ec);
    qr.addData(text);
    qr.make();
    var n = qr.getModuleCount();
    var rows = [];
    for (var r = 0; r < n; r++) {
      var row = "";
      for (var c = 0; c < n; c++) row += qr.isDark(r, c) ? "1" : "0";
      rows.push(row);
    }
    return { size: n, rows: rows, ec: ec };
  }

  /* SVG 문자열 생성(정적 다운로드용). */
  function svgString(m, opts) {
    opts = opts || {};
    var margin = opts.margin == null ? 4 : opts.margin;
    var cell = opts.cell || 8;
    var dark = opts.dark || "#111827";
    var light = opts.light || "#ffffff";
    var rounded = !!opts.rounded;
    var total = m.size + margin * 2;
    var px = total * cell;
    var parts = [];
    for (var r = 0; r < m.size; r++) {
      for (var c = 0; c < m.size; c++) {
        if (m.rows[r].charAt(c) !== "1") continue;
        var x = (c + margin) * cell, y = (r + margin) * cell;
        if (rounded) {
          parts.push("M" + (x + cell / 2) + "," + (y + cell / 2) +
            "m-" + cell * 0.44 + ",0a" + cell * 0.44 + "," + cell * 0.44 + " 0,1 0," + cell * 0.88 +
            "a" + cell * 0.44 + "," + cell * 0.44 + " 0,1 0,-" + cell * 0.88 + "z");
        } else {
          parts.push("M" + x + "," + y + "h" + cell + "v" + cell + "h-" + cell + "z");
        }
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + " " + total +
      '" width="' + px + '" height="' + px + '" shape-rendering="crispEdges">' +
      '<rect width="' + total + '" height="' + total + '" fill="' + light + '"/>' +
      '<path d="' + parts.join("") + '" fill="' + dark + '"/></svg>';
  }

  return {
    MAX_BYTES: MAX_BYTES,
    EC_LEVELS: EC_LEVELS,
    utf8Length: utf8Length,
    normalizeInput: normalizeInput,
    buildMatrix: buildMatrix,
    svgString: svgString
  };
});
