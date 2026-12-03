var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../../node_modules/.pnpm/dayjs@1.11.23/node_modules/dayjs/dayjs.min.js
var require_dayjs_min = __commonJS({
  "../../node_modules/.pnpm/dayjs@1.11.23/node_modules/dayjs/dayjs.min.js"(exports, module) {
    !(function(t, e) {
      "object" == typeof exports && "undefined" != typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define(e) : (t = "undefined" != typeof globalThis ? globalThis : t || self).dayjs = e();
    })(exports, (function() {
      "use strict";
      var t = 1e3, e = 6e4, n = 36e5, r = "millisecond", i = "second", s = "minute", u = "hour", a = "day", o = "week", c = "month", f = "quarter", h = "year", d = "date", l = "Invalid Date", $ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, y = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, M = { name: "en", weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), ordinal: function(t2) {
        var e2 = ["th", "st", "nd", "rd"], n2 = t2 % 100;
        return "[" + t2 + (e2[(n2 - 20) % 10] || e2[n2] || e2[0]) + "]";
      } }, m = function(t2, e2, n2) {
        var r2 = String(t2);
        return !r2 || r2.length >= e2 ? t2 : "" + Array(e2 + 1 - r2.length).join(n2) + t2;
      }, v = { s: m, z: function(t2) {
        var e2 = -t2.utcOffset(), n2 = Math.abs(e2), r2 = Math.floor(n2 / 60), i2 = n2 % 60;
        return (e2 <= 0 ? "+" : "-") + m(r2, 2, "0") + ":" + m(i2, 2, "0");
      }, m: function t2(e2, n2) {
        if (e2.date() < n2.date()) return -t2(n2, e2);
        var r2 = 12 * (n2.year() - e2.year()) + (n2.month() - e2.month()), i2 = e2.clone().add(r2, c), s2 = n2 - i2 < 0, u2 = e2.clone().add(r2 + (s2 ? -1 : 1), c);
        return +(-(r2 + (n2 - i2) / (s2 ? i2 - u2 : u2 - i2)) || 0);
      }, a: function(t2) {
        return t2 < 0 ? Math.ceil(t2) || 0 : Math.floor(t2);
      }, p: function(t2) {
        return { M: c, y: h, w: o, d: a, D: d, h: u, m: s, s: i, ms: r, Q: f }[t2] || String(t2 || "").toLowerCase().replace(/s$/, "");
      }, u: function(t2) {
        return void 0 === t2;
      } }, g = "en", D = {};
      D[g] = M;
      var p = "$isDayjsObject", S = function(t2) {
        return t2 instanceof _ || !(!t2 || !t2[p]);
      }, w = function t2(e2, n2, r2) {
        var i2;
        if (!e2) return g;
        if ("string" == typeof e2) {
          var s2 = e2.toLowerCase();
          D[s2] && (i2 = s2), n2 && (D[s2] = n2, i2 = s2);
          var u2 = e2.split("-");
          if (!i2 && u2.length > 1) return t2(u2[0]);
        } else {
          var a2 = e2.name;
          D[a2] = e2, i2 = a2;
        }
        return !r2 && i2 && (g = i2), i2 || !r2 && g;
      }, O = function(t2, e2) {
        if (S(t2)) return t2.clone();
        var n2 = "object" == typeof e2 ? e2 : {};
        return n2.date = t2, n2.args = arguments, new _(n2);
      }, b = v;
      b.l = w, b.i = S, b.w = function(t2, e2) {
        return O(t2, { locale: e2.$L, utc: e2.$u, x: e2.$x, $offset: e2.$offset });
      };
      var _ = (function() {
        function M2(t2) {
          this.$L = w(t2.locale, null, true), this.parse(t2), this.$x = this.$x || t2.x || {}, this[p] = true;
        }
        var m2 = M2.prototype;
        return m2.parse = function(t2) {
          this.$d = (function(t3) {
            var e2 = t3.date, n2 = t3.utc;
            if (null === e2) return /* @__PURE__ */ new Date(NaN);
            if (b.u(e2)) return /* @__PURE__ */ new Date();
            if (e2 instanceof Date) return new Date(e2);
            if ("string" == typeof e2 && !/Z$/i.test(e2)) {
              var r2 = e2.match($);
              if (r2) {
                var i2 = r2[2] - 1 || 0, s2 = (r2[7] || "0").substring(0, 3);
                return n2 ? new Date(Date.UTC(r2[1], i2, r2[3] || 1, r2[4] || 0, r2[5] || 0, r2[6] || 0, s2)) : new Date(r2[1], i2, r2[3] || 1, r2[4] || 0, r2[5] || 0, r2[6] || 0, s2);
              }
            }
            return new Date(e2);
          })(t2), this.init();
        }, m2.init = function() {
          var t2 = this.$d;
          this.$y = t2.getFullYear(), this.$M = t2.getMonth(), this.$D = t2.getDate(), this.$W = t2.getDay(), this.$H = t2.getHours(), this.$m = t2.getMinutes(), this.$s = t2.getSeconds(), this.$ms = t2.getMilliseconds();
        }, m2.$utils = function() {
          return b;
        }, m2.isValid = function() {
          return !(this.$d.toString() === l);
        }, m2.isSame = function(t2, e2) {
          var n2 = O(t2);
          return this.startOf(e2) <= n2 && n2 <= this.endOf(e2);
        }, m2.isAfter = function(t2, e2) {
          return O(t2) < this.startOf(e2);
        }, m2.isBefore = function(t2, e2) {
          return this.endOf(e2) < O(t2);
        }, m2.$g = function(t2, e2, n2) {
          return b.u(t2) ? this[e2] : this.set(n2, t2);
        }, m2.unix = function() {
          return Math.floor(this.valueOf() / 1e3);
        }, m2.valueOf = function() {
          return this.$d.getTime();
        }, m2.startOf = function(t2, e2) {
          var n2 = this, r2 = !!b.u(e2) || e2, f2 = b.p(t2), l2 = function(t3, e3) {
            var i2 = b.w(n2.$u ? Date.UTC(n2.$y, e3, t3) : new Date(n2.$y, e3, t3), n2);
            return r2 ? i2 : i2.endOf(a);
          }, $2 = function(t3, e3) {
            return b.w(n2.toDate()[t3].apply(n2.toDate("s"), (r2 ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(e3)), n2);
          }, y2 = this.$W, M3 = this.$M, m3 = this.$D, v2 = "set" + (this.$u ? "UTC" : "");
          switch (f2) {
            case h:
              return r2 ? l2(1, 0) : l2(31, 11);
            case c:
              return r2 ? l2(1, M3) : l2(0, M3 + 1);
            case o:
              var g2 = this.$locale().weekStart || 0, D2 = (y2 < g2 ? y2 + 7 : y2) - g2;
              return l2(r2 ? m3 - D2 : m3 + (6 - D2), M3);
            case a:
            case d:
              return $2(v2 + "Hours", 0);
            case u:
              return $2(v2 + "Minutes", 1);
            case s:
              return $2(v2 + "Seconds", 2);
            case i:
              return $2(v2 + "Milliseconds", 3);
            default:
              return this.clone();
          }
        }, m2.endOf = function(t2) {
          return this.startOf(t2, false);
        }, m2.$set = function(t2, e2) {
          var n2, o2 = b.p(t2), f2 = "set" + (this.$u ? "UTC" : ""), l2 = (n2 = {}, n2[a] = f2 + "Date", n2[d] = f2 + "Date", n2[c] = f2 + "Month", n2[h] = f2 + "FullYear", n2[u] = f2 + "Hours", n2[s] = f2 + "Minutes", n2[i] = f2 + "Seconds", n2[r] = f2 + "Milliseconds", n2)[o2], $2 = o2 === a ? this.$D + (e2 - this.$W) : e2;
          if (o2 === c || o2 === h) {
            var y2 = this.clone().set(d, 1);
            y2.$d[l2]($2), y2.init(), this.$d = y2.set(d, Math.min(this.$D, y2.daysInMonth())).$d;
          } else l2 && this.$d[l2]($2);
          return this.init(), this;
        }, m2.set = function(t2, e2) {
          return this.clone().$set(t2, e2);
        }, m2.get = function(t2) {
          return this[b.p(t2)]();
        }, m2.add = function(r2, f2) {
          var d2, l2 = this;
          r2 = Number(r2);
          var $2 = b.p(f2), y2 = function(t2) {
            var e2 = O(l2);
            return b.w(e2.date(e2.date() + Math.round(t2 * r2)), l2);
          };
          if ($2 === c) return this.set(c, this.$M + r2);
          if ($2 === h) return this.set(h, this.$y + r2);
          if ($2 === a) return y2(1);
          if ($2 === o) return y2(7);
          var M3 = (d2 = {}, d2[s] = e, d2[u] = n, d2[i] = t, d2)[$2] || 1, m3 = this.$d.getTime() + r2 * M3;
          return b.w(m3, this);
        }, m2.subtract = function(t2, e2) {
          return this.add(-1 * t2, e2);
        }, m2.format = function(t2) {
          var e2 = this, n2 = this.$locale();
          if (!this.isValid()) return n2.invalidDate || l;
          var r2 = t2 || "YYYY-MM-DDTHH:mm:ssZ", i2 = b.z(this), s2 = this.$H, u2 = this.$m, a2 = this.$M, o2 = n2.weekdays, c2 = n2.months, f2 = n2.meridiem, h2 = function(t3, n3, i3, s3) {
            return t3 && (t3[n3] || t3(e2, r2)) || i3[n3].slice(0, s3);
          }, d2 = function(t3) {
            return b.s(s2 % 12 || 12, t3, "0");
          }, $2 = f2 || function(t3, e3, n3) {
            var r3 = t3 < 12 ? "AM" : "PM";
            return n3 ? r3.toLowerCase() : r3;
          };
          return r2.replace(y, (function(t3, r3) {
            return r3 || (function(t4) {
              switch (t4) {
                case "YY":
                  return String(e2.$y).slice(-2);
                case "YYYY":
                  return b.s(e2.$y, 4, "0");
                case "M":
                  return a2 + 1;
                case "MM":
                  return b.s(a2 + 1, 2, "0");
                case "MMM":
                  return h2(n2.monthsShort, a2, c2, 3);
                case "MMMM":
                  return h2(c2, a2);
                case "D":
                  return e2.$D;
                case "DD":
                  return b.s(e2.$D, 2, "0");
                case "d":
                  return String(e2.$W);
                case "dd":
                  return h2(n2.weekdaysMin, e2.$W, o2, 2);
                case "ddd":
                  return h2(n2.weekdaysShort, e2.$W, o2, 3);
                case "dddd":
                  return o2[e2.$W];
                case "H":
                  return String(s2);
                case "HH":
                  return b.s(s2, 2, "0");
                case "h":
                  return d2(1);
                case "hh":
                  return d2(2);
                case "a":
                  return $2(s2, u2, true);
                case "A":
                  return $2(s2, u2, false);
                case "m":
                  return String(u2);
                case "mm":
                  return b.s(u2, 2, "0");
                case "s":
                  return String(e2.$s);
                case "ss":
                  return b.s(e2.$s, 2, "0");
                case "SSS":
                  return b.s(e2.$ms, 3, "0");
                case "Z":
                  return i2;
              }
              return null;
            })(t3) || i2.replace(":", "");
          }));
        }, m2.utcOffset = function() {
          return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
        }, m2.diff = function(r2, d2, l2) {
          var $2, y2 = this, M3 = b.p(d2), m3 = O(r2), v2 = (m3.utcOffset() - this.utcOffset()) * e, g2 = this - m3, D2 = function() {
            return b.m(y2, m3);
          };
          switch (M3) {
            case h:
              $2 = D2() / 12;
              break;
            case c:
              $2 = D2();
              break;
            case f:
              $2 = D2() / 3;
              break;
            case o:
              $2 = (g2 - v2) / 6048e5;
              break;
            case a:
              $2 = (g2 - v2) / 864e5;
              break;
            case u:
              $2 = g2 / n;
              break;
            case s:
              $2 = g2 / e;
              break;
            case i:
              $2 = g2 / t;
              break;
            default:
              $2 = g2;
          }
          return l2 ? $2 : b.a($2);
        }, m2.daysInMonth = function() {
          return this.endOf(c).$D;
        }, m2.$locale = function() {
          return D[this.$L];
        }, m2.locale = function(t2, e2) {
          if (!t2) return this.$L;
          var n2 = this.clone(), r2 = w(t2, e2, true);
          return r2 && (n2.$L = r2), n2;
        }, m2.clone = function() {
          return b.w(this.$d, this);
        }, m2.toDate = function() {
          return new Date(this.valueOf());
        }, m2.toJSON = function() {
          return this.isValid() ? this.toISOString() : null;
        }, m2.toISOString = function() {
          return this.$d.toISOString();
        }, m2.toString = function() {
          return this.$d.toUTCString();
        }, M2;
      })(), Y = _.prototype;
      return O.prototype = Y, [["$ms", r], ["$s", i], ["$m", s], ["$H", u], ["$W", a], ["$M", c], ["$y", h], ["$D", d]].forEach((function(t2) {
        Y[t2[1]] = function(e2) {
          return this.$g(e2, t2[0], t2[1]);
        };
      })), O.extend = function(t2, e2) {
        return t2.$i || (t2(e2, _, O), t2.$i = true), O;
      }, O.locale = w, O.isDayjs = S, O.unix = function(t2) {
        return O(1e3 * t2);
      }, O.en = D[g], O.Ls = D, O.p = {}, O;
    }));
  }
});

// src/host.ts
import { defineUnitHostPlugin, factOfRoute, recordOf as recordOf5, writeApprovalOf } from "@dsh-workbench/shared/host";

// src/declared-tools.ts
var DECLARED_TOOLS = {
  queue: { name: "superagent_queue", writes: false },
  accept: { name: "superagent_accept", writes: true },
  ask: { name: "superagent_ask", writes: true },
  report: { name: "superagent_report", writes: true }
};

// src/model/ticket.ts
var import_dayjs = __toESM(require_dayjs_min(), 1);
var UNIT_ID = "superagent";
var TICKET_FILE = "tickets.json";
var QUEUE_ROUTE = `${UNIT_ID}/queue`;
var ANSWER_RESOURCE = `${UNIT_ID}-answer`;
var STOP_RESOURCE = `${UNIT_ID}-stop`;
var TICKET_LIMIT = 40;
var TITLE_MAX = 80;
var QUESTION_MAX = 120;
var NOTE_MAX = 120;
var OPTION_LIMIT = 3;
var REPORT_KINDS = ["progress", "blocked", "done", "screened"];
var STATUSES = ["running", "attention", "done", "stopped"];
function recordOf(value) {
  return typeof value === "object" && value !== null ? value : {};
}
function textOf(value) {
  return typeof value === "string" ? value : "";
}
function countOf(value) {
  const parsed = typeof value === "number" ? value : Number.NaN;
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 0;
}
function optionOf(raw) {
  const value = recordOf(raw);
  const option = textOf(value["value"]).trim();
  const label = textOf(value["label"]).trim();
  if (option === "" || label === "") return void 0;
  return { value: option, label };
}
function collectOptions(raw) {
  const list = Array.isArray(raw) ? raw : [];
  const options = [];
  for (const one of list) {
    const option = optionOf(one);
    if (option !== void 0) options.push(option);
    if (options.length >= OPTION_LIMIT) break;
  }
  return options;
}
function questionOf(raw) {
  const value = recordOf(raw);
  const text = textOf(value["text"]).trim();
  const options = collectOptions(value["options"]);
  if (text === "" || options.length === 0) return null;
  return { text, options };
}
function ticketOf(raw) {
  const value = recordOf(raw);
  const id = textOf(value["id"]);
  const title = textOf(value["title"]).trim();
  const status = textOf(value["status"]);
  const createdAt = textOf(value["createdAt"]);
  if (id === "" || title === "" || createdAt === "") return void 0;
  if (!STATUSES.includes(status)) return void 0;
  return {
    id,
    title,
    source: textOf(value["source"]).trim(),
    status,
    createdAt,
    updatedAt: textOf(value["updatedAt"]) || createdAt,
    askedAt: textOf(value["askedAt"]),
    question: questionOf(value["question"]),
    answer: textOf(value["answer"]).trim(),
    note: textOf(value["note"]).trim()
  };
}
function dayOf(at) {
  const parsed = (0, import_dayjs.default)(at);
  if (!parsed.isValid()) return "";
  return parsed.format("YYYY-MM-DD");
}
function storeOf(raw) {
  const value = recordOf(raw);
  const list = Array.isArray(value["tickets"]) ? value["tickets"] : [];
  const tickets = [];
  for (const one of list) {
    const ticket = ticketOf(one);
    if (ticket !== void 0) tickets.push(ticket);
    if (tickets.length >= TICKET_LIMIT) break;
  }
  const counters = recordOf(value["counters"]);
  return {
    tickets,
    counters: {
      day: textOf(counters["day"]),
      screened: countOf(counters["screened"]),
      accepted: countOf(counters["accepted"]),
      ignored: countOf(counters["ignored"]),
      done: countOf(counters["done"])
    }
  };
}
function problemOfTitle(raw) {
  if (typeof raw !== "string") return "\u5DE5\u5355\u8981\u6709\u4E00\u4E2A\u6807\u9898";
  const title = raw.trim();
  if (title === "") return "\u6807\u9898\u8FD8\u662F\u7A7A\u7684\uFF1A\u5199\u6E05\u695A\u8981\u505A\u7684\u662F\u54EA\u4EF6\u4E8B";
  const length = [...title].length;
  return length > TITLE_MAX ? `\u6807\u9898\u6700\u591A ${String(TITLE_MAX)} \u5B57\uFF0C\u8FD9\u6761\u6709 ${String(length)} \u5B57` : void 0;
}
function problemOfText(raw, max, noun) {
  if (typeof raw !== "string") return `${noun}\u8981\u662F\u4E00\u53E5\u8BDD`;
  const text = raw.trim();
  if (text === "") return `${noun}\u8FD8\u662F\u7A7A\u7684`;
  const length = [...text].length;
  return length > max ? `${noun}\u6700\u591A ${String(max)} \u5B57\uFF0C\u8FD9\u6761\u6709 ${String(length)} \u5B57` : void 0;
}
function problemOfOptions(raw) {
  const list = Array.isArray(raw) ? raw : [];
  const options = list.map((one) => optionOf(one)).filter((one) => one !== void 0);
  if (options.length < 2) return "\u81F3\u5C11\u7ED9\u4E24\u4E2A\u9009\u9879\uFF1A\u53EA\u7ED9\u4E00\u4E2A\u5C31\u53D8\u6210\u901A\u77E5\u4E86";
  if (options.length > OPTION_LIMIT) return `\u6700\u591A ${String(OPTION_LIMIT)} \u4E2A\u9009\u9879`;
  return void 0;
}
function optionsOf(raw) {
  return collectOptions(raw);
}

// src/model/prefs.ts
var PREF_FILE = "prefs.json";
var PREFS_ROUTE = `${UNIT_ID}/prefs`;
var PREFS_RESOURCE = UNIT_ID;
var MODES = ["record", "named", "infer"];
var CONCURRENCY_CHOICES = [1, 2, 3, 4];
var SOURCE_CHOICES = ["GitHub", "\u98DE\u4E66", "\u672C\u5DE5\u4F5C\u533A"];
var DEFAULT_PREFS = {
  mode: "named",
  concurrency: 2,
  sources: SOURCE_CHOICES
};
function recordOf2(value) {
  return typeof value === "object" && value !== null ? value : {};
}
function modeOf(raw) {
  return MODES.find((one) => one === raw);
}
function concurrencyOf(raw) {
  const parsed = typeof raw === "number" ? raw : typeof raw === "string" ? Number(raw) : Number.NaN;
  return CONCURRENCY_CHOICES.find((one) => one === parsed);
}
function sourcesOf(raw) {
  if (!Array.isArray(raw)) return void 0;
  const picked = SOURCE_CHOICES.filter((one) => raw.includes(one));
  return picked.length === 0 ? void 0 : picked;
}
function prefsOf(store) {
  const stored = recordOf2(store.read(PREF_FILE));
  return {
    mode: modeOf(stored["mode"]) ?? DEFAULT_PREFS.mode,
    concurrency: concurrencyOf(stored["concurrency"]) ?? DEFAULT_PREFS.concurrency,
    sources: sourcesOf(stored["sources"]) ?? DEFAULT_PREFS.sources
  };
}
function applyPrefs(store, payload) {
  if (typeof payload !== "object" || payload === null) {
    throw new Error("\u504F\u597D\u5199\u9700\u8981\u4E00\u4E2A\u5BF9\u8C61\uFF1A{ mode?, concurrency?, sources?, reset? }");
  }
  const body = payload;
  if (body["reset"] === true) {
    store.remove(PREF_FILE);
    return { prefs: DEFAULT_PREFS };
  }
  const current = prefsOf(store);
  const prefs = { ...current };
  if (Object.prototype.hasOwnProperty.call(body, "mode")) {
    const mode = modeOf(body["mode"]);
    if (mode === void 0) throw new Error(`\u63A5\u5355\u6A21\u5F0F\u53EA\u8BA4 ${MODES.join(" / ")}\uFF0C\u6536\u5230\u300C${String(body["mode"])}\u300D`);
    prefs.mode = mode;
  }
  if (Object.prototype.hasOwnProperty.call(body, "concurrency")) {
    const concurrency = concurrencyOf(body["concurrency"]);
    if (concurrency === void 0) {
      throw new Error(`\u5E76\u53D1\u4E0A\u9650\u53EA\u8BA4 ${CONCURRENCY_CHOICES.join(" / ")}\uFF0C\u6536\u5230\u300C${String(body["concurrency"])}\u300D`);
    }
    prefs.concurrency = concurrency;
  }
  if (Object.prototype.hasOwnProperty.call(body, "sources")) {
    const sources = sourcesOf(body["sources"]);
    if (sources === void 0) throw new Error(`\u5141\u8BB8\u6765\u6E90\u81F3\u5C11\u8981\u9009\u4E00\u4E2A\uFF1A${SOURCE_CHOICES.join(" / ")}`);
    prefs.sources = sources;
  }
  store.write(PREF_FILE, prefs);
  return { prefs };
}

// src/host/store.ts
import { randomUUID } from "node:crypto";
import { recordOf as recordOf3, textOf as textOf2 } from "@dsh-workbench/shared/host";

// src/model/view.ts
function askedOf(value) {
  const ms = new Date(value).getTime();
  return Number.isNaN(ms) ? Number.MAX_SAFE_INTEGER : ms;
}
function queueViewOf(store) {
  const attention = [];
  const running = [];
  for (const ticket of store.tickets) {
    if (ticket.status === "attention" && ticket.question !== null) {
      attention.push({
        id: ticket.id,
        title: ticket.title,
        source: ticket.source,
        question: ticket.question.text,
        options: ticket.question.options,
        askedAt: ticket.askedAt
      });
    }
    if (ticket.status === "running") {
      running.push({
        id: ticket.id,
        title: ticket.title,
        source: ticket.source,
        note: ticket.note,
        startedAt: ticket.createdAt
      });
    }
  }
  attention.sort((left, right) => askedOf(left.askedAt) - askedOf(right.askedAt));
  running.sort((left, right) => askedOf(left.startedAt) - askedOf(right.startedAt));
  return {
    attention,
    running,
    counters: {
      screened: store.counters.screened,
      accepted: store.counters.accepted,
      ignored: store.counters.ignored,
      done: store.counters.done
    },
    blank: attention.length === 0 && running.length === 0
  };
}

// src/model/change.ts
function failed(code, message) {
  return { ok: false, code, message };
}
function countersToday(counters, at) {
  const day = dayOf(at);
  if (day === "" || day === counters.day) return counters;
  return { day, screened: 0, accepted: 0, ignored: 0, done: 0 };
}
function withCounters(store, counters) {
  return { tickets: store.tickets, counters };
}
function putTicket(store, ticket) {
  const tickets = store.tickets.filter((one) => one.id !== ticket.id);
  return { tickets: [ticket, ...tickets].slice(0, TICKET_LIMIT), counters: store.counters };
}
function findTicket(store, id) {
  return store.tickets.find((one) => one.id === id);
}
function acceptedOf(store, input) {
  const ticket = {
    id: input.id,
    title: input.title,
    source: input.source,
    status: "running",
    createdAt: input.at,
    updatedAt: input.at,
    askedAt: "",
    question: null,
    answer: "",
    note: ""
  };
  const counters = countersToday(store.counters, input.at);
  const next = { ...counters, accepted: counters.accepted + 1 };
  return { ok: true, ticket, store: putTicket(withCounters(store, next), ticket) };
}
function askedOf2(store, input) {
  const ticket = findTicket(store, input.id);
  if (ticket === void 0) return failed("no-ticket", "\u8FD9\u5F20\u5DE5\u5355\u4E0D\u5728\u4E86\uFF1A\u5148\u770B\u4E00\u773C\u961F\u5217\u518D\u95EE");
  const next = {
    ...ticket,
    status: "attention",
    question: input.question,
    askedAt: input.at,
    updatedAt: input.at
  };
  return { ok: true, ticket: next, store: putTicket(store, next) };
}
function answeredOf(store, input) {
  const ticket = findTicket(store, input.id);
  if (ticket === void 0) return failed("no-ticket", "\u8FD9\u5F20\u5DE5\u5355\u4E0D\u5728\u4E86\uFF1A\u5237\u65B0\u4E00\u4E0B\u518D\u7B54");
  const option = ticket.question?.options.find((one) => one.value === input.value);
  if (option === void 0) return failed("no-option", "\u8FD9\u4E2A\u95EE\u9898\u6CA1\u6709\u8FD9\u4E2A\u9009\u9879");
  if (option.value === "stop") {
    const stopped = { ...ticket, status: "stopped", question: null, answer: "", updatedAt: input.at };
    return { ok: true, ticket: stopped, store: putTicket(store, stopped) };
  }
  const resumed = { ...ticket, status: "running", question: null, answer: option.label, updatedAt: input.at };
  return { ok: true, ticket: resumed, store: putTicket(store, resumed) };
}
function reportedOf(store, input) {
  const ticket = findTicket(store, input.id);
  if (ticket === void 0) return failed("no-ticket", "\u8FD9\u5F20\u5DE5\u5355\u4E0D\u5728\u4E86\uFF1A\u5148\u770B\u4E00\u773C\u961F\u5217\u518D\u62A5");
  const counterBase = countersToday(store.counters, input.at);
  if (input.kind === "done") {
    const done = { ...ticket, status: "done", note: input.note, question: null, updatedAt: input.at };
    const counters = { ...counterBase, done: counterBase.done + 1 };
    return { ok: true, ticket: done, store: putTicket(withCounters(store, counters), done) };
  }
  if (input.kind === "blocked") {
    const blocked = {
      ...ticket,
      status: "attention",
      note: input.note,
      askedAt: input.at,
      updatedAt: input.at,
      question: {
        text: input.note,
        options: [
          { value: "resume", label: "\u7EE7\u7EED" },
          { value: "stop", label: "\u7EC8\u6B62" }
        ]
      }
    };
    return { ok: true, ticket: blocked, store: putTicket(store, blocked) };
  }
  const progress = { ...ticket, status: "running", note: input.note, updatedAt: input.at };
  return { ok: true, ticket: progress, store: putTicket(store, progress) };
}
function screenedOf(store, input) {
  const counters = countersToday(store.counters, input.at);
  const next = {
    ...counters,
    screened: counters.screened + input.screened,
    ignored: counters.ignored + input.ignored
  };
  return { ok: true, store: withCounters(store, next) };
}
function stoppedOf(store, input) {
  const ticket = findTicket(store, input.id);
  if (ticket === void 0) return failed("no-ticket", "\u8FD9\u5F20\u5DE5\u5355\u4E0D\u5728\u4E86");
  const stopped = { ...ticket, status: "stopped", question: null, answer: "", updatedAt: input.at };
  return { ok: true, ticket: stopped, store: putTicket(store, stopped) };
}

// src/host/store.ts
function failed2(code, message) {
  return { ok: false, code, message, text: message };
}
function createQueue(deps) {
  const storeAt = (workspace) => deps.store.for(UNIT_ID, workspace);
  const read = (workspace) => storeOf(storeAt(workspace).read(TICKET_FILE));
  const commit = (workspace, result, text) => {
    if (!result.ok) return failed2(result.code, result.message);
    storeAt(workspace).write(TICKET_FILE, result.store);
    return {
      ok: true,
      text,
      view: queueViewOf(result.store),
      ...result.ticket === void 0 ? {} : { ticket: result.ticket }
    };
  };
  return {
    read,
    view: (workspace) => queueViewOf(read(workspace)),
    accept(workspace, payload) {
      const body = recordOf3(payload);
      const problem = problemOfTitle(body["title"]);
      if (problem !== void 0) return failed2("ticket-invalid", problem);
      const title = String(body["title"]).trim();
      const result = acceptedOf(read(workspace), {
        id: `tk_${randomUUID().slice(0, 8)}`,
        title,
        source: textOf2(body["source"]).trim() || "\u672C\u5DE5\u4F5C\u533A",
        at: (/* @__PURE__ */ new Date()).toISOString()
      });
      return commit(workspace, result, `\u63A5\u4E0B\u4E86\uFF1A${title}`);
    },
    ask(workspace, payload) {
      const body = recordOf3(payload);
      const problem = problemOfText(body["question"], QUESTION_MAX, "\u95EE\u9898") ?? problemOfOptions(body["options"]);
      if (problem !== void 0) return failed2("ticket-invalid", problem);
      const options = optionsOf(body["options"]).slice(0, OPTION_LIMIT);
      const result = askedOf2(read(workspace), {
        id: textOf2(body["id"]),
        at: (/* @__PURE__ */ new Date()).toISOString(),
        question: { text: String(body["question"]).trim(), options }
      });
      return commit(workspace, result, "\u95EE\u4E0A\u4E86\uFF1A\u8FD9\u4EF6\u4E8B\u7B49\u62CD\u677F");
    },
    report(workspace, payload) {
      const body = recordOf3(payload);
      const kind = REPORT_KINDS.find((one) => one === body["kind"]);
      if (kind === void 0) return failed2("ticket-invalid", `\u62A5\u544A\u7C7B\u578B\u53EA\u8BA4 ${REPORT_KINDS.join(" / ")}`);
      const at = (/* @__PURE__ */ new Date()).toISOString();
      if (kind === "screened") {
        const result2 = screenedOf(read(workspace), {
          at,
          screened: Number(body["screened"] ?? 0) || 0,
          ignored: Number(body["ignored"] ?? 0) || 0
        });
        return commit(workspace, result2, "\u8BB0\u4E0B\u4E86\u8FD9\u4E00\u8F6E\u5FEB\u7B5B");
      }
      const note = textOf2(body["note"]).trim();
      const problem = kind === "progress" ? void 0 : problemOfText(note, NOTE_MAX, "\u8BF4\u660E");
      if (problem !== void 0) return failed2("ticket-invalid", problem);
      const result = reportedOf(read(workspace), { id: textOf2(body["id"]), at, kind, note });
      const said = kind === "done" ? "\u62A5\u4E86\u5B8C\u6210" : kind === "blocked" ? "\u62A5\u4E86\u53D7\u963B\uFF0C\u7B49\u4F60\u770B" : "\u62A5\u4E86\u8FDB\u5C55";
      return commit(workspace, result, said);
    },
    answer(workspace, payload) {
      const body = recordOf3(payload);
      const result = answeredOf(read(workspace), {
        id: textOf2(body["id"]),
        at: (/* @__PURE__ */ new Date()).toISOString(),
        value: textOf2(body["value"])
      });
      return commit(workspace, result, "\u7B54\u597D\u4E86");
    },
    stop(workspace, payload) {
      const body = recordOf3(payload);
      const result = stoppedOf(read(workspace), { id: textOf2(body["id"]), at: (/* @__PURE__ */ new Date()).toISOString() });
      return commit(workspace, result, "\u505C\u6389\u4E86");
    }
  };
}

// src/host/tools.ts
import { TEXT_OUTPUT, recordOf as recordOf4, sessionWorkspace } from "@dsh-workbench/shared/host";
var NO_WORKSPACE = "\u8FD9\u4E2A\u4F1A\u8BDD\u6CA1\u6709\u5DE5\u4F5C\u533A\uFF1A\u5148\u6253\u5F00\u4E00\u4E2A\u9879\u76EE\u518D\u770B\u961F\u5217\u3002";
function run(queue, call) {
  return async (raw, exec) => {
    const workspace = sessionWorkspace(exec);
    if (workspace === null || workspace === "") return { ok: false, text: NO_WORKSPACE };
    const answer = call(workspace, raw);
    return { ok: answer.ok, text: answer.text ?? "" };
  };
}
function viewText(view) {
  const lines = [];
  for (const one of view.attention) {
    lines.push(`\u7B49\u4F60\uFF1A${one.title}\uFF08${one.source}\uFF0C${one.id}\uFF09\u2014 ${one.question}`);
  }
  for (const one of view.running) {
    lines.push(`\u5728\u8DD1\uFF1A${one.title}\uFF08${one.id}\uFF09${one.note === "" ? "" : ` \u2014 ${one.note}`}`);
  }
  const counters = view.counters;
  lines.push(
    `\u4ECA\u5929\uFF1A\u5FEB\u7B5B ${String(counters.screened)} \xB7 \u63A5\u5355 ${String(counters.accepted)} \xB7 \u5FFD\u7565 ${String(counters.ignored)} \xB7 \u5B8C\u6210 ${String(counters.done)}`
  );
  return lines.join("\n");
}
function createTools(queue) {
  const queueTool = {
    name: DECLARED_TOOLS.queue.name,
    description: "\u770B SuperAgent \u961F\u5217\uFF1A\u7B49\u4F60\u62CD\u677F\u7684\u95EE\u9898\u3001\u5728\u8DD1\u7684\u5DE5\u5355\u3001\u4ECA\u5929\u7684\u8BA1\u6570\u3002\u53EA\u8BFB\u3002",
    parameters: { type: "object", properties: {}, additionalProperties: false },
    output: TEXT_OUTPUT,
    async execute(_raw, exec) {
      const workspace = sessionWorkspace(exec);
      if (workspace === null || workspace === "") return { ok: false, text: NO_WORKSPACE };
      return { ok: true, text: viewText(queue.view(workspace)) };
    }
  };
  const acceptTool = {
    name: DECLARED_TOOLS.accept.name,
    description: "\u63A5\u4E0B\u4E00\u4EF6\u4E8B\uFF1A\u5EFA\u4E00\u5F20\u5728\u8DD1\u7684\u5DE5\u5355\u3002\u53EA\u5199\u672C\u6A21\u5757\u81EA\u5DF1\u7684\u5DE5\u5355\u5E93\u3002",
    parameters: {
      type: "object",
      properties: {
        title: { type: "string", description: "\u8FD9\u4EF6\u4E8B\u4E00\u53E5\u8BDD\u53EB\u4EC0\u4E48\uFF0880 \u5B57\u4EE5\u5185\uFF09\u3002" },
        source: { type: "string", description: "\u4ECE\u54EA\u6765\u7684\uFF1AGitHub / \u98DE\u4E66 / \u672C\u5DE5\u4F5C\u533A\u3002" }
      },
      required: ["title"],
      additionalProperties: false
    },
    output: TEXT_OUTPUT,
    execute: run(queue, (workspace, raw) => queue.accept(workspace, recordOf4(raw)))
  };
  const askTool = {
    name: DECLARED_TOOLS.ask.name,
    description: "\u628A\u4E00\u4EF6\u4E8B\u6302\u6210\u300C\u7B49\u4F60\u62CD\u677F\u300D\uFF1A\u4E00\u6B21\u53EA\u95EE\u4E00\u4E2A\u95EE\u9898\uFF0C\u7ED9\u4E24\u4E09\u4E2A\u9009\u9879\u3002",
    parameters: {
      type: "object",
      properties: {
        id: { type: "string", description: "\u5DE5\u5355 id\uFF08\u5148\u770B\u4E00\u773C\u961F\u5217\uFF09\u3002" },
        question: { type: "string", description: "\u8981\u4EBA\u51B3\u5B9A\u7684\u90A3\u4E00\u53E5\u8BDD\uFF08120 \u5B57\u4EE5\u5185\uFF09\u3002" },
        options: {
          type: "array",
          description: "\u4E24\u4E09\u4E2A\u9009\u9879\u3002",
          items: {
            type: "object",
            properties: {
              value: { type: "string", description: "\u56DE\u7ED9\u5DE5\u5177\u7684\u503C\u3002" },
              label: { type: "string", description: "\u6309\u94AE\u4E0A\u7684\u5B57\u3002" }
            },
            required: ["value", "label"],
            additionalProperties: false
          }
        }
      },
      required: ["id", "question", "options"],
      additionalProperties: false
    },
    output: TEXT_OUTPUT,
    execute: run(queue, (workspace, raw) => queue.ask(workspace, recordOf4(raw)))
  };
  const reportTool = {
    name: DECLARED_TOOLS.report.name,
    description: "\u62A5\u8FDB\u5C55 / \u62A5\u53D7\u963B / \u62A5\u5B8C\u6210 / \u8BB0\u4E00\u8F6E\u5FEB\u7B5B\uFF08kind \u53D6 progress\u3001blocked\u3001done\u3001screened\uFF09\u3002\u53EA\u5199\u672C\u6A21\u5757\u81EA\u5DF1\u7684\u5DE5\u5355\u5E93\u3002",
    parameters: {
      type: "object",
      properties: {
        id: { type: "string", description: "\u5DE5\u5355 id\uFF1Bkind=screened \u65F6\u4E0D\u7528\u7ED9\u3002" },
        kind: { type: "string", description: "progress / blocked / done / screened\u3002" },
        note: { type: "string", description: "\u4E00\u53E5\u8BDD\u8BF4\u660E\uFF08120 \u5B57\u4EE5\u5185\uFF09\u3002" },
        screened: { type: "number", description: "kind=screened\uFF1A\u8FD9\u4E00\u8F6E\u5FEB\u7B5B\u4E86\u51E0\u6761\u3002" },
        ignored: { type: "number", description: "kind=screened\uFF1A\u5176\u4E2D\u5FFD\u7565\u4E86\u51E0\u6761\u3002" }
      },
      required: ["kind"],
      additionalProperties: false
    },
    output: TEXT_OUTPUT,
    execute: run(queue, (workspace, raw) => queue.report(workspace, recordOf4(raw)))
  };
  return [queueTool, acceptTool, askTool, reportTool];
}

// src/messages.ts
var messages = {
  zh: {
    "superagent.cardTitle": "SuperAgent",
    "superagent.approval.headline": "\u8BB0\u4E00\u6761\u5DE5\u5355",
    "superagent.approval.objectLabel": "\u5DE5\u5355\u5E93",
    "superagent.approval.object": "\u8FD9\u4E2A\u9879\u76EE\u81EA\u5DF1\u7684 SuperAgent \u961F\u5217",
    "superagent.approval.change": "\u5199 1 \u6761",
    "superagent.approval.target": "\u672C\u673A \xB7 \u5F53\u524D\u9879\u76EE",
    "superagent.approval.impact": "\u53EA\u5199\u672C\u6A21\u5757\u81EA\u5DF1\u7684\u5DE5\u5355\uFF1B\u4E0D\u4F1A\u6539 GitHub\u3001\u98DE\u4E66\u6216\u4EE3\u7801",
    "superagent.approval.extraLabel": "\u8FD9\u4E00\u6761",
    "superagent.approval.detail.accept": "\u65B0\u5EFA\u4E00\u5F20\u5728\u8DD1\u7684\u5DE5\u5355",
    "superagent.approval.detail.ask": "\u628A\u4E00\u4EF6\u6302\u6210\u7B49\u4F60\u51B3\u5B9A",
    "superagent.approval.detail.report": "\u6539\u5DE5\u5355\u6216\u8BB0\u4E00\u8F6E\u5FEB\u7B5B",
    "superagent.needProject": "\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u9879\u76EE",
    "superagent.loading": "\u6B63\u5728\u8BFB\u961F\u5217\u2026",
    "superagent.loadingHint": "\u770B\u770B\u6709\u6CA1\u6709\u7B49\u4F60\u62CD\u677F\u7684\u4E8B",
    "superagent.errorTitle": "\u8BFB\u4E0D\u5230\u961F\u5217",
    "superagent.errorHint": "\u8BF7\u786E\u8BA4\u5DE5\u4F5C\u533A\u4ECD\u7136\u53EF\u8BFB\u5199\uFF0C\u7136\u540E\u70B9\u51FB\u53F3\u4E0A\u89D2\u5237\u65B0\u91CD\u8BD5\u3002",
    "superagent.empty": "\u73B0\u5728\u6CA1\u6709\u8981\u4F60\u51B3\u5B9A\u7684\u4E8B\uFF0C\u4E5F\u6CA1\u6709\u5728\u8DD1\u7684\u6D3B\u3002",
    "superagent.attentionTitle": "\u7B49\u4F60\u62CD\u677F",
    "superagent.runningTitle": "\u5728\u8DD1",
    "superagent.noAttention": "\u73B0\u5728\u6CA1\u6709\u8981\u4F60\u51B3\u5B9A\u7684\u4E8B\u3002",
    "superagent.noRunning": "\u73B0\u5728\u6CA1\u6709\u5728\u8DD1\u7684\u6D3B\u3002",
    "superagent.stopLabel": "\u7EC8\u6B62",
    "superagent.stopAsk": "\u786E\u8BA4\u7EC8\u6B62",
    "superagent.stopCancel": "\u7B97\u4E86",
    "superagent.network": "\u7F51\u7EDC\u4E0D\u53EF\u7528\uFF0C\u8BF7\u6C42\u6CA1\u6709\u53D1\u9001\u3002",
    "superagent.today": "\u4ECA\u5929",
    "superagent.screenedLabel": "\u5FEB\u7B5B",
    "superagent.acceptedLabel": "\u63A5\u5355",
    "superagent.ignoredLabel": "\u5FFD\u7565",
    "superagent.doneLabel": "\u5B8C\u6210",
    "superagent.settingsToggle": "\u8BBE\u7F6E",
    "superagent.modeLabel": "\u63A5\u5355\u6A21\u5F0F",
    "superagent.modeHint": "\u6309\u9879\u76EE\u4FDD\u5B58\uFF1A\u4EC0\u4E48\u7B97\u4E00\u4EF6\u4E8B\u3001\u503C\u4E0D\u503C\u5F97\u63A5\u3002",
    "superagent.modeRecord": "\u53EA\u8BB0\u5F55",
    "superagent.modeNamed": "\u660E\u786E\u70B9\u540D\u624D\u63A5",
    "superagent.modeInfer": "\u63A8\u65AD\u4E5F\u7B97",
    "superagent.concurrencyLabel": "\u5E76\u53D1\u4E0A\u9650",
    "superagent.concurrencyHint": "\u540C\u65F6\u6700\u591A\u8DD1\u51E0\u4EF6\uFF1B\u591A\u51FA\u6765\u7684\u6392\u961F\u3002",
    "superagent.concurrencyUnit": " \u4EF6",
    "superagent.sourcesLabel": "\u5141\u8BB8\u6765\u6E90",
    "superagent.sourcesHint": "\u53EA\u4ECE\u8FD9\u51E0\u4E2A\u5730\u65B9\u6765\u7684\u4E8B\u624D\u4F1A\u88AB\u63A5\u3002"
  },
  en: {
    "superagent.cardTitle": "SuperAgent",
    "superagent.approval.headline": "Record a ticket",
    "superagent.approval.objectLabel": "Ticket store",
    "superagent.approval.object": "This project's SuperAgent queue",
    "superagent.approval.change": "Write 1 entry",
    "superagent.approval.target": "This machine \xB7 current project",
    "superagent.approval.impact": "Writes only this module's tickets; never touches GitHub, Feishu or code",
    "superagent.approval.extraLabel": "This entry",
    "superagent.approval.detail.accept": "Open a running ticket",
    "superagent.approval.detail.ask": "Park one for your call",
    "superagent.approval.detail.report": "Update a ticket or log a screen",
    "superagent.needProject": "Open a project first",
    "superagent.loading": "Reading the queue\u2026",
    "superagent.loadingHint": "Checking whether anything waits for your call",
    "superagent.errorTitle": "Cannot read the queue",
    "superagent.errorHint": "Check that the workspace is readable, then refresh in the top right.",
    "superagent.empty": "Nothing waits for your call, and nothing is running.",
    "superagent.attentionTitle": "Needs your call",
    "superagent.runningTitle": "Running",
    "superagent.noAttention": "Nothing waits for your call.",
    "superagent.noRunning": "Nothing is running.",
    "superagent.stopLabel": "Stop",
    "superagent.stopAsk": "Confirm stop",
    "superagent.stopCancel": "Never mind",
    "superagent.network": "Network unavailable; the request was not sent.",
    "superagent.today": "Today",
    "superagent.screenedLabel": "Screened",
    "superagent.acceptedLabel": "Accepted",
    "superagent.ignoredLabel": "Ignored",
    "superagent.doneLabel": "Done",
    "superagent.settingsToggle": "Settings",
    "superagent.modeLabel": "Intake mode",
    "superagent.modeHint": "Saved per project: what counts as work worth taking.",
    "superagent.modeRecord": "Record only",
    "superagent.modeNamed": "Only when named",
    "superagent.modeInfer": "Infer too",
    "superagent.concurrencyLabel": "Concurrency",
    "superagent.concurrencyHint": "How many run at once; the rest queue up.",
    "superagent.concurrencyUnit": " jobs",
    "superagent.sourcesLabel": "Allowed sources",
    "superagent.sourcesHint": "Only work from these places gets taken."
  }
};

// src/host.ts
var PLUGIN_ID = "@dsh-workbench/module-superagent";
var UNIT_ID2 = "superagent";
var WRITE_TOOLS = [DECLARED_TOOLS.accept.name, DECLARED_TOOLS.ask.name, DECLARED_TOOLS.report.name];
var DETAILS = {
  [DECLARED_TOOLS.accept.name]: {
    zh: messages.zh["superagent.approval.detail.accept"],
    en: messages.en["superagent.approval.detail.accept"]
  },
  [DECLARED_TOOLS.ask.name]: {
    zh: messages.zh["superagent.approval.detail.ask"],
    en: messages.en["superagent.approval.detail.ask"]
  },
  [DECLARED_TOOLS.report.name]: {
    zh: messages.zh["superagent.approval.detail.report"],
    en: messages.en["superagent.approval.detail.report"]
  }
};
var DEFAULT_DETAIL = DETAILS[DECLARED_TOOLS.accept.name] ?? { zh: "", en: "" };
var face = {
  unit: UNIT_ID2,
  mount: (deps) => {
    const queue = createQueue(deps);
    const storeAt = (workspace) => deps.store.for(UNIT_ID2, workspace === "" ? null : workspace);
    return {
      routes: {
        [QUEUE_ROUTE]: (search) => {
          const path = search.get("path") ?? "";
          if (path === "") {
            return { ok: false, error: { code: "no-path", message: "\u6CA1\u544A\u8BC9\u6211\u8981\u770B\u54EA\u4E2A\u5DE5\u4F5C\u533A\u7684\u961F\u5217" } };
          }
          return { ok: true, view: queue.view(path) };
        },
        [PREFS_ROUTE]: (search) => ({
          ok: true,
          prefs: prefsOf(storeAt(search.get("workspace") ?? search.get("path") ?? ""))
        })
      },
      prefs: {
        resource: PREFS_RESOURCE,
        handle: (payload) => {
          const body = recordOf5(payload);
          const workspace = typeof body["workspace"] === "string" ? body["workspace"] : "";
          if (workspace === "") {
            return { ok: false, error: { code: "no-workspace", message: "\u6CA1\u544A\u8BC9\u6211\u8981\u5B58\u5230\u54EA\u4E2A\u5DE5\u4F5C\u533A" } };
          }
          try {
            return { ok: true, ...applyPrefs(storeAt(workspace), payload) };
          } catch (error) {
            return {
              ok: false,
              error: {
                code: "prefs-invalid",
                message: error instanceof Error ? error.message : String(error)
              }
            };
          }
        }
      },
      registerTools: () => {
        const tools = deps.ctx.get("tools");
        if (tools === void 0) {
          deps.logger?.warn?.(`[${UNIT_ID2}] \u5916\u58F3\u6CA1\u6709\u63D0\u4F9B tools \u670D\u52A1\uFF1A\u8FD9\u51E0\u628A\u5DE5\u5177\u6CE8\u518C\u4E0D\u8FDB\u53BB`);
          return [];
        }
        return createTools(queue).map((tool) => tools.register(tool));
      },
      actions: [
        { resource: ANSWER_RESOURCE, handle: (payload) => handleAnswer(queue, payload) },
        { resource: STOP_RESOURCE, handle: (payload) => handleStop(queue, payload) }
      ],
      factsOf: (call) => {
        if (WRITE_TOOLS.includes(call.source)) return [factOfRoute(QUEUE_ROUTE)];
        if (call.source === ANSWER_RESOURCE || call.source === STOP_RESOURCE) return [factOfRoute(QUEUE_ROUTE)];
        if (call.source === PREFS_RESOURCE) return [factOfRoute(PREFS_ROUTE)];
        if (call.source === DECLARED_TOOLS.queue.name) return [];
        return void 0;
      },
      ...writeApprovalOf({
        tools: WRITE_TOOLS,
        reason: "\u4F1A\u5F80\u672C\u6A21\u5757\u81EA\u5DF1\u7684\u5DE5\u5355\u5E93\u91CC\u5199\u4E00\u6761",
        headline: {
          zh: messages.zh["superagent.approval.headline"],
          en: messages.en["superagent.approval.headline"]
        },
        detail: (call) => DETAILS[call.name ?? ""] ?? DEFAULT_DETAIL
      })
    };
  }
};
function workspaceOf(payload) {
  const body = recordOf5(payload);
  return typeof body["path"] === "string" ? body["path"] : "";
}
function handleAnswer(queue, payload) {
  const workspace = workspaceOf(payload);
  if (workspace === "") {
    return { ok: false, error: { code: "no-workspace", message: "\u5148\u6253\u5F00\u4E00\u4E2A\u9879\u76EE\u518D\u7B54" } };
  }
  const answer = queue.answer(workspace, payload);
  if (!answer.ok) return { ok: false, error: { code: answer.code ?? "answer-failed", message: answer.message ?? "" } };
  return { ok: true, view: answer.view };
}
function handleStop(queue, payload) {
  const workspace = workspaceOf(payload);
  if (workspace === "") {
    return { ok: false, error: { code: "no-workspace", message: "\u5148\u6253\u5F00\u4E00\u4E2A\u9879\u76EE\u518D\u505C" } };
  }
  const answer = queue.stop(workspace, payload);
  if (!answer.ok) return { ok: false, error: { code: answer.code ?? "stop-failed", message: answer.message ?? "" } };
  return { ok: true, view: answer.view };
}
var plugin = defineUnitHostPlugin({ name: PLUGIN_ID, unit: UNIT_ID2, face });
var name = plugin.name;
var inject = plugin.inject;
var apply = plugin.apply;
export {
  apply,
  inject,
  name
};
