  function skinRelight(c, m) {
    var W = c.width, H = c.height;
    if (!W || !H || W * H > 900000) return false;
    var g = c.getContext('2d', { willReadFrequently: true });
    var I = g.getImageData(0, 0, W, H), d = I.data, n = W * H, full = H / W > 1.6, x, y, z, i, k, r, gg, bb, l, s;
    var pu = full ? H / 800 * .9 : H / 462;                                    // 길이 단위: 선수 카드(330×462)에서의 1화소
    var sst = function (a, e, v) { var t = (v - a) / (e - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
    // 1) 얼굴 기준: 얼굴 칸의 살색 화소 가운데 밝은 사분위의 밝기(f)와, 얼굴 살 전체의 평균 빛깔(fc)
    var X0 = (full ? .38 : .33) * W | 0, X1 = (full ? .62 : .67) * W | 0, Y0 = .10 * H | 0, Y1 = (full ? .235 : .33) * H | 0, hist = new Uint32Array(256), cnt = 0, f = 0, fc = [0, 0, 0];
    var warm = function () { return r > gg && gg > bb && r - bb >= 28 && r >= 60 && !(r > gg * 1.62 && r - bb > r * .6); };
    for (y = Y0; y < Y1; y++) for (x = X0; x < X1; x++) { z = (y * W + x) * 4; r = d[z]; gg = d[z + 1]; bb = d[z + 2]; if (warm()) { hist[Math.round(r * .3 + gg * .59 + bb * .11)]++; cnt++; } }
    if (cnt < n * .004) return false;
    for (s = 0, l = 255; l > 0; l--) { s += hist[l]; if (s >= cnt * .25) { f = l; break; } }
    if (!f) return false;
    for (k = 0, y = Y0; y < Y1; y++) for (x = X0; x < X1; x++) { z = (y * W + x) * 4; r = d[z]; gg = d[z + 1]; bb = d[z + 2]; if (warm()) { fc[0] += r; fc[1] += gg; fc[2] += bb; k++; } }
    var fl = (fc[0] * .3 + fc[1] * .59 + fc[2] * .11) || 1; fc = [fc[0] / fl, fc[1] / fl, fc[2] / fl];   // 밝기 1 일 때의 얼굴 빛깔
    var cx = W / 2 | 0;
    if (!m) {
      // 먼저 싸게 재 본다: 몸 칸의 살색 화소 가운데 밝은 사분위가 얼굴의 0.86배를 넘으면 멀쩡한 그림이다(대부분 여기서 끝난다. 제대로 그려진 그림은 0.92~1.15, 어둡게 그려진 그림은 0.57~0.75)
      var by0 = (full ? .30 : .40) * H | 0, by1b = (full ? .84 : .80) * H | 0, bh = new Uint32Array(256), bc = 0;
      for (y = by0; y < by1b; y += 2) for (x = 0; x < W; x += 2) { z = (y * W + x) * 4; r = d[z]; gg = d[z + 1]; bb = d[z + 2]; if (warm()) { bh[Math.round(r * .3 + gg * .59 + bb * .11)]++; bc++; } }
      if (bc > n * .001) { for (s = 0, l = 255; l > 0; l--) { s += bh[l]; if (s >= bc * .25) break; } if (l >= f * .86) return false; }
      // 그림만으로 살을 가려내야 할 때(이미 올라와 있는 그림)는, 가를 수 없는 두 경우에 손대지 않는다
      // ① 주황 유니폼: 살과 빛깔이 겹친다
      var ox0 = (full ? .43 : .40) * W | 0, ox1 = (full ? .57 : .60) * W | 0, oy0 = (full ? .34 : .55) * H | 0, oy1 = (full ? .46 : .80) * H | 0, on = 0, ot = 0;
      for (y = oy0; y < oy1; y += 2) for (x = ox0; x < ox1; x += 2) { z = (y * W + x) * 4; r = d[z]; gg = d[z + 1]; bb = d[z + 2]; ot++; if (r > 150 && r > gg * 1.45 && r - bb > r * .5) on++; }
      if (on > ot * .25) return false;
      // ② 긴 머리·묶은 머리: 턱 아래 목 옆으로 머리카락이 내려와 있으면, 어깨 위의 머리카락과 어둡게 그려진 살의 빛깔이 겹친다(턱 아래 목 옆은 짧은 머리라면 배경뿐이다)
      var hy0 = (full ? .213 : .295) * H | 0, hy1 = (full ? .2347 : .335) * H | 0, ha = (full ? .076 : .115) * W, hb = (full ? .158 : .24) * W, hc = (full ? .30 : .36) * W, hd = (full ? .40 : .46) * W, bg = 0, bn = 0, hn = 0, ht = 0;
      for (y = hy0; y < hy1; y++) for (k = -1; k <= 1; k += 2) for (x = hc; x < hd; x += 2) { z = (y * W + (cx + k * x | 0)) * 4; bg += d[z] * .3 + d[z + 1] * .59 + d[z + 2] * .11; bn++; }
      bg = bn ? bg / bn : 255;
      for (y = hy0; y < hy1; y++) for (k = -1; k <= 1; k += 2) for (x = ha; x < hb; x++) { z = (y * W + (cx + k * x | 0)) * 4; r = d[z]; bb = d[z + 2]; ht++; if (r * .3 + d[z + 1] * .59 + bb * .11 < bg * .72 || r - bb > r * .22) hn++; }
      if (hn > ht * .03) return false;
    }
    // 2) 흐린 성분(화소 잡음에 흔들리지 않게): 3×3 으로 흐린 R·G·B 와 그 밝기(L3), 5×5 로 흐린 밝기(Lb)
    var blur = function (src, rad) {
      var t = new Float32Array(n), o = new Float32Array(n), a, e, v;
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) { for (a = 0, e = -rad; e <= rad; e++) { v = x + e; a += src[y * W + (v < 0 ? 0 : v >= W ? W - 1 : v)]; } t[y * W + x] = a; }
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) { for (a = 0, e = -rad; e <= rad; e++) { v = y + e; a += t[(v < 0 ? 0 : v >= H ? H - 1 : v) * W + x]; } o[y * W + x] = a / ((2 * rad + 1) * (2 * rad + 1)); }
      return o;
    };
    var R = new Float32Array(n), G = new Float32Array(n), B = new Float32Array(n), L = new Float32Array(n), L3 = new Float32Array(n);
    for (i = 0; i < n; i++) { z = i * 4; R[i] = d[z]; G[i] = d[z + 1]; B[i] = d[z + 2]; L[i] = d[z] * .3 + d[z + 1] * .59 + d[z + 2] * .11; }
    var Rb = blur(R, 1), Gb = blur(G, 1), Bb = blur(B, 1), Lb = blur(L, 2);
    for (i = 0; i < n; i++) L3[i] = Rb[i] * .3 + Gb[i] * .59 + Bb[i] * .11;
    var skin = function (j) { var dd = Rb[j] - Bb[j]; return dd < 5 || Rb[j] < Gb[j] - 2 || Gb[j] < Bb[j] - 2 ? 0 : sst(5, 14, dd) * sst(.24, .34, dd / (Rb[j] || 1)); };   // 살빛인 정도(아주 어두운 살도 넣는다. 안 넣으면 그 자리만 검게 남아 얼룩이 진다)
    var lit = function (j) { return Rb[j] > Gb[j] && Gb[j] > Bb[j] && Rb[j] - Bb[j] >= 24 && Rb[j] - Bb[j] >= Rb[j] * .2; };                                                                                   // 밝은 살(머리 쪽 목)인지 볼 때 쓰는 살빛 조건
    // 3) 손댈 자리(가중치). 살 영역(m: 화소마다 0~1)을 받으면 그대로 쓴다(게임이 그릴 때는 정확한 영역을 안다). 없으면 그림에서 가려낸다: 목 아래(몸)의 살
    var w = new Float32Array(n), y0 = full ? .2345 : .335, y1 = full ? .250 : .365, wy, yy;   // 목 이음새(톱니 경계)가 지나가는 높이: 카드 0.355~0.37, 전신 0.245~0.253 (가운데 기준, 옆으로 갈수록 조금 높다)
    if (m) { for (i = 0; i < n; i++) w[i] = m[i]; }
    else {
      var yb = full ? .84 : 2;
      for (y = 0; y < H; y++) {
        yy = (y + .5) / H; wy = sst(y0, y1, yy) * (1 - sst(yb, yb + .02, yy));
        if (wy) for (x = 0; x < W; x++) { i = y * W + x; s = skin(i); if (s) w[i] = s * wy; }
      }
    }
    if (!m) {                                                                      // 그림에서 가려낸 살 영역은 가장자리가 한두 화소씩 들쭉날쭉하다 → 이웃 3×3 의 다수결로 고르게 한다
      var wb = blur(w, 1); for (i = 0; i < n; i++) w[i] = wb[i] >= .5 ? Math.max(w[i], Math.min(1, wb[i] * 1.3)) : 0;   // 살에 둘러싸인 어두운 점(빛깔이 거의 없어 살로 안 잡힌 화소)도 살로 친다
      wb = blur(w, 3); for (i = 0; i < n; i++) if (!(w[i] > 0) && wb[i] >= .7 && L3[i] < f * .35) w[i] = 1;                    // 살 한가운데의 새까만 점(겨드랑이 주름처럼 빛이 전혀 안 닿은 자리)도 살이다. 그대로 두면 밝아진 살 위에 검은 점으로 남는다
    }
    // 4) 목 이음새: 머리(얼굴과 함께 그려지는 목 윗부분, 제대로 그려진다)와 몸(어둡게 그려진 목 아랫부분)은 톱니 모양 경계로 만난다.
    //    경계가 지나가는 띠(yr 줄 언저리부터 ye 줄까지)에서 세로줄마다 가장 밝은 살(머리 쪽 목의 아랫부분)을 찾아, 그 빛깔(HR·HG·HB[x])과 높이(yc[x])를 잰다.
    //    그 높이보다 아래의 살은 그 빛깔까지 끌어올린다: 몸 쪽 목이 머리 쪽 목에 이어지고 톱니 무늬가 사라진다. 그 위(턱 밑 그늘 등 머리 쪽)는 건드리지 않는다
    var nx = Math.round(50 * pu), yr = Math.max(8, Math.round(y0 * H - 2 * pu)), ye = Math.min(H - 3, Math.round(y1 * H + 5 * pu)), p3 = Math.max(2, Math.round(3 * pu)), p6 = Math.max(3, Math.round(6 * pu));
    var HR = new Float32Array(W), HG = new Float32Array(W), HB = new Float32Array(W), yc = new Float32Array(W), hv = new Uint8Array(W), ns = 0, xl = -1, xr = -1, a, e, v, q, col = [], rts = [];
    for (x = Math.max(0, cx - nx); x <= Math.min(W - 1, cx + nx); x++) {
      for (col.length = 0, y = yr - p3; y <= ye; y++) { i = y * W + x; if (lit(i) && L3[i] >= f * .45 && !(m && m[i] > .3)) col.push(i); }
      if (col.length < p3) continue;
      col.sort(function (p, t) { return L3[t] - L3[p]; });
      for (a = 0, e = 0, v = 0, q = 0, k = 0; k < Math.max(3, col.length / 5 | 0); k++) { a += Rb[col[k]]; e += Gb[col[k]]; v += Bb[col[k]]; q += (col[k] - x) / W; }
      HR[x] = a / k; HG[x] = e / k; HB[x] = v / k; yc[x] = q / k; hv[x] = 1; ns++; if (xl < 0) xl = x; xr = x;
      if (Math.abs(x - cx) <= nx / 3) rts.push((HR[x] - HB[x]) / HR[x]);
    }
    var seam = ns >= 10 * pu && rts.length >= 5 * pu, hcn = null;
    if (seam) {
      // 가장자리 세로줄은 배경과 섞여 빛깔이 옅다(회색빛). 가운데 줄들보다 빛깔이 뚜렷이 옅은 줄은 버리고 안쪽 이웃 것을 쓴다. 빈 줄은 가장 가까운 줄의 값으로 채우고, 가로로 고르게 한다(세로줄 무늬가 생기지 않게)
      rts.sort(function (p, t) { return p - t; }); q = rts[rts.length >> 1] * .85;
      for (x = xl; x <= xr; x++) if (hv[x] && (HR[x] - HB[x]) / HR[x] < q) hv[x] = 0;
      var nh = new Int16Array(W), lastv = -1, sm = Math.max(1, Math.round(10 * pu)), tr = new Float32Array(W), tg2 = new Float32Array(W), tb = new Float32Array(W), ty = new Float32Array(W), cr = 0, cg = 0, cb = 0, cn = 0;
      for (x = xl; x <= xr; x++) { if (hv[x]) lastv = x; nh[x] = lastv; }
      for (lastv = -1, x = xr; x >= xl; x--) { if (hv[x]) lastv = x; if (lastv >= 0 && (nh[x] < 0 || lastv - x < x - nh[x])) nh[x] = lastv; }
      if (lastv < 0) seam = false;
      else {
        for (x = xl; x <= xr; x++) { tr[x] = HR[nh[x]]; tg2[x] = HG[nh[x]]; tb[x] = HB[nh[x]]; ty[x] = yc[nh[x]]; }
        for (x = xl; x <= xr; x++) {
          a = 0; e = 0; v = 0; q = 0; k = 0;
          for (i = Math.max(xl, x - sm); i <= Math.min(xr, x + sm); i++) { a += tr[i]; e += tg2[i]; v += tb[i]; q += ty[i]; k++; }
          HR[x] = a / k; HG[x] = e / k; HB[x] = v / k; yc[x] = Math.round(q / k); cr += HR[x]; cg += HG[x]; cb += HB[x]; cn++;
        }
        // 머리 쪽 목의 기준 밝기(밝은 쪽 사분위)와 빛깔(그 밝은 줄들의 평균, 밝기 1 기준). 몸 전체 빛깔의 기준으로도 쓴다: 제대로 그려진 몸은 이 빛깔이다
        var hls = []; for (x = xl; x <= xr; x++) hls.push(HR[x] * .3 + HG[x] * .59 + HB[x] * .11);
        hls.sort(function (p, t) { return p - t; }); var hq = hls[hls.length * 3 >> 2];
        for (cr = 0, cg = 0, cb = 0, x = xl; x <= xr; x++) { a = HR[x] * .3 + HG[x] * .59 + HB[x] * .11; if (a >= hq * .9) { cr += HR[x]; cg += HG[x]; cb += HB[x]; } }
        a = (cr * .3 + cg * .59 + cb * .11) || 1; hcn = [cr / a, cg / a, cb / a];
        // 턱 그늘이 드리운 세로줄: 경계에서는 잰 빛깔 그대로 잇고(H0: 위쪽 머리와 턱이 지지 않게), 아래로 내려가면서 밝은 쪽의 85% 까지 풀어 준다(H: 그늘이 가슴까지 길게 내려가지 않게). 그만큼 빛깔도 기준 빛깔 쪽으로 옮긴다
        var H0R = new Float32Array(HR), H0G = new Float32Array(HG), H0B = new Float32Array(HB);
        for (x = xl; x <= xr; x++) { a = HR[x] * .3 + HG[x] * .59 + HB[x] * .11; if (a < hq * .85) { e = 1 - a / (hq * .85); v = hq * .85; HR[x] = (HR[x] / a * (1 - e) + hcn[0] * e) * v; HG[x] = (HG[x] / a * (1 - e) + hcn[1] * e) * v; HB[x] = (HB[x] / a * (1 - e) + hcn[2] * e) * v; } }
        // 손댈 자리: 가장 밝은 살의 높이부터 띠 끝까지는 살이면 모두(머리 쪽 톱니든 몸이든), 그 위는 손대지 않는다
        for (x = xl; x <= xr; x++) {
          for (y = yr - p3 - p6; y < yc[x]; y++) w[y * W + x] = 0;
          for (y = yc[x]; y <= ye; y++) { i = y * W + x; if (skin(i) > .3 || lit(i) || (m && m[i] > .3)) w[i] = 1; else if (!m) w[i] = 0; }
        }
      }
    }
    // 목·가슴 V 영역(N): 이음새 띠의 살에서 시작해, 이어진 몸 살로 번져 나간다(유니폼 깃에서 멈춘다). 이 영역은 머리 쪽 목의 빛깔로 잇는다
    var N = null;
    if (seam) {
      N = new Uint8Array(n); var bx0 = Math.max(0, cx - Math.round(79 * pu)), bx1 = Math.min(W - 1, cx + Math.round(79 * pu)), by1 = Math.min(H - 1, Math.round(y1 * H + 75 * pu)), st = [], j;
      for (x = xl; x <= xr; x++) for (y = yc[x]; y <= ye; y++) { i = y * W + x; if (w[i] > .3) { N[i] = 1; st.push(i); } }
      while (st.length) {
        i = st.pop(); x = i % W; y = (i - x) / W;
        if (x > bx0) { j = i - 1; if (!N[j] && w[j] > .3) { N[j] = 1; st.push(j); } }
        if (x < bx1) { j = i + 1; if (!N[j] && w[j] > .3) { N[j] = 1; st.push(j); } }
        if (y < by1) { j = i + W; if (!N[j] && w[j] > .3) { N[j] = 1; st.push(j); } }
        if (y > yr) { j = i - W; if (!N[j] && w[j] > .3) { N[j] = 1; st.push(j); } }
      }
    }
    var rc = seam ? hcn : fc;                                                    // 몸 빛깔의 기준
    // 5) 몸 살의 밝기 분포(5·25·50·75·95 백분위). 제대로 그려진 그림은 얼굴 밝기의 0.58 · 0.74 · 0.84 · 0.95 · 1.02 배쯤이다
    hist = new Uint32Array(256); cnt = 0;
    for (i = 0; i < n; i++) if (w[i] > .6) { hist[Math.min(255, Math.round(Lb[i]))]++; cnt++; }
    if (cnt < n * .004) return false;
    var at = function (p) { var q = 0, t; for (t = 0; t < 256; t++) { q += hist[t]; if (q >= cnt * p) return t; } return 255; };
    var P = [at(.05), at(.25), at(.5), at(.75), at(.95)], REF = [.58, .74, .84, .95, 1.02];
    if (P[3] / f >= .80) return false;                                           // 멀쩡한 그림
    // 6) 밝기 대응표: 이 그림의 백분위 → 제대로 그려진 그림의 백분위(밝기 순서는 그대로 두고 범위만 옮긴다).
    //    가운데(MID)를 중심으로 명암을 CON 배로 눌러 옮긴다: 잘못 그려진 몸은 가장자리만 밝아서, 그대로 옮기면 테두리가 도드라지고 안쪽에 그늘이 남는다
    var MID = .96, CON = .65, DG = 1, DC = .08, DN = 1, MX = .8, FL = .3, xs = [0], ys = [FL * f], T = new Float32Array(256);
    for (k = 0; k < 5; k++) { xs.push(Math.max(xs[k] + .5, P[k])); ys.push((MID + (REF[k] - MID) * CON) * f); }
    xs.push(Math.max(xs[5] + .5, 255)); ys.push(Math.min(255, (MID + (REF[4] * 1.06 - MID) * CON) * f));
    for (l = 0, k = 0; l < 256; l++) { while (k < 5 && l > xs[k + 1]) k++; T[l] = ys[k] + (ys[k + 1] - ys[k]) * (l - xs[k]) / (xs[k + 1] - xs[k]); }
    // 7) 가장자리: 검은 유니폼 쪽으로는 번지지 않게 가중치를 살짝 흐리고 → 한 칸 깎고 → 다시 흐린다(가장자리 한두 화소는 약하게 걸린다).
    //    밝은 쪽(배경·흰 유니폼)과 목 이음새 위(같은 살)는 깎지 않는다: 그쪽으로는 번질 일이 없고, 깎으면 밝아진 살 둘레에 어두운 줄이 남는다
    var wp = new Float32Array(w), fb = f * .3;
    for (i = 0; i < n; i++) if (!(w[i] > 0) && L3[i] > fb) wp[i] = 1;
    if (seam) for (x = xl; x <= xr; x++) for (y = yc[x] - p6; y < yc[x]; y++) { i = y * W + x; if (lit(i)) wp[i] = 1; }
    var t1 = blur(wp, 1), t2 = new Float32Array(n), a2, e2, e3, v2;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { a2 = 1; for (e2 = -1; e2 <= 1; e2++) for (e3 = -1; e3 <= 1; e3++) { v2 = t1[Math.min(H - 1, Math.max(0, y + e2)) * W + Math.min(W - 1, Math.max(0, x + e3))]; if (v2 < a2) a2 = v2; } t2[y * W + x] = a2; }
    var ww = blur(t2, 1);
    for (i = 0; i < n; i++) ww[i] = w[i] > .02 ? Math.min(1, ww[i] * 1.06) : 0;
    // 8) 밝히기. 흐린 밝기를 대응표로 옮기고, 그 위에 잔무늬(화소 밝기 − 흐린 밝기)는 키우지 않고 그대로 얹는다
    //    (배율을 곱하면 어두운 자리의 잔무늬와 JPEG 잡음이 서너 배로 커져 줄무늬·얼룩이 된다. 잘못 그려진 몸은 옆에서 스치는 빛만 받아 살결이 유난히 도드라져 있다)
    //    빛깔은 흐린 빛깔을 쓰고, 많이 밝힌 화소일수록 기준 빛깔 쪽으로 옮긴다(어두운 살은 빛깔이 짙어 그대로 밝히면 주황빛이 된다).
    //    목 이음새 가까이는 대응표 대신 경계 바로 위(머리 쪽 목)의 빛깔을 그대로 잇고, 아래로 내려갈수록 대응표 쪽으로 옮겨 간다
    var TY = 120 * pu, TF = 12 * pu, hx0 = 56 * pu, hx1 = 79 * pu, p4 = 4 * pu;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      i = y * W + x; var wv = ww[i]; if (wv < .004) continue;
      var lb = Lb[i] < 1 ? 1 : Lb[i], li = lb | 0, tv = li >= 255 ? T[255] : T[li] + (T[li + 1] - T[li]) * (lb - li), gn = tv / lb; gn = gn < 1 ? 1 : gn > 6 ? 6 : gn;
      var det = (L[i] - lb) * DG, dm = tv * DC; det = det > dm ? dm : det < -dm ? -dm : det; var lo2 = tv + det, cb2 = L3[i] || 1, mx = MX * sst(1.05, 1.6, gn), zr = 0;
      var o0 = (Rb[i] / cb2 * (1 - mx) + rc[0] * mx) * lo2, o1 = (Gb[i] / cb2 * (1 - mx) + rc[1] * mx) * lo2, o2 = (Bb[i] / cb2 * (1 - mx) + rc[2] * mx) * lo2;
      if (seam && N[i]) {
        var xc = x < xl ? xl : x > xr ? xr : x, dy = y - ye - TF, na = (dy <= 0 ? 1 : Math.exp(-dy / TY)) * (1 - sst(hx0, hx1, Math.abs(x - cx)));
        var hd2 = sst(0, 24 * pu, y - yc[xc]), h0 = H0R[xc] + (HR[xc] - H0R[xc]) * hd2, h1 = H0G[xc] + (HG[xc] - H0G[xc]) * hd2, h2 = H0B[xc] + (HB[xc] - H0B[xc]) * hd2;
        var hl = h0 * .3 + h1 * .59 + h2 * .11, hk = hl > 1 ? 1 + det * DN * sst(ye, ye + p4 * 2, y) / hl : 1; if (hk < .5) hk = .5;   // 이음새 띠 안에서는 잔무늬를 얹지 않는다(그 자리의 잔무늬는 톱니 경계 자체다)
        o0 += (h0 * hk - o0) * na; o1 += (h1 * hk - o1) * na; o2 += (h2 * hk - o2) * na;
        if (y <= ye && x >= xl && x <= xr) zr = wv * sst(yc[x], yc[x] + p3, y);                               // 이음새 띠 안: 톱니 경계에 남는 밝은 점(압축 잡음)도 같은 빛깔로 눌러 준다
      }
      z = i * 4; o0 = R[i] + (o0 - R[i]) * wv; o1 = G[i] + (o1 - G[i]) * wv; o2 = B[i] + (o2 - B[i]) * wv;
      if (zr && R[i] > o0) o0 = R[i] + (o0 - R[i]) * zr; else if (R[i] > o0) o0 = R[i];
      if (zr && G[i] > o1) o1 = G[i] + (o1 - G[i]) * zr; else if (G[i] > o1) o1 = G[i];
      if (zr && B[i] > o2) o2 = B[i] + (o2 - B[i]) * zr; else if (B[i] > o2) o2 = B[i];
      d[z] = o0 > 255 ? 255 : o0; d[z + 1] = o1 > 255 ? 255 : o1; d[z + 2] = o2 > 255 ? 255 : o2;
    }
    // 9) 살 바로 바깥 한 줄: 살과 배경이 섞인 화소는 살빛이 옅어 손댈 자리에서 빠지는데, 그대로 두면 밝아진 살과 밝은 배경 사이에 어두운 테두리 줄로 남는다.
    //    이웃한 살(고친 뒤)보다도, 둘레의 살 아닌 화소보다도 어두운 화소만 그 둘 중 어두운 쪽까지 끌어올린다(검은 유니폼 쪽 화소는 둘레가 어두우니 건드리지 않는다. 목 이음새 위 머리 쪽도 건드리지 않는다)
    for (y = 2; y < H - 2; y++) for (x = 2; x < W - 2; x++) {
      i = y * W + x; if (w[i] > 0) continue;
      if (seam && x >= xl && x <= xr && y < yc[x] && y >= yr - p3 - p6) continue;
      a = 0; e = 0; v = 0; k = 0;
      for (var ey = -1; ey <= 1; ey++) for (var ex = -1; ex <= 1; ex++) { var j2 = i + ey * W + ex; if (w[j2] > .5) { z = j2 * 4; a += d[z]; e += d[z + 1]; v += d[z + 2]; k++; } }
      if (!k) continue;
      a /= k; e /= k; v /= k; var ls = a * .3 + e * .59 + v * .11, om = 0;
      for (ey = -2; ey <= 2; ey++) for (ex = -2; ex <= 2; ex++) { j2 = i + ey * W + ex; if (!(w[j2] > 0) && L[j2] > om) om = L[j2]; }
      q = ls < om ? ls : om; if (L[i] >= q - 6) continue;
      q /= ls; z = i * 4; d[z] = Math.max(d[z], Math.min(255, a * q)); d[z + 1] = Math.max(d[z + 1], Math.min(255, e * q)); d[z + 2] = Math.max(d[z + 2], Math.min(255, v * q));
    }
    g.putImageData(I, 0, 0);
    return true;
  }
