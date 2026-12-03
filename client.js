// ⚠️ 本文件由 dsh-wb-module build 生成，请勿手动修改。修改 src/ 后运行：dsh-wb-module build
window.__ModuleLoader__.load({
  id: "@dsh-workbench/module-superagent",
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
    "use strict";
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
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key3 of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key3) && key3 !== except)
            __defProp(to, key3, { get: () => from[key3], enumerable: !(desc = __getOwnPropDesc(from, key3)) || desc.enumerable });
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
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

    // ../../node_modules/.pnpm/dayjs@1.11.23/node_modules/dayjs/dayjs.min.js
    var require_dayjs_min = __commonJS({
      "../../node_modules/.pnpm/dayjs@1.11.23/node_modules/dayjs/dayjs.min.js"(exports, module2) {
        !(function(t, e) {
          "object" == typeof exports && "undefined" != typeof module2 ? module2.exports = e() : "function" == typeof define && define.amd ? define(e) : (t = "undefined" != typeof globalThis ? globalThis : t || self).dayjs = e();
        })(exports, (function() {
          "use strict";
          var t = 1e3, e = 6e4, n = 36e5, r = "millisecond", i = "second", s = "minute", u = "hour", a = "day", o = "week", c = "month", f = "quarter", h7 = "year", d = "date", l = "Invalid Date", $ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, y = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, M = { name: "en", weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"), ordinal: function(t2) {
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
            return { M: c, y: h7, w: o, d: a, D: d, h: u, m: s, s: i, ms: r, Q: f }[t2] || String(t2 || "").toLowerCase().replace(/s$/, "");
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
                case h7:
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
              var n2, o2 = b.p(t2), f2 = "set" + (this.$u ? "UTC" : ""), l2 = (n2 = {}, n2[a] = f2 + "Date", n2[d] = f2 + "Date", n2[c] = f2 + "Month", n2[h7] = f2 + "FullYear", n2[u] = f2 + "Hours", n2[s] = f2 + "Minutes", n2[i] = f2 + "Seconds", n2[r] = f2 + "Milliseconds", n2)[o2], $2 = o2 === a ? this.$D + (e2 - this.$W) : e2;
              if (o2 === c || o2 === h7) {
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
              if ($2 === h7) return this.set(h7, this.$y + r2);
              if ($2 === a) return y2(1);
              if ($2 === o) return y2(7);
              var M3 = (d2 = {}, d2[s] = e, d2[u] = n, d2[i] = t, d2)[$2] || 1, m3 = this.$d.getTime() + r2 * M3;
              return b.w(m3, this);
            }, m2.subtract = function(t2, e2) {
              return this.add(-1 * t2, e2);
            }, m2.format = function(t2) {
              var e2 = this, n2 = this.$locale();
              if (!this.isValid()) return n2.invalidDate || l;
              var r2 = t2 || "YYYY-MM-DDTHH:mm:ssZ", i2 = b.z(this), s2 = this.$H, u2 = this.$m, a2 = this.$M, o2 = n2.weekdays, c2 = n2.months, f2 = n2.meridiem, h8 = function(t3, n3, i3, s3) {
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
                      return h8(n2.monthsShort, a2, c2, 3);
                    case "MMMM":
                      return h8(c2, a2);
                    case "D":
                      return e2.$D;
                    case "DD":
                      return b.s(e2.$D, 2, "0");
                    case "d":
                      return String(e2.$W);
                    case "dd":
                      return h8(n2.weekdaysMin, e2.$W, o2, 2);
                    case "ddd":
                      return h8(n2.weekdaysShort, e2.$W, o2, 3);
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
                case h7:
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
          return O.prototype = Y, [["$ms", r], ["$s", i], ["$m", s], ["$H", u], ["$W", a], ["$M", c], ["$y", h7], ["$D", d]].forEach((function(t2) {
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

    // src/client.tsx
    var client_exports = {};
    __export(client_exports, {
      apply: () => apply,
      inject: () => inject
    });
    module.exports = __toCommonJS(client_exports);

    // src/components/SuperAgentCard.tsx
    var import_react6 = require("react");
    var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
    var import_client6 = require("@dsh-workbench/core/client");

    // src/model/view.ts
    function queueStateOf(input) {
      if (input.phase === "idle") return { kind: "idle" };
      if (input.phase === "error") {
        const error = input.error;
        return { kind: "error", detail: error === void 0 ? "" : `${error.code}: ${error.message}` };
      }
      const view = input.view;
      if (view === void 0) return { kind: "loading" };
      return view.blank ? { kind: "empty", view } : { kind: "ready", view };
    }

    // src/model/ticket.ts
    var import_dayjs = __toESM(require_dayjs_min(), 1);
    var UNIT_ID = "superagent";
    var QUEUE_ROUTE = `${UNIT_ID}/queue`;
    var ANSWER_RESOURCE = `${UNIT_ID}-answer`;
    var STOP_RESOURCE = `${UNIT_ID}-stop`;

    // src/model/prefs.ts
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

    // src/components/QueueBody.tsx
    var import_react4 = require("react");
    var import_client4 = require("@dsh-workbench/core/client");

    // src/components/AttentionSection.tsx
    var import_react2 = require("react");
    var import_client3 = require("@dsh-workbench/core/client");

    // src/components/QueueRows.tsx
    var import_react = require("react");
    var import_client2 = require("@dsh-workbench/core/client");

    // src/components/when.ts
    var import_client = require("@dsh-workbench/core/client");

    // src/model/time.ts
    function timeOf(value) {
      const ms = new Date(value).getTime();
      return Number.isNaN(ms) ? void 0 : ms;
    }

    // src/components/when.ts
    function when(value, t) {
      const ms = timeOf(value);
      return ms === void 0 ? "\u2014" : import_client.kit.lib.relativeTimeAgo(ms, t);
    }

    // dsh-wb-css:C:\Users\666\.dsh\workbench\diy\packages\module-superagent\src\components\QueueBody.module.css
    var css = "._9a41a8_body {\n  display: flex;\n  flex-direction: column;\n  gap: var(--wb-len-8);\n}\n\n._9a41a8_section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--wb-len-4);\n}\n\n._9a41a8_sectionTitle {\n  margin: 0;\n  font-size: var(--wb-font-12-5);\n  font-weight: 600;\n}\n\n._9a41a8_item {\n  display: flex;\n  flex-direction: column;\n  gap: var(--wb-len-4);\n  padding: var(--wb-len-4) 0;\n}\n\n._9a41a8_itemTitle {\n  margin: 0;\n  font-weight: 600;\n}\n\n._9a41a8_itemMeta {\n  margin: 0;\n  font-size: var(--wb-font-12-5);\n}\n\n._9a41a8_question {\n  margin: 0;\n}\n\n._9a41a8_emptyLine {\n  margin: 0;\n}\n\n._9a41a8_counter {\n  margin: 0;\n  font-size: var(--wb-font-12-5);\n}\n\n._9a41a8_settings {\n  display: flex;\n  flex-direction: column;\n  gap: var(--wb-len-8);\n  padding-top: var(--wb-len-8);\n}\n";
    var key = "src\\components\\QueueBody.module.css:C:\\Users\\666\\.dsh\\workbench\\diy\\packages\\module-superagent\\src\\components\\QueueBody.module.css";
    if (typeof document !== "undefined") {
      const selector = 'style[data-dsh-wb-css="' + key + '"]';
      const applied = document.querySelector(selector);
      const style = applied === null ? document.createElement("style") : applied;
      if (applied === null) {
        style.setAttribute("data-dsh-wb-css", key);
        document.head.appendChild(style);
      }
      if (style.textContent !== css) style.textContent = css;
    }
    var QueueBody_default = { "sectionTitle": "_9a41a8_sectionTitle", "itemTitle": "_9a41a8_itemTitle", "emptyLine": "_9a41a8_emptyLine", "itemMeta": "_9a41a8_itemMeta", "question": "_9a41a8_question", "settings": "_9a41a8_settings", "section": "_9a41a8_section", "counter": "_9a41a8_counter", "body": "_9a41a8_body", "item": "_9a41a8_item" };

    // src/components/QueueRows.tsx
    var { ConfirmBar, FormActions } = import_client2.kit.components;
    var UNIT_ID2 = "superagent";
    function Section({ t, titleKey, emptyKey, rows }) {
      const body = rows.length === 0 ? [(0, import_react.createElement)("p", { key: "empty", className: QueueBody_default.emptyLine }, t(`${UNIT_ID2}.${emptyKey}`))] : rows;
      return (0, import_react.createElement)(
        "div",
        { className: QueueBody_default.section },
        (0, import_react.createElement)("p", { className: QueueBody_default.sectionTitle }, t(`${UNIT_ID2}.${titleKey}`)),
        ...body
      );
    }
    function Item({ id, title, meta, line, tail }) {
      const parts = [
        (0, import_react.createElement)("p", { key: "title", className: QueueBody_default.itemTitle }, title),
        (0, import_react.createElement)("p", { key: "meta", className: QueueBody_default.itemMeta }, meta)
      ];
      if (line !== void 0 && line !== "") parts.push((0, import_react.createElement)("p", { key: "line", className: QueueBody_default.question }, line));
      parts.push(tail);
      return (0, import_react.createElement)("div", { key: id, className: QueueBody_default.item }, ...parts);
    }
    function metaOf(t, source, note, at) {
      return [source, note, when(at, t)].filter((one) => one !== "").join(" \xB7 ");
    }
    function stopBar(t, id, actions) {
      return (0, import_react.createElement)(ConfirmBar, {
        title: t(`${UNIT_ID2}.stopAsk`),
        actions: [
          { key: "cancel", label: t(`${UNIT_ID2}.stopCancel`), onClick: actions.onCancelStop },
          {
            key: "stop",
            label: t(`${UNIT_ID2}.stopLabel`),
            kind: "danger",
            busy: actions.busy,
            onClick: () => {
              actions.onStop(id);
            }
          }
        ]
      });
    }
    function askStop(t, id, actions) {
      return (0, import_react.createElement)(FormActions, {
        actions: [
          {
            key: "stop",
            label: t(`${UNIT_ID2}.stopLabel`),
            disabled: actions.busy,
            onClick: () => {
              actions.onAskStop(id);
            }
          }
        ]
      });
    }

    // src/components/AttentionSection.tsx
    var { FormActions: FormActions2 } = import_client3.kit.components;
    function answerActions(item, actions) {
      return (0, import_react2.createElement)(FormActions2, {
        actions: item.options.map((option, index) => ({
          key: option.value,
          label: option.label,
          kind: index === 0 ? "primary" : "default",
          disabled: actions.busy,
          onClick: () => {
            actions.onAnswer(item.id, option.value);
          }
        }))
      });
    }
    function AttentionSection({ t, items, actions }) {
      const rows = items.map(
        (item) => (0, import_react2.createElement)(Item, {
          id: item.id,
          title: item.title,
          meta: metaOf(t, item.source, "", item.askedAt),
          line: item.question,
          tail: actions.confirming === item.id ? stopBar(t, item.id, actions) : answerActions(item, actions)
        })
      );
      return (0, import_react2.createElement)(Section, { t, titleKey: "attentionTitle", emptyKey: "noAttention", rows });
    }

    // src/components/RunningSection.tsx
    var import_react3 = require("react");
    function RunningSection({ t, items, actions }) {
      const rows = items.map(
        (item) => (0, import_react3.createElement)(Item, {
          id: item.id,
          title: item.title,
          meta: metaOf(t, item.source, item.note, item.startedAt),
          tail: actions.confirming === item.id ? stopBar(t, item.id, actions) : askStop(t, item.id, actions)
        })
      );
      return (0, import_react3.createElement)(Section, { t, titleKey: "runningTitle", emptyKey: "noRunning", rows });
    }

    // src/components/QueueBody.tsx
    var { CenteredState, EmptyState, IconPanelScreen } = import_client4.kit.components;
    var UNIT_ID3 = "superagent";
    function countersLine(view, t) {
      const counters = view.counters;
      const parts = [
        `${t(`${UNIT_ID3}.screenedLabel`)} ${String(counters.screened)}`,
        `${t(`${UNIT_ID3}.acceptedLabel`)} ${String(counters.accepted)}`,
        `${t(`${UNIT_ID3}.ignoredLabel`)} ${String(counters.ignored)}`,
        `${t(`${UNIT_ID3}.doneLabel`)} ${String(counters.done)}`
      ];
      return (0, import_react4.createElement)("p", { className: QueueBody_default.counter }, `${t(`${UNIT_ID3}.today`)} \xB7 ${parts.join(" \xB7 ")}`);
    }
    function QueueBody({ kind, detail, view, t, actions }) {
      if (kind === "idle") {
        return (0, import_react4.createElement)(CenteredState, { icon: null, title: t(`${UNIT_ID3}.needProject`), compact: true });
      }
      if (kind === "loading") {
        return (0, import_react4.createElement)(CenteredState, {
          icon: null,
          title: t(`${UNIT_ID3}.loading`),
          hint: t(`${UNIT_ID3}.loadingHint`),
          compact: true
        });
      }
      if (kind === "error") {
        return (0, import_react4.createElement)(CenteredState, {
          icon: null,
          title: t(`${UNIT_ID3}.errorTitle`),
          detail,
          hint: t(`${UNIT_ID3}.errorHint`),
          compact: true
        });
      }
      if (view === void 0) return (0, import_react4.createElement)(CenteredState, { icon: null, title: t(`${UNIT_ID3}.loading`), compact: true });
      if (kind === "empty") {
        return (0, import_react4.createElement)(
          "div",
          { className: QueueBody_default.body },
          (0, import_react4.createElement)(EmptyState, { text: t(`${UNIT_ID3}.empty`), icon: (0, import_react4.createElement)(IconPanelScreen, { size: 20 }), compact: true }),
          countersLine(view, t)
        );
      }
      return (0, import_react4.createElement)(
        "div",
        { className: QueueBody_default.body },
        (0, import_react4.createElement)(AttentionSection, { t, items: view.attention, actions }),
        (0, import_react4.createElement)(RunningSection, { t, items: view.running, actions }),
        countersLine(view, t)
      );
    }

    // src/components/SettingsSection.tsx
    var import_react5 = require("react");
    var import_client5 = require("@dsh-workbench/core/client");
    var { ChoiceGroup, Field, SelectField } = import_client5.kit.components;
    var UNIT_ID4 = "superagent";
    var MODE_LABELS = {
      record: "modeRecord",
      named: "modeNamed",
      infer: "modeInfer"
    };
    function SettingsSection({ t, prefs, busy, onChange }) {
      return (0, import_react5.createElement)(
        "div",
        { className: QueueBody_default.settings },
        (0, import_react5.createElement)(
          Field,
          { label: t(`${UNIT_ID4}.modeLabel`), hint: t(`${UNIT_ID4}.modeHint`) },
          (0, import_react5.createElement)(ChoiceGroup, {
            label: t(`${UNIT_ID4}.modeLabel`),
            name: "superagent-mode",
            variant: "ghost",
            disabled: busy,
            value: prefs.mode,
            options: MODES.map((mode) => ({ value: mode, label: t(`${UNIT_ID4}.${MODE_LABELS[mode]}`) })),
            onChange: (next) => {
              const mode = MODES.find((one) => one === next);
              if (mode !== void 0) onChange({ mode });
            }
          })
        ),
        (0, import_react5.createElement)(
          Field,
          { label: t(`${UNIT_ID4}.concurrencyLabel`), hint: t(`${UNIT_ID4}.concurrencyHint`) },
          (0, import_react5.createElement)(SelectField, {
            value: String(prefs.concurrency),
            disabled: busy,
            options: CONCURRENCY_CHOICES.map((choice) => ({
              value: String(choice),
              label: `${String(choice)}${t(`${UNIT_ID4}.concurrencyUnit`)}`
            })),
            onChange: (value) => {
              onChange({ concurrency: Number(value) });
            }
          })
        ),
        (0, import_react5.createElement)(
          Field,
          { label: t(`${UNIT_ID4}.sourcesLabel`), hint: t(`${UNIT_ID4}.sourcesHint`) },
          (0, import_react5.createElement)(ChoiceGroup, {
            label: t(`${UNIT_ID4}.sourcesLabel`),
            name: "superagent-sources",
            multi: true,
            variant: "ghost",
            disabled: busy,
            values: prefs.sources,
            options: SOURCE_CHOICES.map((one) => ({ value: one, label: one })),
            onChange: (next) => {
              onChange({ sources: next });
            }
          })
        )
      );
    }

    // dsh-wb-css:C:\Users\666\.dsh\workbench\diy\packages\module-superagent\src\components\SuperAgentCard.module.css
    var css2 = "._d4819c_footer {\n  display: flex;\n  justify-content: flex-end;\n  padding-top: var(--wb-len-8);\n}\n";
    var key2 = "src\\components\\SuperAgentCard.module.css:C:\\Users\\666\\.dsh\\workbench\\diy\\packages\\module-superagent\\src\\components\\SuperAgentCard.module.css";
    if (typeof document !== "undefined") {
      const selector = 'style[data-dsh-wb-css="' + key2 + '"]';
      const applied = document.querySelector(selector);
      const style = applied === null ? document.createElement("style") : applied;
      if (applied === null) {
        style.setAttribute("data-dsh-wb-css", key2);
        document.head.appendChild(style);
      }
      if (style.textContent !== css2) style.textContent = css2;
    }
    var SuperAgentCard_default = { "footer": "_d4819c_footer" };

    // src/components/SuperAgentCard.tsx
    var UNIT_ID5 = "superagent";
    var { Card, Note } = import_client6.kit.components;
    var { useApiResource, useHostWrite } = import_client6.kit.hooks;
    function SuperAgentCard(props) {
      const [turn, setTurn] = (0, import_react6.useState)(0);
      const [confirming, setConfirming] = (0, import_react6.useState)("");
      const [settingsOpen, setSettingsOpen] = (0, import_react6.useState)(false);
      const path = props.path === "" ? void 0 : props.path;
      const enabled = props.path !== "";
      const resource = useApiResource(QUEUE_ROUTE, { path }, props.refreshToken + turn, { enabled });
      const prefsResource = useApiResource(PREFS_ROUTE, { path }, turn, { enabled });
      const answerWrite = useHostWrite({
        channel: "actions",
        resource: ANSWER_RESOURCE,
        networkText: props.t(`${UNIT_ID5}.network`)
      });
      const stopWrite = useHostWrite({
        channel: "actions",
        resource: STOP_RESOURCE,
        networkText: props.t(`${UNIT_ID5}.network`)
      });
      const prefsWrite = useHostWrite({
        channel: "prefs",
        resource: PREFS_RESOURCE,
        networkText: props.t(`${UNIT_ID5}.network`)
      });
      const state = queueStateOf({
        phase: resource.phase,
        view: resource.value?.view,
        error: resource.error
      });
      const sendAnswer = (id, value) => {
        void answerWrite.send({ path: props.path, id, value }).then((outcome) => {
          if (outcome.ok) setTurn((one) => one + 1);
        });
      };
      const sendStop = (id) => {
        void stopWrite.send({ path: props.path, id }).then((outcome) => {
          setConfirming("");
          if (outcome.ok) setTurn((one) => one + 1);
        });
      };
      const failed = answerWrite.failed ?? stopWrite.failed ?? prefsWrite.failed;
      return (0, import_react6.createElement)(
        Card,
        {
          t: props.t,
          title: props.t(`${UNIT_ID5}.cardTitle`),
          refreshing: resource.phase === "loading",
          onRefresh: () => {
            props.onRefresh();
            setTurn((one) => one + 1);
          }
        },
        (0, import_react6.createElement)(QueueBody, {
          kind: state.kind,
          detail: state.kind === "error" ? state.detail : "",
          view: "view" in state ? state.view : void 0,
          t: props.t,
          actions: {
            busy: answerWrite.busy || stopWrite.busy,
            confirming,
            onAnswer: sendAnswer,
            onAskStop: setConfirming,
            onCancelStop: () => {
              setConfirming("");
            },
            onStop: sendStop
          }
        }),
        failed === null ? null : (0, import_react6.createElement)(Note, null, failed),
        (0, import_react6.createElement)(
          "div",
          { className: SuperAgentCard_default.footer },
          (0, import_react6.createElement)(
            import_dsh_client_ui_primitives.Button,
            {
              variant: "ghost",
              size: "sm",
              disabled: !enabled,
              onClick: () => {
                setSettingsOpen((open) => !open);
              }
            },
            props.t(`${UNIT_ID5}.settingsToggle`)
          )
        ),
        settingsOpen ? (0, import_react6.createElement)(SettingsSection, {
          t: props.t,
          prefs: prefsResource.value?.prefs ?? DEFAULT_PREFS,
          busy: prefsWrite.busy,
          onChange: (patch) => {
            void prefsWrite.send({ workspace: props.path, ...patch }).then((outcome) => {
              if (outcome.ok) setTurn((one) => one + 1);
            });
          }
        }) : null
      );
    }

    // src/declared-tools.ts
    var DECLARED_TOOLS = {
      queue: { name: "superagent_queue", writes: false },
      accept: { name: "superagent_accept", writes: true },
      ask: { name: "superagent_ask", writes: true },
      report: { name: "superagent_report", writes: true }
    };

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

    // src/client.tsx
    var UNIT_ID6 = "superagent";
    var WRITE_TOOLS = [DECLARED_TOOLS.accept.name, DECLARED_TOOLS.ask.name, DECLARED_TOOLS.report.name];
    function short(raw, limit) {
      const text = typeof raw === "string" ? raw.replace(/\s+/g, " ").trim() : "";
      return text.length > limit ? `${text.slice(0, limit)}\u2026` : text;
    }
    var face = {
      unit: UNIT_ID6,
      messages,
      card: (props) => SuperAgentCard({
        path: props.world?.current?.workspace?.path ?? "",
        refreshToken: props.refreshToken,
        onRefresh: props.onRefresh,
        t: props.t
      }),
      approval: {
        tools: WRITE_TOOLS,
        plan: (input, t) => {
          const title = short(input.args["title"], 60) || short(input.args["question"], 60) || short(input.args["note"], 60);
          return {
            object: t("superagent.approval.object"),
            objectLabel: t("superagent.approval.objectLabel"),
            change: t("superagent.approval.change"),
            target: t("superagent.approval.target"),
            impact: t("superagent.approval.impact"),
            ...title === "" ? {} : { extra: [{ label: t("superagent.approval.extraLabel"), value: title }] }
          };
        }
      }
    };
    var inject = ["workbenchUnits"];
    function apply(ctx) {
      const units = ctx.get("workbenchUnits");
      if (units === void 0) {
        console.warn(`[${UNIT_ID6}] \u5916\u58F3\u6CA1\u6709\u63D0\u4F9B workbenchUnits \u670D\u52A1\uFF1A\u8FD9\u5F20\u5361\u7247\u88C5\u4E0D\u8FDB\u6765`);
        return;
      }
      ctx.effect(() => units.registerUnit(face), `@dsh-workbench/module-superagent: \u6CE8\u518C ${UNIT_ID6}`);
    }

    return module.exports;
  },
});
