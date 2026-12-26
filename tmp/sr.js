  // 음영 본(本): 멀쩡하게 그려진 카드 65장에서 잰 값(2026-12-26). 카드·큰 상반신용(card)과 전신용(full)
  //  b: 자리마다 몸 살의 밝기 ÷ 얼굴 기준 밝기(0.3~1.3 을 0~255 로 적은 것). 가로 GW 칸 × 세로 GH 칸
  var SKF_SRC = { card: { GW: 33, GH: 47, b: 'r6qknpycnJycj4N3d3d3bl9UU1dXV1dXV1dbXnyXsbGxr62moJycnJycj4N3d3d3bl9UU1dXV1dXV1lcX3yXsbGxr6+oopycnJycj4N3d3d3bl9UU1dXV1dXV1pdaYWfsbGxr6+qpJ6cnJyck4d7d3d3bl9UU1dXV1dXWVxfc46osbGxr6+tpqCcnJycmIt/d3d3bl9UU1dXV1dXWl1gfJexsbGxr6+vqqSenJycnI+Dd3d3bl9UU1dXV1dZXF9qhZ+xsbGxr6+vraagnJycnI+Dd3d3bl9UU1dXV1daXWBzjqixsbGxr6+vr6iinJycnJOHe3d3bl9UU1dXV1lcX2J8l7GxsbGxsbCvr6qknpycnJiLf3d3bl9UU1dXV1pdYGqFn7GxsbGxsrGvr62moJycnJyPg3d3bl9UU1dXWVxfYnOOqLGxsbGxtbKwr6+qpJ6cnJyViX13bl9UU1dXWl1gaoWfsbGxsbGxtrOxr6+tpqCcnJycj4N3bl9UU1dZXF9ic46osbGxsbGxt7WysK+vqqSdnJyilYl3bl9UU1daXWBifJaxsbGxsbGxt7azsa+vq6WfnJyinI99bl9UU1lcX2JqhZ+xsbGxsbCut7e1srCvraagm5yiopuJdF9UU1pdYGh6lKixsbGxsK2quLe2s7GvraWfmpyiqKiafGJRWF9hYm6Jo7GxsbGwraahuLi3tbKwraSdmZueq6+qnINlZmtiZnuWqrGxsbCtpp+auLi4trSxraSdmJuhqLGxqpl9bmxcbICdqrGxsK2mn5iUtbe4uLa0r6mamp2ip6iyrqKRgWZmcoOcrbGwrKafmJSSs7W3uLi1uLGhnKCjpqajq6iZgXZwd4GHqbGqpJ6YlJKSsrO2ubu9u7ain6Gio6GiopqMiH98foWSoamjmZOSkJCQq62yub2/vriko6Sjop+fnJaOiIaEiIyTnKObjouJiYmJpKeusru/wLutqamopaCcmZOOiYmKjpOWlJiKf35+fn5+mZ2lq7S3uLWwrKyrqKGcmZOOiYuPkoyFfXp0cHFzc3NzlZWcoKimoqakm5ubmZiXmZOOiYyLin94b2BwaGtsbGxslZOZnJ+UgoV7g4iIiIqQlZOOhIF9fXVuZ2xwZ2pvb29vmpucoZ2JblBWYnB4eHyHkZOJenFsa2xvcXN0bnRycnJyn6GkqKWQYDhBSFZncHh/iot/a2FfYWdpcHRybnV2dnZ2n6GnqqqXZ0g4OkNUXGVoc3VvYVxcXF9ibHlvbXRzc3Nznp6mqaqaakVCOztETFVVXl9hW1tbW1tbYHhuam5ubm5unJ2kqKmZakxHRUVFRUVFTFNaWlpaWlpaXXNvaWdoaGhonJ+hpqWTZFRNSkhISEhIT1ZdXV1dXV1dYXd5a2VlZWVlnZ2ipp+GWlFOSklJSUhIT1ZdXV1dXV1dZoGAa2VkZGRknJ6jppxxUVBPTkxMTExLUlpiYmJiYmJiYYF8aWRkZGRkm5ykp5ptVlFRUVFRUVFQVVtiYmJiYmJibH13ZmJiYmJimJqjpZh3XFlZWVlZWVlYXGBmZmZmZmZmZ3lyY2FiYmJik5WgopaAZWBgYGBgYGBgYWJjY2NjY2Vob3dyZGNjY2NjkJGen5R/a2ZmZmZmZmZmZWRjY2NmaW5wdXd1Z2RkZGRkkpacnJR8amZmZmZmZmZmZWdoa2tucXZ4enx6a2ZlZWVll5mbnZV6Z2VlZWVlZWVlZmpucXF0d3l5eXt8a2VlZWVlmpqbnZh6ZmFhYWFhYWFhZWx0dnZ2dnZ2dnZ4aGRjY2Njl5eWmpp4XllZWVlZWVlZYWlycnJycnJycnR3ZmNjY2Njk5OTl5l3Uk5OTk5OTk5OWWNubm5ubm5ubm92Z2NiYmJikpKSlpl7UE5ISEhISEhIU15qampqampqamt2bWJgYGBgj4+RkZt/alhMRkZGRkZGUFtmZmZmZmZmZmp5cGBeXl5ejY2Nm5qCeGxgWVNMRkZGUFljY2NjY2NjY2Z8al1cXV1di4uQmpiEf3lzbWBTRkZGT1hhYWFhYWFhYWx4XltbXFxc' },
    full: { GW: 36, GH: 64, b: 'vb29vb2kjHR0dHR0dHR0dG5eUktPT09PT09PT09PcJGxsbGxvb29vb2slHx0dHR0dHR0dG5eUktPT09PT09PT09ae5yxsbGxvb29vb21nIR0dHR0dHR0dG5eUktPT09PT09PT09lhqaxsbGxvb29vb29rJR8dHR0dHR0dG5eUktPT09PT09PT1p7nLGxsbGxvb29vb29tZyEdHR0dHR0dG5eUktPT09PT09PWnCRprGxsbGxvb29vb29vayUfHR0dHR0dG5eUktPT09PT09PZYamsbGxsbGxvb29vb29vbWchHR0dHR0dG5eUktPT09PT09ae5yxsbGxsbGxvLy9vb29vb2slHx0dHR0dG5eUktPT09PT09lhqaxsbGxsa+turu8vb29vb21pIt7dHR0dG5eUktPT09PT1p7nLGxsbGxr6qluLm7vL29vb29tKOLe3R0dG5eUktPT09PWnCRprGxsbGvqqOeuLi5u7y9vb29vLKhint0dG5eUktPT09PZYamsbGxsa+qo56cuLi4ubu8vb29vbuxoIp7dG5eUktPT09ae5yxsbGxr6qjnpycuLi4uLm7vL29vby5sKCKe25eUktPT1pwkaaxsbGvqqOenJycuLi4uLi5u7y9vby7uK+ginVeUktPUmmKqLGxsa+qo56cnJycuLi4uLi4ubu8vby7trSsn3xnT1FXYYGftLGxr6qjnpycnJycuLi4uLi4uLm7vLy8tLGusqqKaWVhcI6ptLGvqqOenJycnJycuLi4uLi4uLi5u7y8sqynqrCnhnNthJ2vtK+qo56cnJycnJycuLi4uLi4uLi4ury8uKOkqKqllXZ6iaKzsamjnpycnJycnJycs7Ozs7Ozs7Oztru+uKelp6ijkIGBjZqoppuXlJSUlJSUlJSUqampqampqampqrG1sKadnaCekISBiouQh4aFhYWFhYWFhYWFo6Ojo6Ojo6Ojn6ObiImOlJqbk4mBg3tob29ycnJycnJycnJypKSkpKSkpKSkpaONX2h2gpCVkYl/fnZta2htbW1tbW1tbW1tqqqqqqqqqqqqra2UWFhlcXuDhYR8eHV4cXRwcHBwcHBwcHBwrKysrKysrKysra6VXlJYX2Zwdnx5eXl3cXV0dHR0dHR0dHR0ra2tra2tra2tq6mPXFdUVFReaXR0dHR1bnBwcHBwcHBwcHBwra2tra2tra2tr6V4ZlpUUlJeanV1dXVwdG1tbW1tbW1tbW1trq6urq6urq6urqNva2ZgXlpjbHl5eXl8fW1qampqampqampqqqqqqqqqqqqqqp98cnBvbWlvdoCAgICBempnZ2dnZ2dnZ2dnpqampqampqampZ2Benp6enZ4eoCAgICAdmdnZ2dnZ2dnZ2dnpKSkpKSkpKSkpJ6Ae3t7e3t9foCAgIB9eWxpaWlpaWlpaWlppaWlpaWlpaWlpaKBe3t7e3t8fn9/f3+Bf25qampqampqampqpqampqampqamqKOEgYKDgX59f4GBgYGAfWtpaWlpaWlpaWlppqampqampqamp6aOiouJhH17fX+AgICAe2ppaWlpaWlpaWlpoqKioqKioqKipKialJCLg316eXh3d3d5fG5qampqampqampqn5+fn5+fn5+fn6amlouDfXp6dnFtbW5xeGxmZmZmZmZmZmZmnZ2dnZ2dnZycnqOgjHp2c3NzbmlkZGRma19cXFxcXFxcXFxcnZ2dnZ2ZlpKSk5mYc2tvbW1tamdkY2JkbFRUU1NTU1NTU1NTnZ2ZlpOPjIiIiIODeGNjZGZmZWRiYF9gXFpTUU9PT09PT09Pk5OPjIiFgn5+fntwWFtcXGFkYF1aXVxbW1pXU1FPT09PT09PiIiFgn5+fn5+eW9gVU9STkxIR0hIUVZbW1taV1NRT09PT09Pfn5+fn5+fn5+dGRUTk5HOzE0Njs5Q0lPU1dbWldTUU9PT09Pfn5+fn5+foCBeGZUTEs/LRshKjMvNTxDR0xSVFJQTk5PT09Pfn5+gIGCgoSFgXVgUUg2JRQoNT4yMTQ2PENKTExLSkpMTExMgoKChIWHh4iJi4N0Xk82JRcrO0Y7NjQ4O0BDRERERUdISEhIh4eHiImLi4uLi4uDdFFDHh4wQk9KODo/QENEREREREREREREkZGRkZGRkZGRkZGRioFYMCo4SFVbZlhGREZGRkZGRkZGRkZGmZmZmZmZmZmZmZmZm45gOTNCUWR2e2VOUFBQUFBQUFBQUFBQoaGhoaGhoaGhoaGhoY9iQz1OX3GChHFjXFxcXFxcXFxcXFxcoaGhoaGhoaGhoaGhoZhvTUhZaoCHkIFqZGRkZGRkZGRkZGRknZ2dnZ2dnZ2dnZ2dnppzVE9fb4OIk4VmYWFhYWFhYWFhYWFhmZmZmZmZmZmZmZmZmphvVU9ebXqGkYVhW1tbW1tbW1tbW1tblZWVlZWVlZWVlZWVlpNmTktaanyCjIVcVlZWVlZWVlZWVlZWkpKSkpKSkpKSkpKSko5fR0VYan6AjYFZUlJSUlJSUlJSUlJSkJCQkJCQkJCQkJCQkIxaRURXa4CDjIVaVlBQUFBQUFBQUFBQj4+Pj4+Pj4+Pj4+Qk45bTUdYbISKkod2YlZPT09PT09PT09Pj4+Pj4+Pj4+Pj5CSloBqUE1ccIiPj42CdWJWT09PT09PT09Pj4+Pj4+Pj4+PkJKWmIFqUlBid4+TkY2JgnViVk9PT09PT09Pj4+Pj4+Pj4+QkpaYmYFqUlJnfZOWkY2JiYJ1YlZPT09PT09Pj4+Pj4+Pj5CSlpiZmYFqUlJpf5aWkY2JiYmCdWJWT09PT09Pj4+Pj4+PkJKWmJmZmYFqUlJpf5aWkY2JiYmJgnViVk9PT09Pj4+Pj4+QkpaYmZmZmYFqUlJpf5aWkY2JiYmJiYJ1YlZPT09Pj4+Pj5CSlpiZmZmZmYFqUlJpf5aWkY2JiYmJiYmCdWJWT09Pj4+PkJKWmJmZmZmZmYFqUlJpf5aWkY2JiYmJiYmJgnViVk9Pj4+PkZSYmZmZmZmZmYFqUlJpf5aWkY2JiYmJiYmJiYJvXE9P' } }, SKF = null;
  function skinField(full) {
    if (!SKF) { SKF = {}; for (var k in SKF_SRC) { var s = SKF_SRC[k], t = atob(s.b), u = new Uint8Array(t.length), i; for (i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); SKF[k] = { GW: s.GW, GH: s.GH, b: u }; } }
    return SKF[full ? 'full' : 'card'];
  }
  function skinRelight(c, m) {
    var W = c.width, H = c.height;
    if (!W || !H || W * H > 900000) return false;
    var g = c.getContext('2d', { willReadFrequently: true });
    var I = g.getImageData(0, 0, W, H), d = I.data, n = W * H, full = H / W > 1.6, x, y, z, i, k, r, gg, bb, l, s;
    var pu = full ? H / 800 * .9 : H / 462;                                    // 길이 단위: 선수 카드(330×462)에서의 1화소
    var sst = function (a, e, v) { var t = (v - a) / (e - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
    // 1) 얼굴 기준: 얼굴 칸의 살색 화소 가운데 밝은 사분위의 밝기(f)와, 얼굴 살 전체의 평균 빛깔(fc)
    var X0 = (full ? .38 : .33) * W | 0, X1 = (full ? .62 : .67) * W | 0, Y0 = .10 * H | 0, Y1 = (full ? .235 : .33) * H | 0, hist, cnt, f = 0, fc = [0, 0, 0];
    var warm = function () { return r > gg && gg > bb && r - bb >= 28 && r >= 60 && !(r > gg * 1.62 && r - bb > r * .6); };
    var ref = function () {                                                       // (얼굴에 채움빛을 넣은 뒤에 한 번 더 잰다)
      var c0 = 0, c1 = 0, c2 = 0, fl; hist = new Uint32Array(256); cnt = 0; f = 0;
      for (y = Y0; y < Y1; y++) for (x = X0; x < X1; x++) { z = (y * W + x) * 4; r = d[z]; gg = d[z + 1]; bb = d[z + 2]; if (warm()) { hist[Math.round(r * .3 + gg * .59 + bb * .11)]++; cnt++; c0 += r; c1 += gg; c2 += bb; } }
      if (cnt < n * .004) return false;
      for (s = 0, l = 255; l > 0; l--) { s += hist[l]; if (s >= cnt * .25) { f = l; break; } }
      if (!f) return false;
      fl = (c0 * .3 + c1 * .59 + c2 * .11) || 1; fc = [c0 / fl, c1 / fl, c2 / fl]; return true;   // fc: 밝기 1 일 때의 얼굴 빛깔
    };
    if (!ref()) return false;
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
    }
    // ② 긴 머리·묶은 머리: 턱 아래 목 옆으로 머리카락이 내려와 있으면, 어깨 위의 머리카락과 어둡게 그려진 살의 빛깔이 겹친다(턱 아래 목 옆은 짧은 머리라면 배경뿐이다)
    var hy0 = (full ? .213 : .295) * H | 0, hy1 = (full ? .2347 : .335) * H | 0, ha = (full ? .076 : .115) * W, hb = (full ? .158 : .24) * W, hc = (full ? .30 : .36) * W, hd = (full ? .40 : .46) * W, bg = 0, bn = 0, hn = 0, ht = 0;
    for (y = hy0; y < hy1; y++) for (k = -1; k <= 1; k += 2) for (x = hc; x < hd; x += 2) { z = (y * W + (cx + k * x | 0)) * 4; bg += d[z] * .3 + d[z + 1] * .59 + d[z + 2] * .11; bn++; }
    bg = bn ? bg / bn : 255;
    for (y = hy0; y < hy1; y++) for (k = -1; k <= 1; k += 2) for (x = ha; x < hb; x++) { z = (y * W + (cx + k * x | 0)) * 4; r = d[z]; bb = d[z + 2]; ht++; if (r * .3 + d[z + 1] * .59 + bb * .11 < bg * .72 || r - bb > r * .22) hn++; }
    var longhair = hn > ht * .03;
    if (!m && longhair) return false;
    // 2) 흐린 성분(화소 잡음에 흔들리지 않게): 3×3 으로 흐린 R·G·B 와 그 밝기(L3), 5×5 로 흐린 밝기(Lb)
    var blur = function (src, rad) {                                             // 상자 흐림(가로 → 세로, 가장자리는 끝 화소를 늘려서). 창을 밀면서 더하고 빼므로 반지름이 커도 느려지지 않는다
      var t = new Float32Array(n), o = new Float32Array(n), a, e, v, p, k2 = (2 * rad + 1) * (2 * rad + 1);
      for (y = 0; y < H; y++) { p = y * W; for (a = src[p] * (rad + 1), e = 1; e <= rad; e++) a += src[p + (e < W ? e : W - 1)]; for (x = 0; x < W; x++) { t[p + x] = a; v = x + rad + 1; a += src[p + (v < W ? v : W - 1)]; v = x - rad; a -= src[p + (v > 0 ? v : 0)]; } }
      for (x = 0; x < W; x++) { for (a = t[x] * (rad + 1), e = 1; e <= rad; e++) a += t[(e < H ? e : H - 1) * W + x]; for (y = 0; y < H; y++) { o[y * W + x] = a / k2; v = y + rad + 1; a += t[(v < H ? v : H - 1) * W + x]; v = y - rad; a -= t[(v > 0 ? v : 0) * W + x]; } }
      return o;
    };
    var mm = function (src, big, msk, rad, x0, x1, y0b, y1b) {                    // 칸(x0~x1, y0b~y1b) 안에서 둘레 rad 화소의 가장 밝은(big) / 가장 어두운 값. msk 를 주면 그 화소들만 센다
      var t = new Float32Array(n), o = new Float32Array(n), a, e, v, ya = Math.max(0, y0b - 2 * rad), yb = Math.min(H - 1, y1b + 2 * rad), xa = Math.max(0, x0 - 2 * rad), xb = Math.min(W - 1, x1 + 2 * rad);
      for (y = ya; y <= yb; y++) for (x = xa; x <= xb; x++) { i = y * W + x; a = msk && !msk[i] ? 0 : src[i]; for (e = -rad; e <= rad; e++) { v = x + e; if (v < xa || v > xb || (msk && !msk[y * W + v])) continue; v = src[y * W + v]; if (big ? v > a : v < a) a = v; } t[i] = a; }
      for (y = ya; y <= yb; y++) for (x = xa; x <= xb; x++) { a = t[y * W + x]; for (e = -rad; e <= rad; e++) { v = y + e; if (v < ya || v > yb) continue; v = t[v * W + x]; if (big ? v > a : v < a) a = v; } o[y * W + x] = a; }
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
    // 3-1) 고칠 그림인지: 몸 살의 밝기 분포에서 밝은 사분위가 얼굴의 0.80배에 못 미치면 어둡게 그려진 그림이다(제대로 그려진 그림은 0.95배쯤)
    hist = new Uint32Array(256); cnt = 0;
    for (i = 0; i < n; i++) if (w[i] > .6) { hist[Math.min(255, Math.round(Lb[i]))]++; cnt++; }
    if (cnt < n * .004) return false;
    for (s = 0, l = 0; l < 256; l++) { s += hist[l]; if (s >= cnt * .75) break; }
    if (l / f >= .80) return false;                                              // 멀쩡한 그림
    var FD = skinField(full), samp = function (A, GW, GH, u, v) {                // 본에서 값 읽기(칸 사이는 부드럽게 잇는다). u·v: 칸 좌표
      u -= .5; v -= .5; if (u < 0) u = 0; else if (u > GW - 1) u = GW - 1; if (v < 0) v = 0; else if (v > GH - 1) v = GH - 1;
      var p0 = u | 0, q0 = v | 0, p1 = p0 < GW - 1 ? p0 + 1 : p0, q1 = q0 < GH - 1 ? q0 + 1 : q0, a = u - p0, b = v - q0;
      return (A[q0 * GW + p0] * (1 - a) + A[q0 * GW + p1] * a) * (1 - b) + (A[q1 * GW + p0] * (1 - a) + A[q1 * GW + p1] * a) * b;
    };
    // 3-2) 얼굴 채움빛 준비. 몸을 어둡게 그린 기기는 얼굴도 주변광이 빠져 옆쪽(뺨·턱 밑)이 제 밝기보다 어둡게 나온다(실제 카드: 그늘 쪽 뺨이 제 밝기의 절반, 턱 밑은 검은 띠).
    //      머리카락이 살빛(갈색·금발)이거나 얼굴 옆으로 내려와 있으면 살과 가를 수 없어 하지 않는다
    var lsk = function (j) { var dd = Rb[j] - Bb[j]; return Rb[j] > Gb[j] && Gb[j] > Bb[j] && dd >= 20 && dd >= Rb[j] * .18; };
    var FG = .85, FCAP = .2, FDZ = .06, FB = .45, FC1 = .19, FC2 = 1.07, FC3 = .03, FC4 = 1.75, FC5 = .38, FC6 = .18, JX = 18, JH = 50, q90 = 0, hairy = 0, ht2 = 0, cv, pass, filled = false;
    hist = new Uint32Array(256); cnt = 0;
    for (y = Y0; y < Y1; y++) for (x = X0; x < X1; x++) { i = y * W + x; if (lsk(i)) { hist[Math.min(255, Math.round(L3[i]))]++; cnt++; } }
    for (s = 0, l = 255; l > 0; l--) { s += hist[l]; if (s >= cnt * .10) { q90 = l; break; } }
    for (y = (full ? .055 : .07) * H | 0; y < ((full ? .075 : .10) * H | 0); y++) for (x = cx - (full ? .03 : .045) * W | 0; x < cx + (full ? .03 : .045) * W; x++) { i = y * W + x; ht2++; if (lsk(i) && L3[i] >= q90 * .22) hairy++; }   // 정수리 쪽(머리카락 자리)이 살빛인가
    var fillOn = FG > 0 && q90 > 0 && hairy < ht2 * .25 && !longhair;
    for (pass = 0; pass < 2; pass++) {                                            // 목 이음새를 두 번 잰다: 먼저 재서 어디까지가 머리 쪽인지 알고 → 얼굴·목 윗부분을 밝힌 뒤 → 밝아진 빛깔로 다시 잰다
    // 4) 목 이음새: 머리(얼굴과 함께 그려지는 목 윗부분, 제대로 그려진다)와 몸(어둡게 그려진 목 아랫부분)은 톱니 모양 경계로 만난다.
    //    경계가 지나가는 띠(yr 줄 언저리부터 ye 줄까지)에서 세로줄마다 가장 밝은 살(머리 쪽 목의 아랫부분)을 찾아, 그 빛깔(HR·HG·HB[x])과 높이(yc[x])를 잰다.
    //    그 높이보다 아래의 살은 그 빛깔까지 끌어올린다: 몸 쪽 목이 머리 쪽 목에 이어지고 톱니 무늬가 사라진다. 그 위(턱 밑 그늘 등 머리 쪽)는 건드리지 않는다
    var nx = Math.round(50 * pu), yr = Math.max(8, Math.round(y0 * H - 2 * pu)), ye = Math.min(H - 3, Math.round(y1 * H + 5 * pu)), p3 = Math.max(2, Math.round(3 * pu)), p6 = Math.max(3, Math.round(6 * pu));
    var HR = new Float32Array(W), HG = new Float32Array(W), HB = new Float32Array(W), yc = new Float32Array(W), hv = new Uint8Array(W), ns = 0, xl = -1, xr = -1, a, e, v, q, col = [], rts = [];
    for (x = Math.max(0, cx - nx); x <= Math.min(W - 1, cx + nx); x++) {
      for (col.length = 0, y = yr - p3; y <= ye; y++) { i = y * W + x; if (lit(i) && L3[i] >= f * .45 && !(m && m[i] > .3)) col.push(i); }
      if (col.length < p3) continue;
      col.sort(function (p, t) { return L3[t] - L3[p]; });
      for (q = 0, k = 0; k < Math.max(3, col.length / 5 | 0); k++) q += (col[k] - x) / W;                    // 높이: 가장 밝은 5분의 1 이 있는 줄
      yc[x] = q / k;
      for (a = 0, e = 0, v = 0, k = 0; k < Math.max(3, col.length >> 1); k++) { a += Rb[col[k]]; e += Gb[col[k]]; v += Bb[col[k]]; }   // 빛깔: 밝은 쪽 절반의 평균(가장 밝은 것만 쓰면 이음새 바로 아래가 위보다 밝아져 가는 줄이 보인다)
      HR[x] = a / k; HG[x] = e / k; HB[x] = v / k; hv[x] = 1; ns++; if (xl < 0) xl = x; xr = x;
      if (Math.abs(x - cx) <= nx / 3) rts.push((HR[x] - HB[x]) / HR[x]);
    }
    var seam = ns >= 10 * pu && rts.length >= 5 * pu, hcn = null;
    if (seam) {
      // 가장자리 세로줄은 배경과 섞여 빛깔이 옅다(회색빛). 가운데 줄들보다 빛깔이 뚜렷이 옅은 줄은 버리고 안쪽 이웃 것을 쓴다. 빈 줄은 가장 가까운 줄의 값으로 채우고, 가로로 고르게 한다(세로줄 무늬가 생기지 않게)
      rts.sort(function (p, t) { return p - t; }); q = rts[rts.length >> 1] * .85;
      for (x = xl; x <= xr; x++) if (hv[x] && (HR[x] - HB[x]) / HR[x] < q) hv[x] = 0;
      var nh = new Int16Array(W), lastv = -1, sm = Math.max(1, Math.round(5 * pu)), tr = new Float32Array(W), tg2 = new Float32Array(W), tb = new Float32Array(W), ty = new Float32Array(W), cr = 0, cg = 0, cb = 0, cn = 0;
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
      if (pass || !fillOn) break;
      // 얼굴 채움빛(위에서 준비한 것). 몸을 어둡게 그린 기기는 머리에도 "주변광"이 빠져 있다: 실제 카드에서 재 보니, 제대로 그린 그림과의 차이가 얼굴 어디서나 거의 같은 양의 빛이었다(빛의 양으로 0.10~0.17. 그래서 밝은 이마는 조금, 어두운 뺨과 턱 밑은 많이 어두워 보인다).
      //  그 빠진 빛의 양(a0) 하나만 찾아서 얼굴·목 윗부분 살에 고르게 더한다(화면 밝기가 아니라 빛의 양으로 더한다: 밝기^2.2). 얼굴이 멀쩡한 그림은 그 양이 0 에 가깝게 나와 그대로 둔다.
      //  같은 캐릭터를 제대로 그리는 기기로 그린 그림과 견주면, 이렇게 고친 얼굴은 화소 평균 차이가 30 → 13 으로 줄고 이마·뺨·턱 밑의 빛깔이 3~5% 안으로 맞는다
      var hy0 = (full ? .06 : .04) * H | 0, hyB = yr - p3, hyE = ye, yN = hyB - p6, p4f = 4 * pu, hxa = (full ? .36 : .27) * W | 0, hxb = Math.ceil((full ? .64 : .73) * W);   // 머리가 들어 있는 칸
      var yG = (full ? .181 : .255) * H, yJ = function (px) { var t = (Math.abs(px - cx) - JX * pu) * 2.2, u = yN - (yN - yG) * sst(13 * pu, 21 * pu, Math.abs(px - cx)); t = yN - (t <= 0 ? 0 : t > JH * pu ? JH * pu : t); return t < u ? t : u; };   // 턱선: 가운데(코·입·턱)는 턱 밑, 뺨 쪽은 안경 아래(yG), 더 옆은 귀 쪽으로 올라간다. 그 아래에서는 아주 어두운 그늘도 살로 치고, 가는 어두운 줄도 살의 그늘로 본다(잘못 그려진 얼굴은 가장자리 바로 안쪽에 검은 띠가 있다)
      var LIN = new Float32Array(256), toD = function (t) { return t <= 0 ? 0 : t >= 1 ? 255 : 255 * Math.pow(t, 1 / 2.2); };
      for (k = 0; k < 256; k++) LIN[k] = Math.pow(k / 255, 2.2);
      var hw = new Float32Array(n), ha = new Float32Array(n), hl = new Float32Array(n), yE = (full ? .1475 : .205) * H | 0, yT = (full ? .191 : .27) * H | 0, rr = Math.max(2, Math.round(8 * pu)), tl, xc2, a0 = 0, be = 1e30, ca, er, c0, c1, c2;
      for (y = hy0; y <= hyE; y++) for (x = hxa; x < hxb; x++) {
        i = y * W + x; xc2 = x < xl ? xl : x > xr ? xr : x;
        if (y < hyB ? lsk(i) && L3[i] >= q90 * (y > yJ(x) - p4f ? .09 : .22) : seam ? y < yc[xc2] && (skin(i) > .3 || lit(i)) : lit(i) && L3[i] >= f * .45 && !(m && m[i] > .3)) { hw[i] = 1; ha[i] = 1; hl[i] = LIN[Math.min(255, Math.round(L3[i]))]; }   // 머리 쪽 살(이음새 띠 안에서는 이음새 위쪽만)
        else if (y >= yE && y < hyB && lsk(i) && L3[i] >= q90 * .09) ha[i] = 1;          // 눈 아래로는 아주 어두운 살(그늘 쪽 얼굴 가장자리)에도 빛을 더한다. 빛의 양을 찾을 때는 세지 않는다(hw)
      }
      var ws = blur(blur(hw, rr), rr), ls = blur(blur(hl, rr), rr), sf = blur(ha, 2), ql = LIN[q90], rc = Math.max(2, Math.round(3 * pu));
      // 가늘고 어두운 것(안경테·눈동자·짙은 눈썹)을 가려내는 밝기(cl): 가로·세로·대각선 네 방향마다 "양쪽 rc 화소 안에 있는 살의 가장 밝은 값" 가운데 어두운 쪽을 구하고, 네 방향 중 가장 큰 값을 쓴다.
      //  양옆이 모두 밝은 살인 가는 줄(안경테)은 둘레 살의 밝기가 나오고, 넓은 그늘이나 얼굴 가장자리의 그늘(한쪽은 배경)은 제 밝기가 나온다. 화소의 밝기가 이 값보다 훨씬 어두우면 살이 아닌 것이다
      var cl = new Float32Array(n), DS = [1, W, W + 1, W - 1], m1, m2, j;
      for (y = hy0; y <= hyE; y++) for (x = hxa; x < hxb; x++) {
        i = y * W + x; er = L[i];
        for (k = 0; k < 4; k++) { for (m1 = 0, m2 = 0, e = 1; e <= rc; e++) { j = i + DS[k] * e; if (ha[j] && L[j] > m1) m1 = L[j]; j = i - DS[k] * e; if (ha[j] && L[j] > m2) m2 = L[j]; } if (m2 < m1) m1 = m2; if (m1 > er) er = m1; }
        cl[i] = er;
      }
      // 빠진 빛의 양 찾기: 눈 아래 얼굴(뺨·코·입·턱)의 살에서 큰 흐름 밝기의 분포(어두운 쪽 5·10·25·50%째 ÷ 밝은 쪽 밝기)를 잰다. 멀쩡한 카드는 이 네 값이 거의 같다(본: FCN. 사진 얼굴이든 아니든).
      //  주변광이 빠지면 어두운 쪽이 훨씬 아래로 떨어진다. 빛을 a 만큼 더했을 때 네 값이 본과 가장 가까워지는 a 를 고른다(멀쩡한 표본 39장에서는 0.06 을 넘지 않고, 실제 카드는 0.1 안팎이 나온다)
      var FCN = full ? [.416, .441, .559, .741] : [.426, .446, .604, .775], lh = new Uint32Array(256), ln = 0, D4 = [0, 0, 0, 0], PQ = [.05, .10, .25, .50];
      for (y = Math.max(hy0, yE); y < hyB; y++) for (x = hxa; x < hxb; x++) { i = y * W + x; if (hw[i] && ws[i] > .3) { k = ls[i] / ws[i] / ql * 200 | 0; lh[k > 255 ? 255 : k]++; ln++; } }
      if (ln < 60 * pu * pu) break;
      for (s = 0, k = 0, l = 0; l < 256 && k < 4; l++) { s += lh[l]; while (k < 4 && s >= ln * PQ[k]) D4[k++] = (l + .5) / 200 * ql; }
      for (ca = 0; ca <= .2501; ca += .005) { er = 0; for (k = 0; k < 4; k++) er += Math.abs((D4[k] + ca) / (ql + ca) - FCN[k]); if (er < be) { be = er; a0 = ca; } }
      if (a0 < (full ? FDZ + .01 : FDZ)) break;                                    // 이보다 적으면 멀쩡한 얼굴로 본다
      a0 *= FG; if (a0 > FCAP) a0 = FCAP; filled = true;
      // 얼굴·목의 바깥 가장자리(배경과 맞닿은 줄)는 살과 배경이 한 화소에 섞여 있고, 압축 때문에 배경 쪽 한 줄은 배경보다 밝게, 살 쪽 한 줄은 살보다 어둡게 튀어 있다.
      //  그런 화소에 빛을 똑같이 더하면 배경 쪽은 흰 테두리가 되고 살 쪽은 검은 톱니로 남는다. 그래서 둘레(7×7)의 배경 빛깔(b)과 안쪽(9×9) 살 빛깔(S)을 재서, 이 화소가 살을 얼마나 담고 있는지(b 에서 S 로 가는 길의 어디쯤인가)만큼만 더한다
      var BG = new Float32Array(n), bR = new Float32Array(n), bG = new Float32Array(n), bB = new Float32Array(n), HS = new Float32Array(n), sR = new Float32Array(n), sG = new Float32Array(n), sB = new Float32Array(n), bgn, sn, al, e0, e1, e2;
      for (y = hy0; y <= hyE; y++) for (x = Math.max(0, hxa - 5); x < Math.min(W, hxb + 5); x++) { i = y * W + x; if (Math.abs(R[i] - G[i]) < 16 && Math.abs(G[i] - B[i]) < 18 && L[i] > f * .6) { BG[i] = 1; bR[i] = R[i]; bG[i] = G[i]; bB[i] = B[i]; } }
      bgn = blur(BG, 3); bR = blur(bR, 3); bG = blur(bG, 3); bB = blur(bB, 3);
      for (y = hy0; y <= hyE; y++) for (x = hxa; x < hxb; x++) { i = y * W + x; if (ha[i] && bgn[i] < .01) { HS[i] = 1; sR[i] = R[i]; sG[i] = G[i]; sB[i] = B[i]; } }
      sn = blur(HS, 4); sR = blur(sR, 4); sG = blur(sG, 4); sB = blur(sB, 4);
      for (y = hy0; y <= hyE; y++) for (x = hxa; x < hxb; x++) {
        i = y * W + x; if (ws[i] < .15) continue;
        if (y >= hyB && (seam ? y >= yc[x < xl ? xl : x > xr ? xr : x] : !hw[i])) continue;   // 이음새 아래(몸 쪽)는 여기서 건드리지 않는다
        cv = ha[i] ? sst(.15, .45, sf[i]) : sst(.4, .8, sf[i]);                            // 살인 화소에는 다 더하고(가장자리의 그늘진 살까지), 살과 배경·머리카락이 섞인 화소에는 둘레에 살이 많을 때만 더한다(밝은 테두리가 생기지 않게)
        tl = cl[i] > 1 ? LIN[Math.min(255, Math.round(L[i]))] / LIN[Math.min(255, Math.round(cl[i]))] : 1; if (tl > 1) tl = 1;   // 이 화소에 살이 든 만큼(안경테·눈썹은 조금만)
        tl = sst(.2, .6, tl);                                                          // 둘레 살보다 조금 어두운 것(주름·옅은 그늘)은 살이다: 다 더한다. 훨씬 어두운 것(안경테·눈동자·짙은 눈썹)에는 더하지 않는다
        tl += (1 - tl) * sst(yJ(x) - p4f, yJ(x) + p4f, y);                              // 턱선 아래(목)에는 그런 것이 없다: 턱 밑의 가는 그늘 띠까지 다 더한다
        al = -1;
        if (bgn[i] > .015 && sn[i] > .01) {                                             // 배경과 맞닿은 줄: 살이 든 만큼(al)
          e0 = sR[i] / sn[i] - (c0 = bR[i] / bgn[i]); e1 = sG[i] / sn[i] - (c1 = bG[i] / bgn[i]); e2 = sB[i] / sn[i] - (c2 = bB[i] / bgn[i]); er = e0 * e0 + e1 * e1 + e2 * e2;
          if (er >= 300) {
            al = ((R[i] - c0) * e0 + (G[i] - c1) * e1 + (B[i] - c2) * e2) / er; al = al < 0 ? 0 : al > 1 ? 1 : al;
            if (y >= yE && (y >= yT || y > yJ(x) - p4f) && (sn[i] >= .12 || (R[i] > G[i] && G[i] >= B[i] && R[i] - B[i] >= R[i] * (al >= 1 ? .3 : .14)))) { cv = al; tl = 1; }   // 귀 아래(턱·목)의 가장자리: 살보다도 어둡게 튄 검붉은 화소는 그늘진 살이다(다 더한다). 빛깔이 없는 검은 것(머리카락)과 그 위(관자놀이·귀: 안경다리)는 줄이기만 한다
            else if (al < cv) cv = al;
            if (al < .2 && L[i] > c0 * .3 + c1 * .59 + c2 * .11 + 6) {                        // 배경 쪽으로 밝게 튄 줄은 배경 빛깔로 눌러 준다(얼굴이 밝아지면 연분홍 테두리로 보인다)
              er = .8 * (1 - al / .2); z = i * 4; d[z] = R[i] += (c0 - R[i]) * er; d[z + 1] = G[i] += (c1 - G[i]) * er; d[z + 2] = B[i] += (c2 - B[i]) * er; L[i] = R[i] * .3 + G[i] * .59 + B[i] * .11;
            }
          }
        }
        if (cv < .02) continue;
        ca = ls[i] / ws[i] / ql; k = a0 * (1 + FB * (1 - (ca > 1 ? 1 : ca))) * cv * tl; if (k < .002) continue;       // 어두운 자리일수록 조금 더(실제로 잰 값: 이마·코 0.10~0.12, 뺨·턱 밑 0.14~0.17)
        if (al >= 0 && sn[i] > .02) { c0 = LIN[Math.min(255, Math.round(sR[i] / sn[i]))] || .001; c1 = LIN[Math.min(255, Math.round(sG[i] / sn[i]))] / c0; c2 = LIN[Math.min(255, Math.round(sB[i] / sn[i]))] / c0; }   // 가장자리 화소는 안쪽 살의 빛깔로(제 빛깔에는 배경이 섞여 있다)
        else { c0 = LIN[Math.min(255, Math.round(Rb[i]))] || .001; c1 = LIN[Math.min(255, Math.round(Gb[i]))] / c0; c2 = LIN[Math.min(255, Math.round(Bb[i]))] / c0; }
        c1 = FC1 + FC2 * c1; c1 = c1 > .95 ? .95 : c1 < FC5 ? FC5 : c1; c2 = FC3 + FC4 * c2; c2 = c2 > .80 ? .80 : c2 < FC6 ? FC6 : c2; if (c2 > c1) c2 = c1; c0 = 1 / (.3 + .59 * c1 + .11 * c2);                         // 더하는 빛의 빛깔: 그 자리 살빛에 따뜻한 흰빛을 섞는다(밝은 자리일수록 흰빛 쪽. 실제로 잰 "빠진 빛"이 그랬다: 그늘진 뺨은 살빛, 이마는 흰빛에 가깝다)
        z = i * 4; R[i] = toD(LIN[Math.round(R[i])] + k * c0); G[i] = toD(LIN[Math.round(G[i])] + k * c0 * c1); B[i] = toD(LIN[Math.round(B[i])] + k * c0 * c2);
        L[i] = R[i] * .3 + G[i] * .59 + B[i] * .11; d[z] = R[i]; d[z + 1] = G[i]; d[z + 2] = B[i];
      }
      // 그늘 쪽 얼굴 가장자리의 검붉은 점: 어두운 살과 밝은 배경이 맞닿은 줄에는 압축(JPEG) 때문에 살보다도 훨씬 어두운 화소가 박혀 있다(빛깔이 아주 짙은 검붉은색. 어두운 그림에서는 눈에 안 띄지만 살이 밝아지면 톱니처럼 남는다).
      //  배경과 살이 함께 닿아 있는 그런 화소는 둘레의 (밝아진) 살과 배경을 섞은 빛깔로 바꾼다. 검은 안경다리·머리카락은 빛깔이 옅어 해당하지 않는다
      for (y = Math.max(2, hy0); y < Math.min(H - 2, hyB); y++) for (x = Math.max(2, hxa); x < Math.min(W - 2, hxb); x++) {
        i = y * W + x; if (L[i] >= q90 * .22 || !(R[i] > G[i] && G[i] >= B[i]) || R[i] - B[i] < R[i] * .6 || R[i] < 16) continue;
        var s0 = 0, s1 = 0, s2 = 0, sn = 0, b0 = 0, b1 = 0, b2 = 0, bn2 = 0, ey2, ex2;
        for (ey2 = -2; ey2 <= 2; ey2++) for (ex2 = -2; ex2 <= 2; ex2++) {
          j = i + ey2 * W + ex2;
          if (Math.abs(R[j] - G[j]) < 16 && Math.abs(G[j] - B[j]) < 18 && L[j] > f * .6) { b0 += R[j]; b1 += G[j]; b2 += B[j]; bn2++; }
          else if (ha[j] && L[j] >= q90 * .35) { s0 += R[j]; s1 += G[j]; s2 += B[j]; sn++; }
        }
        if (bn2 < 2 || sn < 2) continue;
        z = i * 4; d[z] = R[i] = s0 / sn * .6 + b0 / bn2 * .4; d[z + 1] = G[i] = s1 / sn * .6 + b1 / bn2 * .4; d[z + 2] = B[i] = s2 / sn * .6 + b2 / bn2 * .4; L[i] = R[i] * .3 + G[i] * .59 + B[i] * .11;
      }
      Rb = blur(R, 1); Gb = blur(G, 1); Bb = blur(B, 1); Lb = blur(L, 2);
      for (i = 0; i < n; i++) L3[i] = Rb[i] * .3 + Gb[i] * .59 + Bb[i] * .11;
      ref();                                                                       // 밝아진 얼굴로 기준을 다시 잰다(몸을 여기에 맞춘다)
    }
    var rc = seam ? hcn : fc;                                                    // 몸 빛깔의 기준
    // 5) 몸 살의 밝기는 본에서 가져온다: 자리마다 "얼굴 기준 밝기 × 본의 값". 제대로 그려진 카드는 같은 자세·같은 조명이라 몸의 음영(왼쪽이 밝고 오른팔이 조금 어둡고, 목·가슴은 얼굴만큼 밝다)이 누구나 거의 같다(표본 사이 표준편차 3%).
    //    잘못 그려진 몸은 정면 빛이 빠지고 가장자리만 밝아서, 그 그림의 밝기를 그대로 옮기면(예전 방식) 음영이 가짜가 된다. 그 그림에서는 자리마다의 작은 굴곡(팔 가장자리·근육)만 약하게 얹는다(둘레 평균과의 비를 0.27 제곱으로 눌러서, 0.82~1.2배 안에서)
    var NS = 5, NE0 = .18, NE1 = .35, DG = 1, DC = .08, DN = 1, MX = .8, LV = 1, SE = .27, SLO = .82, SHI = 1.2, r7 = Math.max(2, Math.round(7 * pu)), wm = new Float32Array(n), wl = new Float32Array(n);
    for (i = 0; i < n; i++) if (w[i] > .3) { wm[i] = 1; wl[i] = Lb[i]; }
    wm = blur(blur(wm, r7), r7); wl = blur(blur(wl, r7), r7);
    // 7) 안쪽 살(IN)과 가장자리를 가른다. 안쪽 살은 아래 8)에서 본의 밝기로 옮기고, 가장자리 화소(살과 유니폼·배경이 한 화소에 섞인 곳)는 9)에서 "섞인 만큼만" 옮긴다.
    //    (예전에는 가장자리로 갈수록 약하게 걸리는 가중치를 썼다. 그러면 살 쪽 한두 화소는 덜 밝아져 어두운 테두리가 남고, 유니폼 쪽 한두 화소는 덩달아 밝아져 경계가 번진다)
    var IN = new Uint8Array(n), OUT = new Uint8Array(n), DR = new Float32Array(n), DG2 = new Float32Array(n), DB = new Float32Array(n), w1 = blur(w, 1);
    for (i = 0; i < n; i++) { if (m ? w[i] >= .98 : w[i] > .6 && w1[i] > .93) IN[i] = 1; else if (w1[i] <= .01) OUT[i] = 1; }
    // 8) 밝히기. 본에서 가져온 밝기에 굴곡을 얹고, 그 위에 잔무늬(화소 밝기 − 흐린 밝기)는 키우지 않고 그대로 얹는다
    //    (배율을 곱하면 어두운 자리의 잔무늬와 JPEG 잡음이 서너 배로 커져 줄무늬·얼룩이 된다. 잘못 그려진 몸은 옆에서 스치는 빛만 받아 살결이 유난히 도드라져 있다)
    //    빛깔은 흐린 빛깔을 쓰고, 많이 밝힌 화소일수록 기준 빛깔 쪽으로 옮긴다(어두운 살은 빛깔이 짙어 그대로 밝히면 주황빛이 된다).
    //    목 이음새 가까이는 경계 바로 위(머리 쪽 목)의 빛깔을 그대로 잇고, 아래로 내려갈수록 본의 밝기 쪽으로 옮겨 간다
    var TY = 6 * pu, TF = 2 * pu, hx0 = 56 * pu, hx1 = 79 * pu, p4 = 4 * pu;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      i = y * W + x; if (!IN[i]) continue; var wv = 1;
      var lb = Lb[i] < 1 ? 1 : Lb[i], stc = wm[i] > .05 ? Math.pow(lb * wm[i] / (wl[i] || 1), SE) : 1; stc = stc < SLO ? SLO : stc > SHI ? SHI : stc;
      if (seam && y < ye + 10 * pu && x >= xl - p6 && x <= xr + p6) stc = 1 + (stc - 1) * sst(ye + 2 * pu, ye + 10 * pu, y);   // 목 이음새 띠에서는 굴곡을 얹지 않는다(머리 쪽의 밝은 살과 몸 쪽의 어두운 살이 섞여 있어 굴곡이 아니라 경계가 얹힌다)
      var tv = f * LV * (.3 + samp(FD.b, FD.GW, FD.GH, (x + .5) / W * FD.GW, (y + .5) / H * FD.GH) / 255) * stc, gn = tv / lb; gn = gn < 1 ? 1 : gn > 6 ? 6 : gn;
      var det = (L[i] - lb) * DG, dm = tv * DC; det = det > dm ? dm : det < -dm ? -dm : det; var lo2 = tv + det, cb2 = L3[i] || 1, mx = MX * sst(1.05, 1.6, gn), zr = 0;
      var o0 = (Rb[i] / cb2 * (1 - mx) + rc[0] * mx) * lo2, o1 = (Gb[i] / cb2 * (1 - mx) + rc[1] * mx) * lo2, o2 = (Bb[i] / cb2 * (1 - mx) + rc[2] * mx) * lo2;
      if (seam && N[i]) {
        var xc = x < xl ? xl : x > xr ? xr : x, dy = y - yc[xc] - TF, na = (dy <= 0 ? 1 : Math.exp(-dy / TY)) * (1 - sst(hx0, hx1, Math.abs(x - cx)));
        var hd2 = sst(0, 24 * pu, y - yc[xc]), h0 = H0R[xc] + (HR[xc] - H0R[xc]) * hd2, h1 = H0G[xc] + (HG[xc] - H0G[xc]) * hd2, h2 = H0B[xc] + (HB[xc] - H0B[xc]) * hd2;
        var hl = h0 * .3 + h1 * .59 + h2 * .11, hk = hl > 1 ? 1 + det * DN * sst(ye, ye + p4 * 2, y) / hl : 1; if (hk < .5) hk = .5;   // 이음새 띠 안에서는 잔무늬를 얹지 않는다(그 자리의 잔무늬는 톱니 경계 자체다)
        o0 += (h0 * hk - o0) * na; o1 += (h1 * hk - o1) * na; o2 += (h2 * hk - o2) * na;
        if (y <= ye && x >= xl && x <= xr) zr = wv * sst(yc[x], yc[x] + p3, y);                               // 이음새 띠 안: 톱니 경계에 남는 밝은 점(압축 잡음)도 같은 빛깔로 눌러 준다
      }
      z = i * 4; o0 = R[i] + (o0 - R[i]) * wv; o1 = G[i] + (o1 - G[i]) * wv; o2 = B[i] + (o2 - B[i]) * wv;
      if (zr && R[i] > o0) o0 = R[i] + (o0 - R[i]) * zr; else if (R[i] > o0) o0 = R[i];
      if (zr && G[i] > o1) o1 = G[i] + (o1 - G[i]) * zr; else if (G[i] > o1) o1 = G[i];
      if (zr && B[i] > o2) o2 = B[i] + (o2 - B[i]) * zr; else if (B[i] > o2) o2 = B[i];
      o0 = o0 > 255 ? 255 : o0; o1 = o1 > 255 ? 255 : o1; o2 = o2 > 255 ? 255 : o2; DR[i] = o0 - R[i]; DG2[i] = o1 - G[i]; DB[i] = o2 - B[i]; d[z] = o0; d[z + 1] = o1; d[z + 2] = o2;
    }
    // 9) 가장자리 화소: 둘레 7×7 에서 안쪽 살의 빛깔(S)과 살 아닌 쪽의 빛깔(b)을 재서, 이 화소가 살을 얼마나 담고 있는지(AL) 가늠한다(b 에서 S 로 가는 길의 어디쯤인가. 게임이 그릴 때는 살 영역이 화소마다 그 값이다).
    //    그리고 둘레의 안쪽 살이 밝아진 만큼(Δ)에 그 값을 곱해 더한다: 살만 든 화소는 안쪽과 똑같이 밝아지고, 유니폼·배경만 든 화소는 그대로다. 경계가 번지지 않고 또렷하게 남는다
    //    (가늠한 값은 화소 잡음에 흔들리므로 이웃 3×3 과 고르게 해서 쓴다. 안 그러면 경계가 톱니처럼 거칠어진다)
    var AL = new Float32Array(n), ER = new Float32Array(n), EG = new Float32Array(n), EB = new Float32Array(n), al, sR, sG, sB, eR, eG, eB, nS, bR, bG, bB, nB, ey, ex, j2;
    for (i = 0; i < n; i++) if (IN[i]) AL[i] = 1;
    for (y = 3; y < H - 3; y++) for (x = 3; x < W - 3; x++) {
      i = y * W + x; if (IN[i] || OUT[i]) continue;
      if (seam && x >= xl && x <= xr && y < yc[x] && y >= yr - p3 - p6) continue;                // 목 이음새 위 머리 쪽은 건드리지 않는다
      al = m ? w[i] : -1; if (al >= 0 && al < .02) continue;
      sR = 0; sG = 0; sB = 0; eR = 0; eG = 0; eB = 0; nS = 0; bR = 0; bG = 0; bB = 0; nB = 0;
      for (ey = -3; ey <= 3; ey++) for (ex = -3; ex <= 3; ex++) {
        j2 = i + ey * W + ex;
        if (IN[j2]) { sR += R[j2]; sG += G[j2]; sB += B[j2]; eR += DR[j2]; eG += DG2[j2]; eB += DB[j2]; nS++; }
        else if (OUT[j2]) { bR += R[j2]; bG += G[j2]; bB += B[j2]; nB++; }
      }
      if (!nS) continue;
      if (al < 0) {
        al = w[i];
        if (nB) { sR = sR / nS - (bR /= nB); sG = sG / nS - (bG /= nB); sB = sB / nS - (bB /= nB); q = sR * sR + sG * sG + sB * sB; if (q >= 300) { al = ((Rb[i] * .5 + R[i] * .5 - bR) * sR + (Gb[i] * .5 + G[i] * .5 - bG) * sG + (Bb[i] * .5 + B[i] * .5 - bB) * sB) / q; al = al < 0 ? 0 : al > 1 ? 1 : al; } }
      }
      AL[i] = al; ER[i] = eR / nS; EG[i] = eG / nS; EB[i] = eB / nS;
    }
    for (y = 3; y < H - 3; y++) for (x = 3; x < W - 3; x++) {
      i = y * W + x; if (IN[i] || !(ER[i] || EG[i] || EB[i])) continue;
      al = m ? AL[i] : (AL[i] * 4 + AL[i - 1] + AL[i + 1] + AL[i - W] + AL[i + W]) / 8; if (al < .02) continue;
      z = i * 4; a = R[i] + al * ER[i]; e = G[i] + al * EG[i]; v = B[i] + al * EB[i];
      d[z] = a > 255 ? 255 : a < R[i] ? R[i] : a; d[z + 1] = e > 255 ? 255 : e < G[i] ? G[i] : e; d[z + 2] = v > 255 ? 255 : v < B[i] ? B[i] : v;
    }
    // 10) 목 둘레의 가는 틈 메우기: 톱니 이음새가 지나가던 자리와 목 옆 가장자리에는, 위아래(또는 양옆)가 모두 밝은 살인데 한두 화소만 어둡게 남는 줄·점이 생긴다(머리 쪽도 몸 쪽도 아니게 걸친 화소).
    //     고친 그림에서 "살의 밝기"를 둘레 3화소만큼 넓혔다가 다시 좁히면 살 안의 가는 틈만 메워진 밝기가 나온다(살 바깥으로는 번지지 않는다). 그보다 뚜렷이 어두운 화소만 그 밝기로 올린다
    if (seam) {
      var gx0 = Math.max(3, xl - 3 * p6), gx1 = Math.min(W - 4, xr + 3 * p6), gy0 = Math.max(3, yr - p3 - p6), gy1 = Math.min(H - 4, ye + 2 * p6), rg = Math.max(2, Math.round(3 * pu)), L2 = new Float32Array(n), sk2 = new Uint8Array(n), gl;
      for (y = Math.max(0, gy0 - 2 * rg); y <= Math.min(H - 1, gy1 + 2 * rg); y++) for (x = Math.max(0, gx0 - 2 * rg); x <= Math.min(W - 1, gx1 + 2 * rg); x++) { i = y * W + x; z = i * 4; a = d[z]; e = d[z + 1]; v = d[z + 2]; L2[i] = a * .3 + e * .59 + v * .11; if (a > e && e > v && a - v >= 24 && a - v >= a * .17 && L2[i] >= f * .5) sk2[i] = 1; }
      gl = mm(mm(L2, true, sk2, rg, gx0, gx1, gy0, gy1), false, null, rg, gx0, gx1, gy0, gy1);
      for (y = gy0; y <= gy1; y++) for (x = gx0; x <= gx1; x++) {
        i = y * W + x; if (!(gl[i] > 0) || L2[i] >= gl[i] * .9) continue;
        z = i * 4; q = gl[i] * .97; a = L2[i] < 1 ? 1 : L2[i]; e = q / a;
        d[z] = Math.min(255, d[z] * e * .4 + rc[0] * q * .6); d[z + 1] = Math.min(255, d[z + 1] * e * .4 + rc[1] * q * .6); d[z + 2] = Math.min(255, d[z + 2] * e * .4 + rc[2] * q * .6);
      }
    }
    // 11) 목 고르기: 턱 아래부터 이음새 조금 아래까지의 목에는 무늬가 없다(제대로 그린 그림에서는 매끈한 음영뿐). 그런데 고친 그림에는 톱니 이음새의 자취(머리 쪽이던 자리와 몸 쪽이던 자리의 옅은 얼룩),
    //     크게 밝힌 자리의 압축 잡음이 남는다. 이 띠의 살만 모아 넓게 흐린 빛깔(살 바깥은 섞지 않는다)로 바꾼다. 둘레와 뚜렷이 다른 화소(턱 밑의 가는 그늘 줄 같은 진짜 윤곽)는 그대로 둔다
    if (seam && NS > 0) {
      var nr = Math.max(2, Math.round(NS * pu)), ny0 = Math.max(1, yr - Math.round(4 * pu)), ny1 = Math.min(H - 2, ye + Math.round(12 * pu)), nx0 = Math.max(1, xl - 3 * p6), nx1 = Math.min(W - 2, xr + 3 * p6);
      var nk = new Uint8Array(n), nm = new Float32Array(n), nR = new Float32Array(n), nG = new Float32Array(n), nB = new Float32Array(n);
      for (y = Math.max(1, ny0 - 2 * nr); y <= Math.min(H - 2, ny1 + 2 * nr); y++) for (x = Math.max(1, nx0 - 2 * nr); x <= Math.min(W - 2, nx1 + 2 * nr); x++) { i = y * W + x; z = i * 4; a = d[z]; e = d[z + 1]; v = d[z + 2]; if (a > e && e > v && a - v >= 24 && a - v >= a * .17 && a * .3 + e * .59 + v * .11 >= f * .45) nk[i] = 1; }
      for (y = Math.max(2, ny0 - 2 * nr); y <= Math.min(H - 3, ny1 + 2 * nr); y++) for (x = Math.max(2, nx0 - 2 * nr); x <= Math.min(W - 3, nx1 + 2 * nr); x++) { i = y * W + x; if (nk[i] && nk[i - 1] && nk[i + 1] && nk[i - W] && nk[i + W]) { z = i * 4; nm[i] = 1; nR[i] = d[z]; nG[i] = d[z + 1]; nB[i] = d[z + 2]; } }   // 가장자리 한 줄(배경·유니폼과 섞인 화소)은 빼고 모은다
      var nmb = blur(blur(nm, nr), nr); nR = blur(blur(nR, nr), nr); nG = blur(blur(nG, nr), nr); nB = blur(blur(nB, nr), nr);
      for (y = ny0; y <= ny1; y++) for (x = nx0; x <= nx1; x++) {
        i = y * W + x; if (!nm[i] || nmb[i] < .2) continue;
        if (!filled && y <= yc[x < xl ? xl : x > xr ? xr : x]) continue;                   // 얼굴이 멀쩡한 그림(채움빛을 넣지 않은 그림)은 머리 쪽 목이 제대로 그려져 있다: 턱 그늘 같은 진짜 음영을 흐리지 않게 이음새 아래(몸 쪽)만 고른다
        q = yr + 4 * pu - 8 * pu * sst(10 * pu, 24 * pu, Math.abs(x - cx));                // 가운데는 턱 끝 아래부터, 옆으로 갈수록(턱선이 올라가므로) 조금 위부터
        wy = sst(q, q + 5 * pu, y) * (1 - sst(ye + 5 * pu, ye + 12 * pu, y)); if (wy < .02) continue;
        z = i * 4; a = nR[i] / nmb[i]; e = nG[i] / nmb[i]; v = nB[i] / nmb[i]; q = a * .3 + e * .59 + v * .11;
        wy *= 1 - sst(NE0, NE1, Math.abs(d[z] * .3 + d[z + 1] * .59 + d[z + 2] * .11 - q) / (q || 1));
        d[z] += (a - d[z]) * wy; d[z + 1] += (e - d[z + 1]) * wy; d[z + 2] += (v - d[z + 2]) * wy;
      }
    }
    g.putImageData(I, 0, 0);
    return true;
  }
