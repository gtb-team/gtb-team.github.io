  // 음영 본(本): 멀쩡하게 그려진 카드 65장에서 잰 값(2026-12-26). 카드·큰 상반신용(card)과 전신용(full)
  //  b: 자리마다 몸 살의 밝기 ÷ 얼굴 기준 밝기(0.3~1.3 을 0~255 로). f: 얼굴·목 윗부분 살의 큰 흐름 밝기 ÷ 얼굴의 밝은 쪽 밝기(0.2~1.2). c: 그 자리에 얼굴 살이 있던 비율(0~1)
  var SKF_SRC = { card: { GW: 33, GH: 47, FW: 15, FH: 18, fx: [0.27, 0.73], fy: [0.04, 0.4], b: 'r6qknpycnJycj4N3d3d3bl9UU1dXV1dXV1dbXnyXsbGxr62moJycnJycj4N3d3d3bl9UU1dXV1dXV1lcX3yXsbGxr6+oopycnJycj4N3d3d3bl9UU1dXV1dXV1pdaYWfsbGxr6+qpJ6cnJyck4d7d3d3bl9UU1dXV1dXWVxfc46osbGxr6+tpqCcnJycmIt/d3d3bl9UU1dXV1dXWl1gfJexsbGxr6+vqqSenJycnI+Dd3d3bl9UU1dXV1dZXF9qhZ+xsbGxr6+vraagnJycnI+Dd3d3bl9UU1dXV1daXWBzjqixsbGxr6+vr6iinJycnJOHe3d3bl9UU1dXV1lcX2J8l7GxsbGxsbCvr6qknpycnJiLf3d3bl9UU1dXV1pdYGqFn7GxsbGxsrGvr62moJycnJyPg3d3bl9UU1dXWVxfYnOOqLGxsbGxtbKwr6+qpJ6cnJyViX13bl9UU1dXWl1gaoWfsbGxsbGxtrOxr6+tpqCcnJycj4N3bl9UU1dZXF9ic46osbGxsbGxt7WysK+vqqSdnJyilYl3bl9UU1daXWBifJaxsbGxsbGxt7azsa+vq6WfnJyinI99bl9UU1lcX2JqhZ+xsbGxsbCut7e1srCvraagm5yiopuJdF9UU1pdYGh6lKixsbGxsK2quLe2s7GvraWfmpyiqKiafGJRWF9hYm6Jo7GxsbGwraahuLi3tbKwraSdmZueq6+qnINlZmtiZnuWqrGxsbCtpp+auLi4trSxraSdmJuhqLGxqpl9bmxcbICdqrGxsK2mn5iUtbe4uLa0r6mamp2ip6iyrqKRgWZmcoOcrbGwrKafmJSSs7W3uLi1uLGhnKCjpqajq6iZgXZwd4GHqbGqpJ6YlJKSsrO2ubu9u7ain6Gio6GiopqMiH98foWSoamjmZOSkJCQq62yub2/vriko6Sjop+fnJaOiIaEiIyTnKObjouJiYmJpKeusru/wLutqamopaCcmZOOiYmKjpOWlJiKf35+fn5+mZ2lq7S3uLWwrKyrqKGcmZOOiYuPkoyFfXp0cHFzc3NzlZWcoKimoqakm5ubmZiXmZOOiYyLin94b2BwaGtsbGxslZOZnJ+UgoV7g4iIiIqQlZOOhIF9fXVuZ2xwZ2pvb29vmpucoZ2JblBWYnB4eHyHkZOJenFsa2xvcXN0bnRycnJyn6GkqKWQYDhBSFZncHh/iot/a2FfYWdpcHRybnV2dnZ2n6GnqqqXZ0g4OkNUXGVoc3VvYVxcXF9ibHlvbXRzc3Nznp6mqaqaakVCOztETFVVXl9hW1tbW1tbYHhuam5ubm5unJ2kqKmZakxHRUVFRUVFTFNaWlpaWlpaXXNvaWdoaGhonJ+hpqWTZFRNSkhISEhIT1ZdXV1dXV1dYXd5a2VlZWVlnZ2ipp+GWlFOSklJSUhIT1ZdXV1dXV1dZoGAa2VkZGRknJ6jppxxUVBPTkxMTExLUlpiYmJiYmJiYYF8aWRkZGRkm5ykp5ptVlFRUVFRUVFQVVtiYmJiYmJibH13ZmJiYmJimJqjpZh3XFlZWVlZWVlYXGBmZmZmZmZmZ3lyY2FiYmJik5WgopaAZWBgYGBgYGBgYWJjY2NjY2Vob3dyZGNjY2NjkJGen5R/a2ZmZmZmZmZmZWRjY2NmaW5wdXd1Z2RkZGRkkpacnJR8amZmZmZmZmZmZWdoa2tucXZ4enx6a2ZlZWVll5mbnZV6Z2VlZWVlZWVlZmpucXF0d3l5eXt8a2VlZWVlmpqbnZh6ZmFhYWFhYWFhZWx0dnZ2dnZ2dnZ4aGRjY2Njl5eWmpp4XllZWVlZWVlZYWlycnJycnJycnR3ZmNjY2Njk5OTl5l3Uk5OTk5OTk5OWWNubm5ubm5ubm92Z2NiYmJikpKSlpl7UE5ISEhISEhIU15qampqampqamt2bWJgYGBgj4+RkZt/alhMRkZGRkZGUFtmZmZmZmZmZmp5cGBeXl5ejY2Nm5qCeGxgWVNMRkZGUFljY2NjY2NjY2Z8al1cXV1di4uQmpiEf3lzbWBTRkZGT1hhYWFhYWFhYWx4XltbXFxc', f: 'nJyZl5WRjY2HhYyGgn9/nJuaj4uQi4uJiYSAfXx8m5uXjpeYlI+Nh353dnZ2m5uampyin5SIgHhxcXFxmpqZlaGsq56LeXJvbm5ulZaVlaOxs6eQeW1sbGxsjo6QmKOtsqqUfW5qa2trkYqXoauwta6diHdvbW1tl52erLm+vraql4BzcHBwoqGjscDGwLavm4BzcXFxo6OlrrzBuq6lkHlwcHBwpaWmqrW6sqWWgnFubm5vpqanqK+0sKGLdmtrbnJ1q6urqqyvrJp/bWluc3h8srKys7Cto412bnJ1e3+CuLi4ubexo4x4dHqAgIKCu7u7u7u2q5V/eX1/gYKCu7u7u7q2qZaEfHx+gIGC', c: 'AQkgNkE9Ojw/PTEbCQAABBIqQUtKR0hIQzgiEAIAChw8YXmEf3lwY1AzFgUAEiZYjLXDwbutmHVIIAkBGDV5u+z49vDjzaJjKgkBG0ua3v7////77cl/OgkCHV6t8f//////+uKSRAcCLHjH/P///////+2cSQYCKXfG/v///////+6cSAQBIm6++v///////+2aRQIBDT+Q3////////9mFMAEACyJ0xf///////8NvGgEACQpbrf7//////q5aBgEABgdZrP7//////q1aBgIABQdarf7//////rBeCgMABAdbrv///////7NhDAMAAgU9daqqqqqqqnlCCgIAAQEdOVVVVVVVVTwhBAEA' },
    full: { GW: 36, GH: 64, FW: 14, FH: 19, fx: [0.36, 0.64], fy: [0.06, 0.27], b: 'vb29vb2kjHR0dHR0dHR0dG5eUktPT09PT09PT09PcJGxsbGxvb29vb2slHx0dHR0dHR0dG5eUktPT09PT09PT09ae5yxsbGxvb29vb21nIR0dHR0dHR0dG5eUktPT09PT09PT09lhqaxsbGxvb29vb29rJR8dHR0dHR0dG5eUktPT09PT09PT1p7nLGxsbGxvb29vb29tZyEdHR0dHR0dG5eUktPT09PT09PWnCRprGxsbGxvb29vb29vayUfHR0dHR0dG5eUktPT09PT09PZYamsbGxsbGxvb29vb29vbWchHR0dHR0dG5eUktPT09PT09ae5yxsbGxsbGxvLy9vb29vb2slHx0dHR0dG5eUktPT09PT09lhqaxsbGxsa+turu8vb29vb21pIt7dHR0dG5eUktPT09PT1p7nLGxsbGxr6qluLm7vL29vb29tKOLe3R0dG5eUktPT09PWnCRprGxsbGvqqOeuLi5u7y9vb29vLKhint0dG5eUktPT09PZYamsbGxsa+qo56cuLi4ubu8vb29vbuxoIp7dG5eUktPT09ae5yxsbGxr6qjnpycuLi4uLm7vL29vby5sKCKe25eUktPT1pwkaaxsbGvqqOenJycuLi4uLi5u7y9vby7uK+ginVeUktPUmmKqLGxsa+qo56cnJycuLi4uLi4ubu8vby7trSsn3xnT1FXYYGftLGxr6qjnpycnJycuLi4uLi4uLm7vLy8tLGusqqKaWVhcI6ptLGvqqOenJycnJycuLi4uLi4uLi5u7y8sqynqrCnhnNthJ2vtK+qo56cnJycnJycuLi4uLi4uLi4ury8uKOkqKqllXZ6iaKzsamjnpycnJycnJycs7Ozs7Ozs7Oztru+uKelp6ijkIGBjZqoppuXlJSUlJSUlJSUqampqampqampqrG1sKadnaCekISBiouQh4aFhYWFhYWFhYWFo6Ojo6Ojo6Ojn6ObiImOlJqbk4mBg3tob29ycnJycnJycnJypKSkpKSkpKSkpaONX2h2gpCVkYl/fnZta2htbW1tbW1tbW1tqqqqqqqqqqqqra2UWFhlcXuDhYR8eHV4cXRwcHBwcHBwcHBwrKysrKysrKysra6VXlJYX2Zwdnx5eXl3cXV0dHR0dHR0dHR0ra2tra2tra2tq6mPXFdUVFReaXR0dHR1bnBwcHBwcHBwcHBwra2tra2tra2tr6V4ZlpUUlJeanV1dXVwdG1tbW1tbW1tbW1trq6urq6urq6urqNva2ZgXlpjbHl5eXl8fW1qampqampqampqqqqqqqqqqqqqqp98cnBvbWlvdoCAgICBempnZ2dnZ2dnZ2dnpqampqampqampZ2Benp6enZ4eoCAgICAdmdnZ2dnZ2dnZ2dnpKSkpKSkpKSkpJ6Ae3t7e3t9foCAgIB9eWxpaWlpaWlpaWlppaWlpaWlpaWlpaKBe3t7e3t8fn9/f3+Bf25qampqampqampqpqampqampqamqKOEgYKDgX59f4GBgYGAfWtpaWlpaWlpaWlppqampqampqamp6aOiouJhH17fX+AgICAe2ppaWlpaWlpaWlpoqKioqKioqKipKialJCLg316eXh3d3d5fG5qampqampqampqn5+fn5+fn5+fn6amlouDfXp6dnFtbW5xeGxmZmZmZmZmZmZmnZ2dnZ2dnZycnqOgjHp2c3NzbmlkZGRma19cXFxcXFxcXFxcnZ2dnZ2ZlpKSk5mYc2tvbW1tamdkY2JkbFRUU1NTU1NTU1NTnZ2ZlpOPjIiIiIODeGNjZGZmZWRiYF9gXFpTUU9PT09PT09Pk5OPjIiFgn5+fntwWFtcXGFkYF1aXVxbW1pXU1FPT09PT09PiIiFgn5+fn5+eW9gVU9STkxIR0hIUVZbW1taV1NRT09PT09Pfn5+fn5+fn5+dGRUTk5HOzE0Njs5Q0lPU1dbWldTUU9PT09Pfn5+fn5+foCBeGZUTEs/LRshKjMvNTxDR0xSVFJQTk5PT09Pfn5+gIGCgoSFgXVgUUg2JRQoNT4yMTQ2PENKTExLSkpMTExMgoKChIWHh4iJi4N0Xk82JRcrO0Y7NjQ4O0BDRERERUdISEhIh4eHiImLi4uLi4uDdFFDHh4wQk9KODo/QENEREREREREREREkZGRkZGRkZGRkZGRioFYMCo4SFVbZlhGREZGRkZGRkZGRkZGmZmZmZmZmZmZmZmZm45gOTNCUWR2e2VOUFBQUFBQUFBQUFBQoaGhoaGhoaGhoaGhoY9iQz1OX3GChHFjXFxcXFxcXFxcXFxcoaGhoaGhoaGhoaGhoZhvTUhZaoCHkIFqZGRkZGRkZGRkZGRknZ2dnZ2dnZ2dnZ2dnppzVE9fb4OIk4VmYWFhYWFhYWFhYWFhmZmZmZmZmZmZmZmZmphvVU9ebXqGkYVhW1tbW1tbW1tbW1tblZWVlZWVlZWVlZWVlpNmTktaanyCjIVcVlZWVlZWVlZWVlZWkpKSkpKSkpKSkpKSko5fR0VYan6AjYFZUlJSUlJSUlJSUlJSkJCQkJCQkJCQkJCQkIxaRURXa4CDjIVaVlBQUFBQUFBQUFBQj4+Pj4+Pj4+Pj4+Qk45bTUdYbISKkod2YlZPT09PT09PT09Pj4+Pj4+Pj4+Pj5CSloBqUE1ccIiPj42CdWJWT09PT09PT09Pj4+Pj4+Pj4+PkJKWmIFqUlBid4+TkY2JgnViVk9PT09PT09Pj4+Pj4+Pj4+QkpaYmYFqUlJnfZOWkY2JiYJ1YlZPT09PT09Pj4+Pj4+Pj5CSlpiZmYFqUlJpf5aWkY2JiYmCdWJWT09PT09Pj4+Pj4+PkJKWmJmZmYFqUlJpf5aWkY2JiYmJgnViVk9PT09Pj4+Pj4+QkpaYmZmZmYFqUlJpf5aWkY2JiYmJiYJ1YlZPT09Pj4+Pj5CSlpiZmZmZmYFqUlJpf5aWkY2JiYmJiYmCdWJWT09Pj4+PkJKWmJmZmZmZmYFqUlJpf5aWkY2JiYmJiYmJgnViVk9Pj4+PkZSYmZmZmZmZmYFqUlJpf5aWkY2JiYmJiYmJiYJvXE9P', f: 'p6enp6mppZqRjI2NjY2np6enqamlmpGMjY2Njaenp6epqaWakYyNjY2Npqenp6mppZqRjI2NjY2lpqenqamlmpGMjY2NjaSlpqepqaWakYyNjY2NpKSlpqmppZqRjI2NjY2kpKSmqK2nmoyKhoWEhKWlpKSqs66chnt9fHt7pqaloquzsqCHdXRzcnKoqKeosLW0po16c3Nzc6ysrLC6vbirlX51c3Nzr6+wsrq9s6SOenRzdHSvraursbSrln5vbW9ydK+tq6anqJ6Gb2Zoam1vsrCvr6igj3doZmlqbG65ubm4s6iUe3BycnJycr6+vr+8tKKIen17e3t7wMDAv7yzoo2AfYCAgIA=', c: 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGjROSUItGAUAAAAAABhOhKOel3tJGgAAAAAANIfZ+PPszYA0AAAAABVmu/r////2u2YaAAAAL4TZ//////3chzQAAABJnvP///////ijTgAAADSJ3v//////3ok0AAAAGm/E///////EbxoAAAAAPZLn/////6pVAAAAAAA9kuf/////qlUAAAAAACZ70P///+eSPQAAAAAAIVqSqqqqklohAAAAAAAFIT1VVVU9IQUAAAA=' } }, SKF = null;
  function skinField(full) {
    if (!SKF) { SKF = {}; for (var k in SKF_SRC) { var s = SKF_SRC[k], o = SKF[k] = { GW: s.GW, GH: s.GH, FW: s.FW, FH: s.FH, fx: s.fx, fy: s.fy }, zs = ['b', 'f', 'c'], zi, t, u, i; for (zi = 0; zi < 3; zi++) { t = atob(s[zs[zi]]); u = new Uint8Array(t.length); for (i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); o[zs[zi]] = u; } } }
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
    //      머리카락이 살빛(갈색·금발)이면 살과 가를 수 없어 하지 않는다
    var lsk = function (j) { var dd = Rb[j] - Bb[j]; return Rb[j] > Gb[j] && Gb[j] > Bb[j] && dd >= 20 && dd >= Rb[j] * .18; };
    var FG = 1.0, FCAP = 0.2, FDZ = 0.02, JX = 16, JH = 22, fx0 = FD.fx[0], fxw = FD.fx[1] - FD.fx[0], fy0 = FD.fy[0], fyh = FD.fy[1] - FD.fy[0], q90 = 0, hairy = 0, ht2 = 0, cv, fu, fv, fm, nl, pass;
    hist = new Uint32Array(256); cnt = 0;
    for (y = Y0; y < Y1; y++) for (x = X0; x < X1; x++) { i = y * W + x; if (lsk(i)) { hist[Math.min(255, Math.round(L3[i]))]++; cnt++; } }
    for (s = 0, l = 255; l > 0; l--) { s += hist[l]; if (s >= cnt * .10) { q90 = l; break; } }
    for (y = (full ? .055 : .07) * H | 0; y < ((full ? .075 : .10) * H | 0); y++) for (x = cx - (full ? .03 : .045) * W | 0; x < cx + (full ? .03 : .045) * W; x++) { i = y * W + x; ht2++; if (lsk(i) && L3[i] >= q90 * .22) hairy++; }   // 정수리 쪽(머리카락 자리)이 살빛인가
    var fillOn = FG > 0 && q90 > 0 && hairy < ht2 * .25;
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
      if (pass || !fillOn) break;
      // 얼굴 채움빛(위에서 준비한 것). 몸을 어둡게 그린 기기는 머리에도 "주변광"이 빠져 있다: 실제 카드에서 재 보니, 제대로 그린 그림과의 차이가 얼굴 어디서나 거의 같은 양의 빛이었다(빛의 양으로 0.10~0.17. 그래서 밝은 이마는 조금, 어두운 뺨과 턱 밑은 많이 어두워 보인다).
      //  그 빠진 빛의 양(a0) 하나만 찾아서 얼굴·목 윗부분 살에 고르게 더한다. 찾는 법: 더한 뒤 얼굴 살의 큰 흐름 밝기(자리별 밝기 ÷ 밝은 쪽 밝기)가 본(멀쩡한 카드들의 같은 자리 값)과 가장 잘 맞는 양. 얼굴이 멀쩡한 그림은 0 이 나와 그대로 둔다.
      //  더하는 빛은 그 사람의 밝은 살 빛깔이고(그늘의 짙은 빛깔이 옅어진다), 눈·눈썹·안경처럼 둘레 살보다 어두운 것에는 그 비율만큼만 더한다(생김새가 흐려지지 않게)
      var hy0 = Math.max(0, fy0 * H | 0), hyB = yr - p3, hyE = ye, yN = hyB - p6, p4f = 4 * pu, hxa = Math.max(0, fx0 * W | 0), hxb = Math.min(W, Math.ceil(FD.fx[1] * W));
      var yJ = function (px) { var t = Math.abs(px - cx) - JX * pu; return yN - (t <= 0 ? 0 : t > JH * pu ? JH * pu : t); };   // 턱선: 가운데는 턱 밑, 옆으로 갈수록 귀 쪽으로 올라간다(그 아래에서는 아주 어두운 그늘도 살로 친다)
      var LIN = new Float32Array(256), toD = function (t) { return t <= 0 ? 0 : t >= 1 ? 255 : 255 * Math.pow(t, 1 / 2.2); };
      for (k = 0; k < 256; k++) LIN[k] = Math.pow(k / 255, 2.2);
      var hw = new Float32Array(n), hl = new Float32Array(n), rr = Math.max(2, Math.round(8 * pu)), cn2, tl, xc2, a0 = 0, be = 1e30, ca, er, qa, c0 = 0, c1 = 0, c2 = 0, cc = 0;
      for (y = hy0; y <= hyE; y++) for (x = hxa; x < hxb; x++) {
        i = y * W + x; xc2 = x < xl ? xl : x > xr ? xr : x;
        if (y < hyB ? lsk(i) && L3[i] >= q90 * (y > yJ(x) - p4f ? .09 : .22) : seam ? y < yc[xc2] && (skin(i) > .3 || lit(i)) : lit(i) && L3[i] >= f * .45 && !(m && m[i] > .3)) { hw[i] = 1; hl[i] = LIN[Math.min(255, Math.round(L3[i]))]; }   // 머리 쪽 살(이음새 띠 안에서는 이음새 위쪽만)
      }
      var ws = blur(blur(hw, rr), rr), ls = blur(blur(hl, rr), rr), sf = blur(hw, 2), ql = LIN[q90];
      for (ca = 0; ca <= .2401; ca += .01) {                                          // 빠진 빛의 양을 0 부터 0.24 까지 넣어 보며 본과의 어긋남을 잰다
        er = 0; qa = Math.pow(ql + ca, 1 / 2.2);
        for (y = hy0; y <= hyE; y += 2) for (x = hxa; x < hxb; x += 2) {
          i = y * W + x; if (ws[i] < .3) continue;
          fu = ((x + .5) / W - fx0) / fxw * FD.FW; fv = ((y + .5) / H - fy0) / fyh * FD.FH; cv = samp(FD.c, FD.FW, FD.FH, fu, fv) / 255; if (cv < .3) continue;
          cn2 = .2 + samp(FD.f, FD.FW, FD.FH, fu, fv) / 255; tl = Math.pow(ls[i] / ws[i] + ca, 1 / 2.2) / qa - cn2; er += cv * tl * tl;
        }
        if (er < be) { be = er; a0 = ca; }
      }
      a0 = (a0 - FDZ) * FG; if (!(a0 >= .01)) break;                                 // 여유(FDZ)보다 적게 빠졌으면 멀쩡한 얼굴로 본다
      if (a0 > FCAP) a0 = FCAP;
      for (y = Y0; y < Y1; y++) for (x = X0; x < X1; x++) { i = y * W + x; if (lsk(i) && L3[i] >= q90 * .88) { c0 += LIN[Math.round(R[i])]; c1 += LIN[Math.round(G[i])]; c2 += LIN[Math.round(B[i])]; cc++; } }   // 밝은 살의 빛깔(빛의 양 1 기준)
      if (!cc) break;
      tl = c0 * .3 + c1 * .59 + c2 * .11; c0 /= tl; c1 /= tl; c2 /= tl;
      for (y = hy0; y <= hyE; y++) for (x = hxa; x < hxb; x++) {
        i = y * W + x; if (ws[i] < .15) continue;
        if (y >= hyB && (seam ? y >= yc[x < xl ? xl : x > xr ? xr : x] : !hw[i])) continue;   // 이음새 아래(몸 쪽)는 여기서 건드리지 않는다
        fu = ((x + .5) / W - fx0) / fxw * FD.FW; fv = ((y + .5) / H - fy0) / fyh * FD.FH; cv = sst(.2, .7, samp(FD.c, FD.FW, FD.FH, fu, fv) / 255) * sst(.25, .6, sf[i]); if (cv < .02) continue;
        tl = LIN[Math.min(255, Math.round(L[i]))] / (ls[i] / ws[i]); k = a0 * cv * (tl > 1 ? 1 : tl); if (k < .002) continue;
        z = i * 4; R[i] = toD(LIN[Math.round(R[i])] + k * c0); G[i] = toD(LIN[Math.round(G[i])] + k * c1); B[i] = toD(LIN[Math.round(B[i])] + k * c2);
        L[i] = R[i] * .3 + G[i] * .59 + B[i] * .11; d[z] = R[i]; d[z + 1] = G[i]; d[z + 2] = B[i];
      }
      Rb = blur(R, 1); Gb = blur(G, 1); Bb = blur(B, 1); Lb = blur(L, 2);
      for (i = 0; i < n; i++) L3[i] = Rb[i] * .3 + Gb[i] * .59 + Bb[i] * .11;
      ref();                                                                       // 밝아진 얼굴로 기준을 다시 잰다(몸을 여기에 맞춘다)
    }
    var rc = seam ? hcn : fc;                                                    // 몸 빛깔의 기준
    // 5) 몸 살의 밝기는 본에서 가져온다: 자리마다 "얼굴 기준 밝기 × 본의 값". 제대로 그려진 카드는 같은 자세·같은 조명이라 몸의 음영(왼쪽이 밝고 오른팔이 조금 어둡고, 목·가슴은 얼굴만큼 밝다)이 누구나 거의 같다(표본 사이 표준편차 3%).
    //    잘못 그려진 몸은 정면 빛이 빠지고 가장자리만 밝아서, 그 그림의 밝기를 그대로 옮기면(예전 방식) 음영이 가짜가 된다. 그 그림에서는 자리마다의 작은 굴곡(팔 가장자리·근육)만 약하게 얹는다(둘레 평균과의 비를 SE 제곱으로 눌러서)
    var DG = 1, DC = .08, DN = 1, MX = .8, LV = 1.0, SE = 0.27, SLO = 0.82, SHI = 1.2, r7 = Math.max(2, Math.round(7 * pu)), wm = new Float32Array(n), wl = new Float32Array(n);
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
    var TY = 12 * pu, TF = 4 * pu, hx0 = 56 * pu, hx1 = 79 * pu, p4 = 4 * pu;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      i = y * W + x; if (!IN[i]) continue; var wv = 1;
      var lb = Lb[i] < 1 ? 1 : Lb[i], stc = wm[i] > .05 ? Math.pow(lb * wm[i] / (wl[i] || 1), SE) : 1; stc = stc < SLO ? SLO : stc > SHI ? SHI : stc;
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
    g.putImageData(I, 0, 0);
    return true;
  }
