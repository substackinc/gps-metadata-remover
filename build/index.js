var gr = {}, q = {};
q.byteLength = Xr;
q.toByteArray = Wr;
q.fromByteArray = Yr;
var M = [], _ = [], Vr = typeof Uint8Array < "u" ? Uint8Array : Array, rr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var O = 0, Pr = rr.length; O < Pr; ++O)
  M[O] = rr[O], _[rr.charCodeAt(O)] = O;
_[45] = 62;
_[95] = 63;
function Er(a) {
  var u = a.length;
  if (u % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var s = a.indexOf("=");
  s === -1 && (s = u);
  var w = s === u ? 0 : 4 - s % 4;
  return [s, w];
}
function Xr(a) {
  var u = Er(a), s = u[0], w = u[1];
  return (s + w) * 3 / 4 - w;
}
function zr(a, u, s) {
  return (u + s) * 3 / 4 - s;
}
function Wr(a) {
  var u, s = Er(a), w = s[0], l = s[1], h = new Vr(zr(a, w, l)), p = 0, i = l > 0 ? w - 4 : w, y;
  for (y = 0; y < i; y += 4)
    u = _[a.charCodeAt(y)] << 18 | _[a.charCodeAt(y + 1)] << 12 | _[a.charCodeAt(y + 2)] << 6 | _[a.charCodeAt(y + 3)], h[p++] = u >> 16 & 255, h[p++] = u >> 8 & 255, h[p++] = u & 255;
  return l === 2 && (u = _[a.charCodeAt(y)] << 2 | _[a.charCodeAt(y + 1)] >> 4, h[p++] = u & 255), l === 1 && (u = _[a.charCodeAt(y)] << 10 | _[a.charCodeAt(y + 1)] << 4 | _[a.charCodeAt(y + 2)] >> 2, h[p++] = u >> 8 & 255, h[p++] = u & 255), h;
}
function Hr(a) {
  return M[a >> 18 & 63] + M[a >> 12 & 63] + M[a >> 6 & 63] + M[a & 63];
}
function Jr(a, u, s) {
  for (var w, l = [], h = u; h < s; h += 3)
    w = (a[h] << 16 & 16711680) + (a[h + 1] << 8 & 65280) + (a[h + 2] & 255), l.push(Hr(w));
  return l.join("");
}
function Yr(a) {
  for (var u, s = a.length, w = s % 3, l = [], h = 16383, p = 0, i = s - w; p < i; p += h)
    l.push(Jr(a, p, p + h > i ? i : p + h));
  return w === 1 ? (u = a[s - 1], l.push(
    M[u >> 2] + M[u << 4 & 63] + "=="
  )) : w === 2 && (u = (a[s - 2] << 8) + a[s - 1], l.push(
    M[u >> 10] + M[u >> 4 & 63] + M[u << 2 & 63] + "="
  )), l.join("");
}
var ir = {};
/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
ir.read = function(a, u, s, w, l) {
  var h, p, i = l * 8 - w - 1, y = (1 << i) - 1, g = y >> 1, x = -7, E = s ? l - 1 : 0, A = s ? -1 : 1, F = a[u + E];
  for (E += A, h = F & (1 << -x) - 1, F >>= -x, x += i; x > 0; h = h * 256 + a[u + E], E += A, x -= 8)
    ;
  for (p = h & (1 << -x) - 1, h >>= -x, x += w; x > 0; p = p * 256 + a[u + E], E += A, x -= 8)
    ;
  if (h === 0)
    h = 1 - g;
  else {
    if (h === y)
      return p ? NaN : (F ? -1 : 1) * (1 / 0);
    p = p + Math.pow(2, w), h = h - g;
  }
  return (F ? -1 : 1) * p * Math.pow(2, h - w);
};
ir.write = function(a, u, s, w, l, h) {
  var p, i, y, g = h * 8 - l - 1, x = (1 << g) - 1, E = x >> 1, A = l === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, F = w ? 0 : h - 1, C = w ? 1 : -1, k = u < 0 || u === 0 && 1 / u < 0 ? 1 : 0;
  for (u = Math.abs(u), isNaN(u) || u === 1 / 0 ? (i = isNaN(u) ? 1 : 0, p = x) : (p = Math.floor(Math.log(u) / Math.LN2), u * (y = Math.pow(2, -p)) < 1 && (p--, y *= 2), p + E >= 1 ? u += A / y : u += A * Math.pow(2, 1 - E), u * y >= 2 && (p++, y /= 2), p + E >= x ? (i = 0, p = x) : p + E >= 1 ? (i = (u * y - 1) * Math.pow(2, l), p = p + E) : (i = u * Math.pow(2, E - 1) * Math.pow(2, l), p = 0)); l >= 8; a[s + F] = i & 255, F += C, i /= 256, l -= 8)
    ;
  for (p = p << l | i, g += l; g > 0; a[s + F] = p & 255, F += C, p /= 256, g -= 8)
    ;
  a[s + F - C] |= k * 128;
};
/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */
(function(a) {
  var u = q, s = ir, w = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
  a.Buffer = i, a.SlowBuffer = N, a.INSPECT_MAX_BYTES = 50;
  var l = 2147483647;
  a.kMaxLength = l, i.TYPED_ARRAY_SUPPORT = h(), !i.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error(
    "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
  );
  function h() {
    try {
      var e = new Uint8Array(1), r = { foo: function() {
        return 42;
      } };
      return Object.setPrototypeOf(r, Uint8Array.prototype), Object.setPrototypeOf(e, r), e.foo() === 42;
    } catch {
      return !1;
    }
  }
  Object.defineProperty(i.prototype, "parent", {
    enumerable: !0,
    get: function() {
      if (i.isBuffer(this))
        return this.buffer;
    }
  }), Object.defineProperty(i.prototype, "offset", {
    enumerable: !0,
    get: function() {
      if (i.isBuffer(this))
        return this.byteOffset;
    }
  });
  function p(e) {
    if (e > l)
      throw new RangeError('The value "' + e + '" is invalid for option "size"');
    var r = new Uint8Array(e);
    return Object.setPrototypeOf(r, i.prototype), r;
  }
  function i(e, r, t) {
    if (typeof e == "number") {
      if (typeof r == "string")
        throw new TypeError(
          'The "string" argument must be of type string. Received type number'
        );
      return E(e);
    }
    return y(e, r, t);
  }
  i.poolSize = 8192;
  function y(e, r, t) {
    if (typeof e == "string")
      return A(e, r);
    if (ArrayBuffer.isView(e))
      return C(e);
    if (e == null)
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e
      );
    if (L(e, ArrayBuffer) || e && L(e.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (L(e, SharedArrayBuffer) || e && L(e.buffer, SharedArrayBuffer)))
      return k(e, r, t);
    if (typeof e == "number")
      throw new TypeError(
        'The "value" argument must not be of type number. Received type number'
      );
    var n = e.valueOf && e.valueOf();
    if (n != null && n !== e)
      return i.from(n, r, t);
    var o = V(e);
    if (o)
      return o;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof e[Symbol.toPrimitive] == "function")
      return i.from(
        e[Symbol.toPrimitive]("string"),
        r,
        t
      );
    throw new TypeError(
      "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e
    );
  }
  i.from = function(e, r, t) {
    return y(e, r, t);
  }, Object.setPrototypeOf(i.prototype, Uint8Array.prototype), Object.setPrototypeOf(i, Uint8Array);
  function g(e) {
    if (typeof e != "number")
      throw new TypeError('"size" argument must be of type number');
    if (e < 0)
      throw new RangeError('The value "' + e + '" is invalid for option "size"');
  }
  function x(e, r, t) {
    return g(e), e <= 0 ? p(e) : r !== void 0 ? typeof t == "string" ? p(e).fill(r, t) : p(e).fill(r) : p(e);
  }
  i.alloc = function(e, r, t) {
    return x(e, r, t);
  };
  function E(e) {
    return g(e), p(e < 0 ? 0 : G(e) | 0);
  }
  i.allocUnsafe = function(e) {
    return E(e);
  }, i.allocUnsafeSlow = function(e) {
    return E(e);
  };
  function A(e, r) {
    if ((typeof r != "string" || r === "") && (r = "utf8"), !i.isEncoding(r))
      throw new TypeError("Unknown encoding: " + r);
    var t = R(e, r) | 0, n = p(t), o = n.write(e, r);
    return o !== t && (n = n.slice(0, o)), n;
  }
  function F(e) {
    for (var r = e.length < 0 ? 0 : G(e.length) | 0, t = p(r), n = 0; n < r; n += 1)
      t[n] = e[n] & 255;
    return t;
  }
  function C(e) {
    if (L(e, Uint8Array)) {
      var r = new Uint8Array(e);
      return k(r.buffer, r.byteOffset, r.byteLength);
    }
    return F(e);
  }
  function k(e, r, t) {
    if (r < 0 || e.byteLength < r)
      throw new RangeError('"offset" is outside of buffer bounds');
    if (e.byteLength < r + (t || 0))
      throw new RangeError('"length" is outside of buffer bounds');
    var n;
    return r === void 0 && t === void 0 ? n = new Uint8Array(e) : t === void 0 ? n = new Uint8Array(e, r) : n = new Uint8Array(e, r, t), Object.setPrototypeOf(n, i.prototype), n;
  }
  function V(e) {
    if (i.isBuffer(e)) {
      var r = G(e.length) | 0, t = p(r);
      return t.length === 0 || e.copy(t, 0, 0, r), t;
    }
    if (e.length !== void 0)
      return typeof e.length != "number" || Q(e.length) ? p(0) : F(e);
    if (e.type === "Buffer" && Array.isArray(e.data))
      return F(e.data);
  }
  function G(e) {
    if (e >= l)
      throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + l.toString(16) + " bytes");
    return e | 0;
  }
  function N(e) {
    return +e != e && (e = 0), i.alloc(+e);
  }
  i.isBuffer = function(r) {
    return r != null && r._isBuffer === !0 && r !== i.prototype;
  }, i.compare = function(r, t) {
    if (L(r, Uint8Array) && (r = i.from(r, r.offset, r.byteLength)), L(t, Uint8Array) && (t = i.from(t, t.offset, t.byteLength)), !i.isBuffer(r) || !i.isBuffer(t))
      throw new TypeError(
        'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
      );
    if (r === t)
      return 0;
    for (var n = r.length, o = t.length, f = 0, c = Math.min(n, o); f < c; ++f)
      if (r[f] !== t[f]) {
        n = r[f], o = t[f];
        break;
      }
    return n < o ? -1 : o < n ? 1 : 0;
  }, i.isEncoding = function(r) {
    switch (String(r).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return !0;
      default:
        return !1;
    }
  }, i.concat = function(r, t) {
    if (!Array.isArray(r))
      throw new TypeError('"list" argument must be an Array of Buffers');
    if (r.length === 0)
      return i.alloc(0);
    var n;
    if (t === void 0)
      for (t = 0, n = 0; n < r.length; ++n)
        t += r[n].length;
    var o = i.allocUnsafe(t), f = 0;
    for (n = 0; n < r.length; ++n) {
      var c = r[n];
      if (L(c, Uint8Array))
        f + c.length > o.length ? i.from(c).copy(o, f) : Uint8Array.prototype.set.call(
          o,
          c,
          f
        );
      else if (i.isBuffer(c))
        c.copy(o, f);
      else
        throw new TypeError('"list" argument must be an Array of Buffers');
      f += c.length;
    }
    return o;
  };
  function R(e, r) {
    if (i.isBuffer(e))
      return e.length;
    if (ArrayBuffer.isView(e) || L(e, ArrayBuffer))
      return e.byteLength;
    if (typeof e != "string")
      throw new TypeError(
        'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof e
      );
    var t = e.length, n = arguments.length > 2 && arguments[2] === !0;
    if (!n && t === 0)
      return 0;
    for (var o = !1; ; )
      switch (r) {
        case "ascii":
        case "latin1":
        case "binary":
          return t;
        case "utf8":
        case "utf-8":
          return j(e).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return t * 2;
        case "hex":
          return t >>> 1;
        case "base64":
          return hr(e).length;
        default:
          if (o)
            return n ? -1 : j(e).length;
          r = ("" + r).toLowerCase(), o = !0;
      }
  }
  i.byteLength = R;
  function P(e, r, t) {
    var n = !1;
    if ((r === void 0 || r < 0) && (r = 0), r > this.length || ((t === void 0 || t > this.length) && (t = this.length), t <= 0) || (t >>>= 0, r >>>= 0, t <= r))
      return "";
    for (e || (e = "utf8"); ; )
      switch (e) {
        case "hex":
          return Lr(this, r, t);
        case "utf8":
        case "utf-8":
          return ar(this, r, t);
        case "ascii":
          return Cr(this, r, t);
        case "latin1":
        case "binary":
          return Dr(this, r, t);
        case "base64":
          return Sr(this, r, t);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return Mr(this, r, t);
        default:
          if (n)
            throw new TypeError("Unknown encoding: " + e);
          e = (e + "").toLowerCase(), n = !0;
      }
  }
  i.prototype._isBuffer = !0;
  function D(e, r, t) {
    var n = e[r];
    e[r] = e[t], e[t] = n;
  }
  i.prototype.swap16 = function() {
    var r = this.length;
    if (r % 2 !== 0)
      throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var t = 0; t < r; t += 2)
      D(this, t, t + 1);
    return this;
  }, i.prototype.swap32 = function() {
    var r = this.length;
    if (r % 4 !== 0)
      throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var t = 0; t < r; t += 4)
      D(this, t, t + 3), D(this, t + 1, t + 2);
    return this;
  }, i.prototype.swap64 = function() {
    var r = this.length;
    if (r % 8 !== 0)
      throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var t = 0; t < r; t += 8)
      D(this, t, t + 7), D(this, t + 1, t + 6), D(this, t + 2, t + 5), D(this, t + 3, t + 4);
    return this;
  }, i.prototype.toString = function() {
    var r = this.length;
    return r === 0 ? "" : arguments.length === 0 ? ar(this, 0, r) : P.apply(this, arguments);
  }, i.prototype.toLocaleString = i.prototype.toString, i.prototype.equals = function(r) {
    if (!i.isBuffer(r))
      throw new TypeError("Argument must be a Buffer");
    return this === r ? !0 : i.compare(this, r) === 0;
  }, i.prototype.inspect = function() {
    var r = "", t = a.INSPECT_MAX_BYTES;
    return r = this.toString("hex", 0, t).replace(/(.{2})/g, "$1 ").trim(), this.length > t && (r += " ... "), "<Buffer " + r + ">";
  }, w && (i.prototype[w] = i.prototype.inspect), i.prototype.compare = function(r, t, n, o, f) {
    if (L(r, Uint8Array) && (r = i.from(r, r.offset, r.byteLength)), !i.isBuffer(r))
      throw new TypeError(
        'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof r
      );
    if (t === void 0 && (t = 0), n === void 0 && (n = r ? r.length : 0), o === void 0 && (o = 0), f === void 0 && (f = this.length), t < 0 || n > r.length || o < 0 || f > this.length)
      throw new RangeError("out of range index");
    if (o >= f && t >= n)
      return 0;
    if (o >= f)
      return -1;
    if (t >= n)
      return 1;
    if (t >>>= 0, n >>>= 0, o >>>= 0, f >>>= 0, this === r)
      return 0;
    for (var c = f - o, m = n - t, v = Math.min(c, m), T = this.slice(o, f), B = r.slice(t, n), U = 0; U < v; ++U)
      if (T[U] !== B[U]) {
        c = T[U], m = B[U];
        break;
      }
    return c < m ? -1 : m < c ? 1 : 0;
  };
  function X(e, r, t, n, o) {
    if (e.length === 0)
      return -1;
    if (typeof t == "string" ? (n = t, t = 0) : t > 2147483647 ? t = 2147483647 : t < -2147483648 && (t = -2147483648), t = +t, Q(t) && (t = o ? 0 : e.length - 1), t < 0 && (t = e.length + t), t >= e.length) {
      if (o)
        return -1;
      t = e.length - 1;
    } else if (t < 0)
      if (o)
        t = 0;
      else
        return -1;
    if (typeof r == "string" && (r = i.from(r, n)), i.isBuffer(r))
      return r.length === 0 ? -1 : z(e, r, t, n, o);
    if (typeof r == "number")
      return r = r & 255, typeof Uint8Array.prototype.indexOf == "function" ? o ? Uint8Array.prototype.indexOf.call(e, r, t) : Uint8Array.prototype.lastIndexOf.call(e, r, t) : z(e, [r], t, n, o);
    throw new TypeError("val must be string, number or Buffer");
  }
  function z(e, r, t, n, o) {
    var f = 1, c = e.length, m = r.length;
    if (n !== void 0 && (n = String(n).toLowerCase(), n === "ucs2" || n === "ucs-2" || n === "utf16le" || n === "utf-16le")) {
      if (e.length < 2 || r.length < 2)
        return -1;
      f = 2, c /= 2, m /= 2, t /= 2;
    }
    function v(pr, lr) {
      return f === 1 ? pr[lr] : pr.readUInt16BE(lr * f);
    }
    var T;
    if (o) {
      var B = -1;
      for (T = t; T < c; T++)
        if (v(e, T) === v(r, B === -1 ? 0 : T - B)) {
          if (B === -1 && (B = T), T - B + 1 === m)
            return B * f;
        } else
          B !== -1 && (T -= T - B), B = -1;
    } else
      for (t + m > c && (t = c - m), T = t; T >= 0; T--) {
        for (var U = !0, H = 0; H < m; H++)
          if (v(e, T + H) !== v(r, H)) {
            U = !1;
            break;
          }
        if (U)
          return T;
      }
    return -1;
  }
  i.prototype.includes = function(r, t, n) {
    return this.indexOf(r, t, n) !== -1;
  }, i.prototype.indexOf = function(r, t, n) {
    return X(this, r, t, n, !0);
  }, i.prototype.lastIndexOf = function(r, t, n) {
    return X(this, r, t, n, !1);
  };
  function Z(e, r, t, n) {
    t = Number(t) || 0;
    var o = e.length - t;
    n ? (n = Number(n), n > o && (n = o)) : n = o;
    var f = r.length;
    n > f / 2 && (n = f / 2);
    for (var c = 0; c < n; ++c) {
      var m = parseInt(r.substr(c * 2, 2), 16);
      if (Q(m))
        return c;
      e[t + c] = m;
    }
    return c;
  }
  function Ur(e, r, t, n) {
    return W(j(r, e.length - t), e, t, n);
  }
  function Ir(e, r, t, n) {
    return W(Gr(r), e, t, n);
  }
  function Br(e, r, t, n) {
    return W(hr(r), e, t, n);
  }
  function br(e, r, t, n) {
    return W(Nr(r, e.length - t), e, t, n);
  }
  i.prototype.write = function(r, t, n, o) {
    if (t === void 0)
      o = "utf8", n = this.length, t = 0;
    else if (n === void 0 && typeof t == "string")
      o = t, n = this.length, t = 0;
    else if (isFinite(t))
      t = t >>> 0, isFinite(n) ? (n = n >>> 0, o === void 0 && (o = "utf8")) : (o = n, n = void 0);
    else
      throw new Error(
        "Buffer.write(string, encoding, offset[, length]) is no longer supported"
      );
    var f = this.length - t;
    if ((n === void 0 || n > f) && (n = f), r.length > 0 && (n < 0 || t < 0) || t > this.length)
      throw new RangeError("Attempt to write outside buffer bounds");
    o || (o = "utf8");
    for (var c = !1; ; )
      switch (o) {
        case "hex":
          return Z(this, r, t, n);
        case "utf8":
        case "utf-8":
          return Ur(this, r, t, n);
        case "ascii":
        case "latin1":
        case "binary":
          return Ir(this, r, t, n);
        case "base64":
          return Br(this, r, t, n);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return br(this, r, t, n);
        default:
          if (c)
            throw new TypeError("Unknown encoding: " + o);
          o = ("" + o).toLowerCase(), c = !0;
      }
  }, i.prototype.toJSON = function() {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0)
    };
  };
  function Sr(e, r, t) {
    return r === 0 && t === e.length ? u.fromByteArray(e) : u.fromByteArray(e.slice(r, t));
  }
  function ar(e, r, t) {
    t = Math.min(e.length, t);
    for (var n = [], o = r; o < t; ) {
      var f = e[o], c = null, m = f > 239 ? 4 : f > 223 ? 3 : f > 191 ? 2 : 1;
      if (o + m <= t) {
        var v, T, B, U;
        switch (m) {
          case 1:
            f < 128 && (c = f);
            break;
          case 2:
            v = e[o + 1], (v & 192) === 128 && (U = (f & 31) << 6 | v & 63, U > 127 && (c = U));
            break;
          case 3:
            v = e[o + 1], T = e[o + 2], (v & 192) === 128 && (T & 192) === 128 && (U = (f & 15) << 12 | (v & 63) << 6 | T & 63, U > 2047 && (U < 55296 || U > 57343) && (c = U));
            break;
          case 4:
            v = e[o + 1], T = e[o + 2], B = e[o + 3], (v & 192) === 128 && (T & 192) === 128 && (B & 192) === 128 && (U = (f & 15) << 18 | (v & 63) << 12 | (T & 63) << 6 | B & 63, U > 65535 && U < 1114112 && (c = U));
        }
      }
      c === null ? (c = 65533, m = 1) : c > 65535 && (c -= 65536, n.push(c >>> 10 & 1023 | 55296), c = 56320 | c & 1023), n.push(c), o += m;
    }
    return _r(n);
  }
  var ur = 4096;
  function _r(e) {
    var r = e.length;
    if (r <= ur)
      return String.fromCharCode.apply(String, e);
    for (var t = "", n = 0; n < r; )
      t += String.fromCharCode.apply(
        String,
        e.slice(n, n += ur)
      );
    return t;
  }
  function Cr(e, r, t) {
    var n = "";
    t = Math.min(e.length, t);
    for (var o = r; o < t; ++o)
      n += String.fromCharCode(e[o] & 127);
    return n;
  }
  function Dr(e, r, t) {
    var n = "";
    t = Math.min(e.length, t);
    for (var o = r; o < t; ++o)
      n += String.fromCharCode(e[o]);
    return n;
  }
  function Lr(e, r, t) {
    var n = e.length;
    (!r || r < 0) && (r = 0), (!t || t < 0 || t > n) && (t = n);
    for (var o = "", f = r; f < t; ++f)
      o += Or[e[f]];
    return o;
  }
  function Mr(e, r, t) {
    for (var n = e.slice(r, t), o = "", f = 0; f < n.length - 1; f += 2)
      o += String.fromCharCode(n[f] + n[f + 1] * 256);
    return o;
  }
  i.prototype.slice = function(r, t) {
    var n = this.length;
    r = ~~r, t = t === void 0 ? n : ~~t, r < 0 ? (r += n, r < 0 && (r = 0)) : r > n && (r = n), t < 0 ? (t += n, t < 0 && (t = 0)) : t > n && (t = n), t < r && (t = r);
    var o = this.subarray(r, t);
    return Object.setPrototypeOf(o, i.prototype), o;
  };
  function I(e, r, t) {
    if (e % 1 !== 0 || e < 0)
      throw new RangeError("offset is not uint");
    if (e + r > t)
      throw new RangeError("Trying to access beyond buffer length");
  }
  i.prototype.readUintLE = i.prototype.readUIntLE = function(r, t, n) {
    r = r >>> 0, t = t >>> 0, n || I(r, t, this.length);
    for (var o = this[r], f = 1, c = 0; ++c < t && (f *= 256); )
      o += this[r + c] * f;
    return o;
  }, i.prototype.readUintBE = i.prototype.readUIntBE = function(r, t, n) {
    r = r >>> 0, t = t >>> 0, n || I(r, t, this.length);
    for (var o = this[r + --t], f = 1; t > 0 && (f *= 256); )
      o += this[r + --t] * f;
    return o;
  }, i.prototype.readUint8 = i.prototype.readUInt8 = function(r, t) {
    return r = r >>> 0, t || I(r, 1, this.length), this[r];
  }, i.prototype.readUint16LE = i.prototype.readUInt16LE = function(r, t) {
    return r = r >>> 0, t || I(r, 2, this.length), this[r] | this[r + 1] << 8;
  }, i.prototype.readUint16BE = i.prototype.readUInt16BE = function(r, t) {
    return r = r >>> 0, t || I(r, 2, this.length), this[r] << 8 | this[r + 1];
  }, i.prototype.readUint32LE = i.prototype.readUInt32LE = function(r, t) {
    return r = r >>> 0, t || I(r, 4, this.length), (this[r] | this[r + 1] << 8 | this[r + 2] << 16) + this[r + 3] * 16777216;
  }, i.prototype.readUint32BE = i.prototype.readUInt32BE = function(r, t) {
    return r = r >>> 0, t || I(r, 4, this.length), this[r] * 16777216 + (this[r + 1] << 16 | this[r + 2] << 8 | this[r + 3]);
  }, i.prototype.readIntLE = function(r, t, n) {
    r = r >>> 0, t = t >>> 0, n || I(r, t, this.length);
    for (var o = this[r], f = 1, c = 0; ++c < t && (f *= 256); )
      o += this[r + c] * f;
    return f *= 128, o >= f && (o -= Math.pow(2, 8 * t)), o;
  }, i.prototype.readIntBE = function(r, t, n) {
    r = r >>> 0, t = t >>> 0, n || I(r, t, this.length);
    for (var o = t, f = 1, c = this[r + --o]; o > 0 && (f *= 256); )
      c += this[r + --o] * f;
    return f *= 128, c >= f && (c -= Math.pow(2, 8 * t)), c;
  }, i.prototype.readInt8 = function(r, t) {
    return r = r >>> 0, t || I(r, 1, this.length), this[r] & 128 ? (255 - this[r] + 1) * -1 : this[r];
  }, i.prototype.readInt16LE = function(r, t) {
    r = r >>> 0, t || I(r, 2, this.length);
    var n = this[r] | this[r + 1] << 8;
    return n & 32768 ? n | 4294901760 : n;
  }, i.prototype.readInt16BE = function(r, t) {
    r = r >>> 0, t || I(r, 2, this.length);
    var n = this[r + 1] | this[r] << 8;
    return n & 32768 ? n | 4294901760 : n;
  }, i.prototype.readInt32LE = function(r, t) {
    return r = r >>> 0, t || I(r, 4, this.length), this[r] | this[r + 1] << 8 | this[r + 2] << 16 | this[r + 3] << 24;
  }, i.prototype.readInt32BE = function(r, t) {
    return r = r >>> 0, t || I(r, 4, this.length), this[r] << 24 | this[r + 1] << 16 | this[r + 2] << 8 | this[r + 3];
  }, i.prototype.readFloatLE = function(r, t) {
    return r = r >>> 0, t || I(r, 4, this.length), s.read(this, r, !0, 23, 4);
  }, i.prototype.readFloatBE = function(r, t) {
    return r = r >>> 0, t || I(r, 4, this.length), s.read(this, r, !1, 23, 4);
  }, i.prototype.readDoubleLE = function(r, t) {
    return r = r >>> 0, t || I(r, 8, this.length), s.read(this, r, !0, 52, 8);
  }, i.prototype.readDoubleBE = function(r, t) {
    return r = r >>> 0, t || I(r, 8, this.length), s.read(this, r, !1, 52, 8);
  };
  function S(e, r, t, n, o, f) {
    if (!i.isBuffer(e))
      throw new TypeError('"buffer" argument must be a Buffer instance');
    if (r > o || r < f)
      throw new RangeError('"value" argument is out of bounds');
    if (t + n > e.length)
      throw new RangeError("Index out of range");
  }
  i.prototype.writeUintLE = i.prototype.writeUIntLE = function(r, t, n, o) {
    if (r = +r, t = t >>> 0, n = n >>> 0, !o) {
      var f = Math.pow(2, 8 * n) - 1;
      S(this, r, t, n, f, 0);
    }
    var c = 1, m = 0;
    for (this[t] = r & 255; ++m < n && (c *= 256); )
      this[t + m] = r / c & 255;
    return t + n;
  }, i.prototype.writeUintBE = i.prototype.writeUIntBE = function(r, t, n, o) {
    if (r = +r, t = t >>> 0, n = n >>> 0, !o) {
      var f = Math.pow(2, 8 * n) - 1;
      S(this, r, t, n, f, 0);
    }
    var c = n - 1, m = 1;
    for (this[t + c] = r & 255; --c >= 0 && (m *= 256); )
      this[t + c] = r / m & 255;
    return t + n;
  }, i.prototype.writeUint8 = i.prototype.writeUInt8 = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 1, 255, 0), this[t] = r & 255, t + 1;
  }, i.prototype.writeUint16LE = i.prototype.writeUInt16LE = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 2, 65535, 0), this[t] = r & 255, this[t + 1] = r >>> 8, t + 2;
  }, i.prototype.writeUint16BE = i.prototype.writeUInt16BE = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 2, 65535, 0), this[t] = r >>> 8, this[t + 1] = r & 255, t + 2;
  }, i.prototype.writeUint32LE = i.prototype.writeUInt32LE = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 4, 4294967295, 0), this[t + 3] = r >>> 24, this[t + 2] = r >>> 16, this[t + 1] = r >>> 8, this[t] = r & 255, t + 4;
  }, i.prototype.writeUint32BE = i.prototype.writeUInt32BE = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 4, 4294967295, 0), this[t] = r >>> 24, this[t + 1] = r >>> 16, this[t + 2] = r >>> 8, this[t + 3] = r & 255, t + 4;
  }, i.prototype.writeIntLE = function(r, t, n, o) {
    if (r = +r, t = t >>> 0, !o) {
      var f = Math.pow(2, 8 * n - 1);
      S(this, r, t, n, f - 1, -f);
    }
    var c = 0, m = 1, v = 0;
    for (this[t] = r & 255; ++c < n && (m *= 256); )
      r < 0 && v === 0 && this[t + c - 1] !== 0 && (v = 1), this[t + c] = (r / m >> 0) - v & 255;
    return t + n;
  }, i.prototype.writeIntBE = function(r, t, n, o) {
    if (r = +r, t = t >>> 0, !o) {
      var f = Math.pow(2, 8 * n - 1);
      S(this, r, t, n, f - 1, -f);
    }
    var c = n - 1, m = 1, v = 0;
    for (this[t + c] = r & 255; --c >= 0 && (m *= 256); )
      r < 0 && v === 0 && this[t + c + 1] !== 0 && (v = 1), this[t + c] = (r / m >> 0) - v & 255;
    return t + n;
  }, i.prototype.writeInt8 = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 1, 127, -128), r < 0 && (r = 255 + r + 1), this[t] = r & 255, t + 1;
  }, i.prototype.writeInt16LE = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 2, 32767, -32768), this[t] = r & 255, this[t + 1] = r >>> 8, t + 2;
  }, i.prototype.writeInt16BE = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 2, 32767, -32768), this[t] = r >>> 8, this[t + 1] = r & 255, t + 2;
  }, i.prototype.writeInt32LE = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 4, 2147483647, -2147483648), this[t] = r & 255, this[t + 1] = r >>> 8, this[t + 2] = r >>> 16, this[t + 3] = r >>> 24, t + 4;
  }, i.prototype.writeInt32BE = function(r, t, n) {
    return r = +r, t = t >>> 0, n || S(this, r, t, 4, 2147483647, -2147483648), r < 0 && (r = 4294967295 + r + 1), this[t] = r >>> 24, this[t + 1] = r >>> 16, this[t + 2] = r >>> 8, this[t + 3] = r & 255, t + 4;
  };
  function fr(e, r, t, n, o, f) {
    if (t + n > e.length)
      throw new RangeError("Index out of range");
    if (t < 0)
      throw new RangeError("Index out of range");
  }
  function cr(e, r, t, n, o) {
    return r = +r, t = t >>> 0, o || fr(e, r, t, 4), s.write(e, r, t, n, 23, 4), t + 4;
  }
  i.prototype.writeFloatLE = function(r, t, n) {
    return cr(this, r, t, !0, n);
  }, i.prototype.writeFloatBE = function(r, t, n) {
    return cr(this, r, t, !1, n);
  };
  function sr(e, r, t, n, o) {
    return r = +r, t = t >>> 0, o || fr(e, r, t, 8), s.write(e, r, t, n, 52, 8), t + 8;
  }
  i.prototype.writeDoubleLE = function(r, t, n) {
    return sr(this, r, t, !0, n);
  }, i.prototype.writeDoubleBE = function(r, t, n) {
    return sr(this, r, t, !1, n);
  }, i.prototype.copy = function(r, t, n, o) {
    if (!i.isBuffer(r))
      throw new TypeError("argument should be a Buffer");
    if (n || (n = 0), !o && o !== 0 && (o = this.length), t >= r.length && (t = r.length), t || (t = 0), o > 0 && o < n && (o = n), o === n || r.length === 0 || this.length === 0)
      return 0;
    if (t < 0)
      throw new RangeError("targetStart out of bounds");
    if (n < 0 || n >= this.length)
      throw new RangeError("Index out of range");
    if (o < 0)
      throw new RangeError("sourceEnd out of bounds");
    o > this.length && (o = this.length), r.length - t < o - n && (o = r.length - t + n);
    var f = o - n;
    return this === r && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(t, n, o) : Uint8Array.prototype.set.call(
      r,
      this.subarray(n, o),
      t
    ), f;
  }, i.prototype.fill = function(r, t, n, o) {
    if (typeof r == "string") {
      if (typeof t == "string" ? (o = t, t = 0, n = this.length) : typeof n == "string" && (o = n, n = this.length), o !== void 0 && typeof o != "string")
        throw new TypeError("encoding must be a string");
      if (typeof o == "string" && !i.isEncoding(o))
        throw new TypeError("Unknown encoding: " + o);
      if (r.length === 1) {
        var f = r.charCodeAt(0);
        (o === "utf8" && f < 128 || o === "latin1") && (r = f);
      }
    } else
      typeof r == "number" ? r = r & 255 : typeof r == "boolean" && (r = Number(r));
    if (t < 0 || this.length < t || this.length < n)
      throw new RangeError("Out of range index");
    if (n <= t)
      return this;
    t = t >>> 0, n = n === void 0 ? this.length : n >>> 0, r || (r = 0);
    var c;
    if (typeof r == "number")
      for (c = t; c < n; ++c)
        this[c] = r;
    else {
      var m = i.isBuffer(r) ? r : i.from(r, o), v = m.length;
      if (v === 0)
        throw new TypeError('The value "' + r + '" is invalid for argument "value"');
      for (c = 0; c < n - t; ++c)
        this[c + t] = m[c % v];
    }
    return this;
  };
  var kr = /[^+/0-9A-Za-z-_]/g;
  function Rr(e) {
    if (e = e.split("=")[0], e = e.trim().replace(kr, ""), e.length < 2)
      return "";
    for (; e.length % 4 !== 0; )
      e = e + "=";
    return e;
  }
  function j(e, r) {
    r = r || 1 / 0;
    for (var t, n = e.length, o = null, f = [], c = 0; c < n; ++c) {
      if (t = e.charCodeAt(c), t > 55295 && t < 57344) {
        if (!o) {
          if (t > 56319) {
            (r -= 3) > -1 && f.push(239, 191, 189);
            continue;
          } else if (c + 1 === n) {
            (r -= 3) > -1 && f.push(239, 191, 189);
            continue;
          }
          o = t;
          continue;
        }
        if (t < 56320) {
          (r -= 3) > -1 && f.push(239, 191, 189), o = t;
          continue;
        }
        t = (o - 55296 << 10 | t - 56320) + 65536;
      } else
        o && (r -= 3) > -1 && f.push(239, 191, 189);
      if (o = null, t < 128) {
        if ((r -= 1) < 0)
          break;
        f.push(t);
      } else if (t < 2048) {
        if ((r -= 2) < 0)
          break;
        f.push(
          t >> 6 | 192,
          t & 63 | 128
        );
      } else if (t < 65536) {
        if ((r -= 3) < 0)
          break;
        f.push(
          t >> 12 | 224,
          t >> 6 & 63 | 128,
          t & 63 | 128
        );
      } else if (t < 1114112) {
        if ((r -= 4) < 0)
          break;
        f.push(
          t >> 18 | 240,
          t >> 12 & 63 | 128,
          t >> 6 & 63 | 128,
          t & 63 | 128
        );
      } else
        throw new Error("Invalid code point");
    }
    return f;
  }
  function Gr(e) {
    for (var r = [], t = 0; t < e.length; ++t)
      r.push(e.charCodeAt(t) & 255);
    return r;
  }
  function Nr(e, r) {
    for (var t, n, o, f = [], c = 0; c < e.length && !((r -= 2) < 0); ++c)
      t = e.charCodeAt(c), n = t >> 8, o = t % 256, f.push(o), f.push(n);
    return f;
  }
  function hr(e) {
    return u.toByteArray(Rr(e));
  }
  function W(e, r, t, n) {
    for (var o = 0; o < n && !(o + t >= r.length || o >= e.length); ++o)
      r[o + t] = e[o];
    return o;
  }
  function L(e, r) {
    return e instanceof r || e != null && e.constructor != null && e.constructor.name != null && e.constructor.name === r.name;
  }
  function Q(e) {
    return e !== e;
  }
  var Or = function() {
    for (var e = "0123456789abcdef", r = new Array(256), t = 0; t < 16; ++t)
      for (var n = t * 16, o = 0; o < 16; ++o)
        r[n + o] = e[t] + e[o];
    return r;
  }();
})(gr);
const b = async (a, u, s) => {
  const w = await s(a, u);
  return new DataView(w, 0, w.byteLength);
}, dr = async (a) => {
  const u = mr(a);
  return gr.Buffer.from(u).toString("base64");
};
function mr(a) {
  return "\0".repeat(a);
}
function Y(a, u, s) {
  let w = "";
  for (let l = u; l < u + s; l++) {
    const h = a.getUint8(l);
    if (h === 0)
      break;
    w += String.fromCharCode(h);
  }
  return w;
}
var K = /* @__PURE__ */ ((a) => (a.Debug = "debug", a.Info = "info", a.Warn = "warn", a.Error = "error", a.None = "none", a))(K || {});
const or = class or {
  static debug(u, ...s) {
    this.shouldLog(
      "debug"
      /* Debug */
    ) && console.debug(u, ...s);
  }
  static info(u, ...s) {
    this.shouldLog(
      "info"
      /* Info */
    ) && console.info(u, ...s);
  }
  static warn(u, ...s) {
    this.shouldLog(
      "warn"
      /* Warn */
    ) && console.warn(u, ...s);
  }
  static error(u, ...s) {
    this.shouldLog(
      "error"
      /* Error */
    ) && console.error(u, ...s);
  }
  static shouldLog(u) {
    const s = Object.values(K), w = s.indexOf(this.currentLevel);
    return s.indexOf(u) >= w;
  }
};
or.currentLevel = "info";
let d = or;
const Kr = 1165519206, qr = 1700284774, Zr = 34853, $r = 4292411361, jr = 65505, wr = 4292411360, Ar = 1229531648, Qr = 1296891946, rt = 2303741511, yr = 1229278788, tt = 1767135348, J = "XML:com.adobe.xmp", et = 64, Fr = async (a, u, s, w, l) => {
  if (l !== void 0 && a + 2 > l)
    return d.warn("gps ifd offset is outside exif bounds; skipping", a, l), !1;
  const p = (await b(2, a, s)).getUint16(0, u), i = a + 2, y = p * 12;
  if (p > et || l !== void 0 && i + y > l)
    return d.warn("implausible gps ifd; skipping wipe", p, i, y, l), !1;
  d.debug("writing 0s on gps data...", p, i);
  const g = await dr(y);
  return await w(g, i, "base64"), !0;
}, nt = async (a, u, s) => {
  d.debug("preparing to read tag");
  const w = await b(12, a, s), l = w.getUint16(0, u), h = w.getUint16(2, u), p = w.getUint32(4, u), i = w.getUint32(8, u);
  return d.debug("read tag", l, h, p, i), {
    tag: l,
    type: h,
    numValues: p,
    valueOffset: i
  };
}, vr = (a) => a.getUint32(0) === Ar, Tr = async (a, u, s) => {
  const l = (await b(2, a, s)).getUint16(0, u), h = a + 2;
  d.debug("# of exif entries", l);
  for (let p = 0; p < l; p++) {
    const i = await nt(h + p * 12, u, s);
    if (i.tag === Zr && i.type === 4 && i.numValues === 1)
      return d.debug("gps tag found", a, i.valueOffset), i.valueOffset;
  }
  return -1;
}, it = async (a, u, s, w) => {
  const l = await Tr(a, w, u);
  return l >= 0 ? Fr(l, w, u, s) : !1;
}, xr = async (a, u, s, w, l, h) => {
  d.debug("exifDataView", a, u);
  const p = vr(a);
  d.debug("isLittleEndian?", p, a.getUint32(0));
  const i = await Tr(s + 8, p, w);
  return i >= 0 ? Fr(i + s, p, w, l, h) : !1;
}, ot = async (a, u, s) => {
  const w = await b(4, 0, a), l = w.getUint32(0);
  let h = 0, p = !1;
  if (l === rt) {
    d.debug("png identified"), h += 8;
    let i = 0, y = 0;
    for (; y !== yr; ) {
      const g = await b(8, h, a);
      if (d.debug("png tag data view", g, h), i = g.getUint32(0), y = g.getUint32(4), d.debug("current png tag", i, y), y === qr) {
        d.debug("found exif in png");
        const x = h + 8, E = await b(i, x, a);
        d.info("png exif view", JSON.stringify(E)), p = await xr(E, i, x, a, u, x + i);
      } else if (y === tt && !s) {
        d.info("found itxt in png");
        const x = h + 8;
        if (i >= J.length) {
          const E = await b(J.length, x, a);
          if (Y(E, 0, J.length) === J) {
            d.info("wiping png XMP metadata");
            const F = mr(i);
            await u(F, x, "ascii"), p = !0;
          }
        }
      }
      y !== yr && (h = h + 12 + i);
    }
  } else if (l === $r || l === wr) {
    if (d.debug("jpg identified - exif or jfif"), h += 4, l === wr) {
      const E = (await b(2, h, a)).getUint16(0);
      if (h += E, (await b(2, h, a)).getUint16(0) === jr)
        h += 2;
      else
        return p;
    }
    const i = await b(6, h, a), y = i.getUint16(0);
    if (i.getUint32(2) === Kr) {
      d.debug("sanity checked and confirmed presence of exif", h), h += 8;
      const x = await b(y, h, a);
      p = await xr(x, y, h, a, u, h + y - 8);
    }
  } else if (l === Ar || l === Qr) {
    const i = vr(w);
    h += 4;
    const y = await b(4, h, a);
    d.debug("tiff data view", y);
    const g = y.getUint32(0, i);
    d.debug("tiff exif offset", g), h = g, p = await it(h, a, u, i);
  }
  return p;
}, at = "com.apple.quicktime.location.ISO6709", ut = "moov", ft = "udta", ct = "meta", st = "uuid", ht = "XMP_", pt = "©xyz", lt = [ut, ft], tr = async (a, u, s, w, l = "") => {
  if (await b(
    a,
    u,
    w
  ), l === "") {
    const h = await dr(a);
    await s(h, u, "base64");
  } else
    await s(l, u, "ascii");
}, wt = async (a, u, s) => {
  d.debug("preparing to read video skip...");
  let w = !1, l = !1, h = 0;
  for (; !l && !w; ) {
    d.debug("reading next tag in video...");
    const p = await b(8, h, a);
    if (d.debug("tag bite + length", p.buffer, p.byteLength), p.byteLength === 0) {
      l = !0;
      break;
    }
    if (p.byteLength >= 8) {
      const i = p.getUint32(0), y = Y(p, 4, 4);
      if (d.debug("found tag", y, i), i === 0) {
        l = !0;
        break;
      }
      if (y === ct) {
        d.debug("found meta tag in video", i);
        const g = await b(
          i,
          h,
          a
        );
        d.debug("meta buffer", g);
        const x = 0, E = g.getUint32(x + 8), A = x + E + 8, F = g.getUint32(A), C = g.getUint32(A + 12);
        let k = A + 16, V = 0, G = -1;
        for (; V < C; ) {
          const N = g.getUint32(k), R = Y(
            g,
            k + 8,
            N - 8
          );
          if (d.debug("finding keys", R, N), R === at) {
            w = !0, G = V;
            break;
          }
          k += N, V++;
        }
        if (G >= 0) {
          const N = A + F;
          let R = 0, P = N + 8;
          for (; R !== G; ) {
            const Z = g.getUint32(
              P
            );
            P += Z, R++;
          }
          const D = P + 8, X = g.getUint32(D), z = D + 4;
          await tr(
            X,
            z + h,
            u,
            a
          );
        } else
          d.debug("no gps in this metadata..."), h += i;
      } else if (lt.includes(y))
        d.debug("moov or udta tag found"), h += 8;
      else if ((y === st || y === ht) && !s)
        d.debug("found uuid tag"), w = !0, await tr(i - 8, h + 8, u, a), h += i;
      else if (y === pt) {
        d.debug("found xyz tag");
        const g = await b(
          i,
          h,
          a
        ), x = Y(g, 0, i);
        d.debug("xyz data", x);
        const E = x.indexOf("+"), A = x.indexOf("/");
        if (E >= 0 && A >= 0 && E < A) {
          const F = x.substring(E, A), C = F.replace(/[0-9]/g, "0");
          d.debug("xyz wipeout string", F, C), await tr(
            C.length,
            h + E,
            u,
            a,
            C
          ), w = !0;
        } else
          d.debug("xyz data was malformed, skipping"), h += i;
      } else
        h += i;
    }
  }
  return d.debug("exiting video skip remover"), w;
};
var nr = { exports: {} };
(function(a, u) {
  (function(s) {
    if (u != null && typeof u.nodeType != "number")
      a.exports = s();
    else {
      var w = s(), l = typeof self < "u" ? self : $.global;
      typeof l.btoa != "function" && (l.btoa = w.btoa), typeof l.atob != "function" && (l.atob = w.atob);
    }
  })(function() {
    var s = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    function w(p) {
      this.message = p;
    }
    w.prototype = new Error(), w.prototype.name = "InvalidCharacterError";
    function l(p) {
      for (var i = String(p), y, g, x, E, A = 0, F = ""; A < i.length; ) {
        if (y = i.charCodeAt(A++), g = i.charCodeAt(A++), x = i.charCodeAt(A++), y > 255 || g > 255 || x > 255)
          throw new w("'btoa' failed: The string to be encoded contains characters outside of the Latin1 range.");
        E = y << 16 | g << 8 | x, F += s.charAt(E >> 18 & 63) + s.charAt(E >> 12 & 63) + s.charAt(E >> 6 & 63) + s.charAt(E & 63);
      }
      switch (i.length % 3) {
        case 0:
          return F;
        case 1:
          return F.slice(0, -2) + "==";
        case 2:
          return F.slice(0, -1) + "=";
      }
    }
    function h(p) {
      var i = String(p).replace(/[=]+$/, "");
      if (i.length % 4 === 1)
        throw new w("'atob' failed: The string to be decoded is not correctly encoded.");
      for (
        var y = 0, g, x, E = 0, A = "";
        // get next character
        x = i.charAt(E++);
        // eslint-disable-line no-cond-assign
        // character found in table? initialize bit storage and add its ascii value;
        ~x && (g = y % 4 ? g * 64 + x : x, // and if not first of each 4 characters,
        // convert the first 8 bits to one ascii character
        y++ % 4) ? A += String.fromCharCode(255 & g >> (-2 * y & 6)) : 0
      )
        x = s.indexOf(x);
      return A;
    }
    return { btoa: l, atob: h };
  });
})(nr, nr.exports);
var yt = nr.exports, xt = { BASE_URL: "/", MODE: "production", DEV: !1, PROD: !0, SSR: !1 };
const er = xt.LOG_LEVEL;
er && K[er] ? d.currentLevel = er : d.currentLevel = K.Warn;
const gt = (a) => /(mp4|m4v|webm|mov)/i.test(a);
function Et(a) {
  return a.replace(/^(file:\/\/)/, "");
}
const dt = async (a, u, s, w = {}) => {
  const l = { skipXMPRemoval: !1, ...w }, { skipXMPRemoval: h } = l, p = Et(a);
  return gt(p) ? await wt(u, s, h) : await ot(u, s, h);
}, mt = (a) => {
  let u = "";
  const s = new Uint8Array(a), w = s.byteLength;
  for (let l = 0; l < w; l++)
    u += String.fromCharCode(s[l]);
  return yt.base64.btoa(u);
}, At = async (a) => {
  const u = atob(a), s = u.length, w = new Uint8Array(s);
  for (let l = 0; l < s; l++)
    w[l] = u.charCodeAt(l);
  return w;
};
export {
  mt as arrayBufferToBase64,
  At as base64StringToArrayBuffer,
  dt as removeLocation
};
//# sourceMappingURL=index.js.map
