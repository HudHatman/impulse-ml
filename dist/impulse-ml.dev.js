/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/typescript/Dataset/Builder/DatasetBuilder.ts"
/*!**********************************************************!*\
  !*** ./src/typescript/Dataset/Builder/DatasetBuilder.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DatasetBuilder: () => (/* binding */ DatasetBuilder)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var DatasetBuilder = /*#__PURE__*/function () {
  function DatasetBuilder() {
    _classCallCheck(this, DatasetBuilder);
  }
  return _createClass(DatasetBuilder, null, [{
    key: "fromSource",
    value: function fromSource(sourcePromise) {
      var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      return new Promise(function (resolve) {
        sourcePromise.then(function (source) {
          var dataset = source.parse();
          resolve(dataset);
        });
      });
    }
  }]);
}();

/***/ },

/***/ "./src/typescript/Dataset/Builder/DatasetVocabularyBuilder.ts"
/*!********************************************************************!*\
  !*** ./src/typescript/Dataset/Builder/DatasetVocabularyBuilder.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DatasetVocabularyBuilder: () => (/* binding */ DatasetVocabularyBuilder)
/* harmony export */ });
/* harmony import */ var _DatasetVocabulary__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../DatasetVocabulary */ "./src/typescript/Dataset/DatasetVocabulary.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;
var DatasetVocabularyBuilder = /*#__PURE__*/function () {
  function DatasetVocabularyBuilder() {
    _classCallCheck(this, DatasetVocabularyBuilder);
  }
  return _createClass(DatasetVocabularyBuilder, null, [{
    key: "fromSource",
    value: function fromSource(sourcePromise) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      return new Promise(function (resolve) {
        sourcePromise.then(function (source) {
          var str = source.parse();
          resolve(new _DatasetVocabulary__WEBPACK_IMPORTED_MODULE_0__.DatasetVocabulary(str, options));
        });
      });
    }
  }]);
}();

/***/ },

/***/ "./src/typescript/Dataset/Builder/Source/AbstractSource.ts"
/*!*****************************************************************!*\
  !*** ./src/typescript/Dataset/Builder/Source/AbstractSource.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractSource: () => (/* binding */ AbstractSource)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
var AbstractSource = /*#__PURE__*/_createClass(function AbstractSource() {
  _classCallCheck(this, AbstractSource);
});

/***/ },

/***/ "./src/typescript/Dataset/Builder/Source/SourceCSV.ts"
/*!************************************************************!*\
  !*** ./src/typescript/Dataset/Builder/Source/SourceCSV.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SourceCSV: () => (/* binding */ SourceCSV)
/* harmony export */ });
/* harmony import */ var _AbstractSource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractSource */ "./src/typescript/Dataset/Builder/Source/AbstractSource.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var csvtojson__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! csvtojson */ "csvtojson");
/* harmony import */ var _Dataset__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Dataset */ "./src/typescript/Dataset/Dataset.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;



var SourceCSV = /*#__PURE__*/function (_AbstractSource) {
  function SourceCSV(data) {
    var _this;
    _classCallCheck(this, SourceCSV);
    _this = _callSuper(this, SourceCSV);
    _defineProperty(_this, "data", null);
    _this.data = data;
    return _this;
  }
  _inherits(SourceCSV, _AbstractSource);
  return _createClass(SourceCSV, [{
    key: "parse",
    value: function parse() {
      var _this$data$;
      var numberOfExamples = this.data.length;
      var exampleSize = (_this$data$ = this.data[0]) === null || _this$data$ === void 0 ? void 0 : _this$data$.length;
      var data = [];
      for (var i = 0; i < numberOfExamples; i += 1) {
        this.data[i].forEach(function (value) {
          data.push(Number(value));
        });
      }
      return _Dataset__WEBPACK_IMPORTED_MODULE_3__.Dataset.fromMatrix(new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(exampleSize, numberOfExamples).allocate().set(data));
    }
  }], [{
    key: "fromLocalFile",
    value: function fromLocalFile(path) {
      return new Promise(function (resolve) {
        csvtojson__WEBPACK_IMPORTED_MODULE_2__({
          noheader: true,
          trim: true,
          output: "csv"
        }).fromFile(path).then(function (arr) {
          resolve(new SourceCSV(arr));
        });
      });
    }
  }]);
}(_AbstractSource__WEBPACK_IMPORTED_MODULE_0__.AbstractSource);

/***/ },

/***/ "./src/typescript/Dataset/Builder/Source/index.ts"
/*!********************************************************!*\
  !*** ./src/typescript/Dataset/Builder/Source/index.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SourceCSV: () => (/* reexport safe */ _SourceCSV__WEBPACK_IMPORTED_MODULE_0__.SourceCSV)
/* harmony export */ });
/* harmony import */ var _SourceCSV__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./SourceCSV */ "./src/typescript/Dataset/Builder/Source/SourceCSV.ts");



/***/ },

/***/ "./src/typescript/Dataset/Builder/VocabularySource/AbstractVocabularySource.ts"
/*!*************************************************************************************!*\
  !*** ./src/typescript/Dataset/Builder/VocabularySource/AbstractVocabularySource.ts ***!
  \*************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractVocabularySource: () => (/* binding */ AbstractVocabularySource)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
var AbstractVocabularySource = /*#__PURE__*/_createClass(function AbstractVocabularySource() {
  _classCallCheck(this, AbstractVocabularySource);
});

/***/ },

/***/ "./src/typescript/Dataset/Builder/VocabularySource/TextFile.ts"
/*!*********************************************************************!*\
  !*** ./src/typescript/Dataset/Builder/VocabularySource/TextFile.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextFile: () => (/* binding */ TextFile)
/* harmony export */ });
/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! fs */ "fs");
/* harmony import */ var _AbstractVocabularySource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./AbstractVocabularySource */ "./src/typescript/Dataset/Builder/VocabularySource/AbstractVocabularySource.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;

var TextFile = /*#__PURE__*/function (_AbstractVocabularySo) {
  function TextFile(data) {
    var _this;
    _classCallCheck(this, TextFile);
    _this = _callSuper(this, TextFile);
    _defineProperty(_this, "data", "");
    _this.data = data;
    return _this;
  }
  _inherits(TextFile, _AbstractVocabularySo);
  return _createClass(TextFile, [{
    key: "parse",
    value: function parse() {
      return this.data;
    }
  }], [{
    key: "fromLocalFile",
    value: function fromLocalFile(path) {
      return new Promise(function (resolve, reject) {
        fs__WEBPACK_IMPORTED_MODULE_0__.readFile(path, function (err, buffer) {
          if (err) {
            reject(err);
            return;
          }
          resolve(new TextFile(buffer.toString("utf-8")));
        });
      });
    }
  }]);
}(_AbstractVocabularySource__WEBPACK_IMPORTED_MODULE_1__.AbstractVocabularySource);

/***/ },

/***/ "./src/typescript/Dataset/Builder/VocabularySource/index.ts"
/*!******************************************************************!*\
  !*** ./src/typescript/Dataset/Builder/VocabularySource/index.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextFile: () => (/* reexport safe */ _TextFile__WEBPACK_IMPORTED_MODULE_0__.TextFile)
/* harmony export */ });
/* harmony import */ var _TextFile__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TextFile */ "./src/typescript/Dataset/Builder/VocabularySource/TextFile.ts");



/***/ },

/***/ "./src/typescript/Dataset/Builder/index.ts"
/*!*************************************************!*\
  !*** ./src/typescript/Dataset/Builder/index.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DatasetBuilder: () => (/* reexport safe */ _DatasetBuilder__WEBPACK_IMPORTED_MODULE_0__.DatasetBuilder),
/* harmony export */   DatasetVocabularyBuilder: () => (/* reexport safe */ _DatasetVocabularyBuilder__WEBPACK_IMPORTED_MODULE_1__.DatasetVocabularyBuilder)
/* harmony export */ });
/* harmony import */ var _DatasetBuilder__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DatasetBuilder */ "./src/typescript/Dataset/Builder/DatasetBuilder.ts");
/* harmony import */ var _DatasetVocabularyBuilder__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./DatasetVocabularyBuilder */ "./src/typescript/Dataset/Builder/DatasetVocabularyBuilder.ts");




/***/ },

/***/ "./src/typescript/Dataset/Dataset.ts"
/*!*******************************************!*\
  !*** ./src/typescript/Dataset/Dataset.ts ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Dataset: () => (/* binding */ Dataset)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;
var Dataset = /*#__PURE__*/function () {
  function Dataset() {
    var data = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
    _classCallCheck(this, Dataset);
    _defineProperty(this, "data", null);
    this.data = data;
  }
  return _createClass(Dataset, [{
    key: "exampleAt",
    value: function exampleAt(index) {
      var _this = this;
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var col = _ref.col;
        return col(_this.data, index);
      });
    }
  }, {
    key: "getNumberOfExamples",
    value: function getNumberOfExamples() {
      return this.data.cols();
    }
  }, {
    key: "getExampleSize",
    value: function getExampleSize() {
      return this.data.rows();
    }
  }, {
    key: "getBatch",
    value: function getBatch(offset, batchSize) {
      var _this2 = this;
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref2) {
        var block = _ref2.block;
        return block(_this2.data, 0, offset, _this2.getExampleSize(), batchSize);
      });
    }
  }], [{
    key: "fromMatrix",
    value: function fromMatrix(m) {
      return new Dataset(m);
    }
  }]);
}();

/***/ },

/***/ "./src/typescript/Dataset/DatasetVocabulary.ts"
/*!*****************************************************!*\
  !*** ./src/typescript/Dataset/DatasetVocabulary.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DatasetVocabulary: () => (/* binding */ DatasetVocabulary)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;
var DatasetVocabulary = /*#__PURE__*/function () {
  function DatasetVocabulary(str) {
    var _options$metaToken;
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    _classCallCheck(this, DatasetVocabulary);
    _defineProperty(this, "vocabularySize", 0);
    _defineProperty(this, "dataSize", 0);
    _defineProperty(this, "data", "");
    _defineProperty(this, "metaToken", "");
    _defineProperty(this, "_examples", []);
    var lowercase = options.lowercase !== false;
    this.data = lowercase ? str.toLowerCase() : str;
    this.metaToken = (_options$metaToken = options.metaToken) !== null && _options$metaToken !== void 0 ? _options$metaToken : "";
    // A meta token replaces the line break, the same way textgenrnn does.
    // The raw text still contains newlines so lines can be split later.
    var vocabularySource = this.metaToken ? this.data.replace(/\n/g, "") : this.data;
    var chars = _toConsumableArray(new Set(vocabularySource.split("").sort()));
    if (this.metaToken && chars.indexOf(this.metaToken) < 0) {
      chars.push(this.metaToken);
    }
    this.chars = chars;
    this.dataSize = this.data.length;
    this.vocabularySize = chars.length;
  }
  return _createClass(DatasetVocabulary, [{
    key: "getVocabularySize",
    value: function getVocabularySize() {
      return this.vocabularySize;
    }
  }, {
    key: "getCharsLength",
    value: function getCharsLength() {
      return this.chars.length;
    }
  }, {
    key: "getCharIndices",
    value: function getCharIndices() {
      var result = {};
      this.chars.forEach(function (_char, i) {
        result[_char] = i;
      });
      return result;
    }
  }, {
    key: "buildData",
    value: function buildData() {
      var tx = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 40;
      var stride = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 3;
      var X = [];
      this.loop(function (example) {
        X.push(example);
      }, tx, stride);
      return X;
    }

    // Same windows as buildData. The callback owns each example and destroys it after the step.
    // withNext also yields the one-hot of the character immediately after the window.
  }, {
    key: "loop",
    value: function loop(step) {
      var _this = this;
      var tx = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 40;
      var stride = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 3;
      var withNext = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
      var starts = [];
      for (var i = 0; i < this.data.length - tx; i += stride) {
        starts.push(i);
      }
      var charIndices = withNext ? this.getCharIndices() : null;
      starts.forEach(function (start) {
        var example = _this._createExampleMatrix(_this.data.substr(start, tx));
        if (!withNext) {
          step(example);
          return;
        }
        step(example, _this._oneHot(_this.data[start + tx], charIndices, _this.chars.length));
      });
    }

    // Same next-token pairs as textgenrnn.generate_sequences_from_texts.
    // Each line is wrapped as [<s>, ...chars, <s>]. end runs through 0..line.length.
    // The context is the tokens before the target, capped at maxLength. Keras drops
    // the leftmost token when that prefix is longer; there is no padding class here,
    // so a short prefix is a short sequence. The callback owns both matrices.
  }, {
    key: "loopLines",
    value: function loopLines(step) {
      var _this2 = this;
      var maxLength = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 40;
      var stride = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
      var indices = this.getCharIndices();
      var width = this.chars.length;
      var contextLength = maxLength > 0 ? maxLength : 1;
      var stepSize = stride > 0 ? stride : 1;
      var lines = this.data.split("\n").map(function (line) {
        return _this2.wrapLine(line);
      });
      var jobs = [];
      lines.forEach(function (tokens, line) {
        if (_this2.metaToken && tokens.length <= 2 && tokens.every(function (token) {
          return token === _this2.metaToken;
        })) {
          return;
        }
        var lastEnd = _this2.metaToken ? tokens.length - 2 : Math.max(0, tokens.length - 1);
        for (var end = 0; end <= lastEnd; end += stepSize) {
          var target = tokens[end + 1];
          if (target === undefined || indices[target] === undefined) {
            continue;
          }
          jobs.push({
            line: line,
            end: end
          });
        }
      });
      for (var i = jobs.length - 1; i > 0; i -= 1) {
        var j = Math.floor(Math.random() * (i + 1));
        var swap = jobs[i];
        jobs[i] = jobs[j];
        jobs[j] = swap;
      }
      jobs.forEach(function (_ref) {
        var line = _ref.line,
          end = _ref.end;
        var tokens = lines[line];
        var start = Math.max(0, end - contextLength + 1);
        var context = tokens.slice(start, end + 1);
        step(context.map(function (token) {
          return _this2._oneHot(token, indices, width);
        }), _this2._oneHot(tokens[end + 1], indices, width));
      });
    }
  }, {
    key: "wrapLine",
    value: function wrapLine(line) {
      var chars = line.split("");
      if (!this.metaToken) {
        return chars;
      }
      return [this.metaToken].concat(_toConsumableArray(chars), [this.metaToken]);
    }
  }, {
    key: "vectorization",
    value: function vectorization(X, Y) {
      var _this3 = this;
      var nx = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 40;
      var m = X.length;
      var x = new Array(m);
      var chars = this.getCharIndices();
      var y = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(m, this.chars.length).setZeros();
      var xIndex = 0;
      var rowIndex = 0;
      X.forEach(function (sentence, _m) {
        x[_m] = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(sentence.length, _this3.chars.length).setZeros();
        sentence.split("").forEach(function (_char2, t) {
          x[_m].data[t][chars[_char2]] = 1;
          rowIndex++;
        });
        xIndex++;
        rowIndex = 0;
        y.data[_m][chars[Y[_m]]] = 1;
      });
      return [x, y];
    }
  }, {
    key: "getChars",
    value: function getChars() {
      return this.chars;
    }
  }, {
    key: "_createExampleMatrix",
    value: function _createExampleMatrix(example) {
      var _this4 = this;
      var charIndices = this.getCharIndices();
      var width = this.chars.length;
      return example.split("").map(function (ch) {
        return _this4._oneHot(ch, charIndices, width);
      });
    }
  }, {
    key: "_oneHot",
    value: function _oneHot(_char3) {
      var charIndices = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : this.getCharIndices();
      var width = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : this.chars.length;
      var values = new Array(width).fill(0);
      var index = charIndices[_char3];
      if (index !== undefined) {
        values[index] = 1;
      }
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(width, 1).allocate().set(values);
    }
  }, {
    key: "getExamples",
    value: function getExamples() {
      var _this5 = this;
      if (this._examples.length > 0) {
        return this._examples;
      }
      var examples = this.data.replace(/\n+/, "\n").split("\n").map(function (example) {
        return example + "\n";
      });
      var result = [];
      examples.forEach(function (example, index) {
        result[index] = _this5._createExampleMatrix(example);
      });
      return this._examples = result;
    }
  }]);
}();

/***/ },

/***/ "./src/typescript/Dataset/Modifier/AbstractModifier.ts"
/*!*************************************************************!*\
  !*** ./src/typescript/Dataset/Modifier/AbstractModifier.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractModifier: () => (/* binding */ AbstractModifier)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var AbstractModifier = /*#__PURE__*/_createClass(function AbstractModifier(dataset) {
  _classCallCheck(this, AbstractModifier);
  _defineProperty(this, "dataset", null);
  this.dataset = dataset;
});

/***/ },

/***/ "./src/typescript/Dataset/Modifier/MinMaxScaling.ts"
/*!**********************************************************!*\
  !*** ./src/typescript/Dataset/Modifier/MinMaxScaling.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MinMaxScalingDatasetModifier: () => (/* binding */ MinMaxScalingDatasetModifier)
/* harmony export */ });
/* harmony import */ var _AbstractModifier__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractModifier */ "./src/typescript/Dataset/Modifier/AbstractModifier.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var MinMaxScalingDatasetModifier = /*#__PURE__*/function (_AbstractModifier) {
  function MinMaxScalingDatasetModifier() {
    _classCallCheck(this, MinMaxScalingDatasetModifier);
    return _callSuper(this, MinMaxScalingDatasetModifier, arguments);
  }
  _inherits(MinMaxScalingDatasetModifier, _AbstractModifier);
  return _createClass(MinMaxScalingDatasetModifier, [{
    key: "apply",
    value: function apply(dataset) {
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.instance(function (_ref) {
        var minMax = _ref.minMax;
        dataset.data.replace(minMax(dataset.data));
      });
      return dataset;
    }
  }]);
}(_AbstractModifier__WEBPACK_IMPORTED_MODULE_0__.AbstractModifier);

/***/ },

/***/ "./src/typescript/Dataset/Modifier/MissingData.ts"
/*!********************************************************!*\
  !*** ./src/typescript/Dataset/Modifier/MissingData.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MissingDataDatasetModifier: () => (/* binding */ MissingDataDatasetModifier)
/* harmony export */ });
/* harmony import */ var _AbstractModifier__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractModifier */ "./src/typescript/Dataset/Modifier/AbstractModifier.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;
var MissingDataDatasetModifier = /*#__PURE__*/function (_AbstractModifier) {
  function MissingDataDatasetModifier() {
    var _this;
    _classCallCheck(this, MissingDataDatasetModifier);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, MissingDataDatasetModifier, _toConsumableArray(args));
    _defineProperty(_this, "modificationType", "mean");
    return _this;
  }
  _inherits(MissingDataDatasetModifier, _AbstractModifier);
  return _createClass(MissingDataDatasetModifier, [{
    key: "apply",
    value: function apply(dataset) {
      var rowsToFill = [];
      var correctExamplesCount = 0;
      var sum = 0;
      var valueToFill = 0;
      for (var exampleIndex = 0; exampleIndex < dataset.getNumberOfExamples(); exampleIndex += 1) {
        var example = dataset.exampleAt(exampleIndex);
        for (var row = 0; row < dataset.getExampleSize(); row += 1) {
          if (isNaN(example.data[row][0]) || typeof example.data[row][0] !== "number") {
            rowsToFill.push({
              row: row,
              col: example
            });
          } else {
            sum += example.data[row][0];
            correctExamplesCount++;
          }
        }
      }
      if (this.modificationType === "mean") {
        valueToFill = sum / correctExamplesCount;
      }
      rowsToFill.forEach(function (_ref) {
        var row = _ref.row,
          col = _ref.col;
        dataset.data.data[row][col] = valueToFill;
      });
      return dataset;
    }
  }, {
    key: "setModificationType",
    value: function setModificationType(type) {
      this.modificationType = type;
      return this;
    }
  }]);
}(_AbstractModifier__WEBPACK_IMPORTED_MODULE_0__.AbstractModifier);

/***/ },

/***/ "./src/typescript/Dataset/Modifier/Shuffle.ts"
/*!****************************************************!*\
  !*** ./src/typescript/Dataset/Modifier/Shuffle.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShuffleDatasetModifier: () => (/* binding */ ShuffleDatasetModifier)
/* harmony export */ });
/* harmony import */ var _AbstractModifier__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractModifier */ "./src/typescript/Dataset/Modifier/AbstractModifier.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;
var ShuffleDatasetModifier = /*#__PURE__*/function (_AbstractModifier) {
  function ShuffleDatasetModifier() {
    _classCallCheck(this, ShuffleDatasetModifier);
    return _callSuper(this, ShuffleDatasetModifier, arguments);
  }
  _inherits(ShuffleDatasetModifier, _AbstractModifier);
  return _createClass(ShuffleDatasetModifier);
}(_AbstractModifier__WEBPACK_IMPORTED_MODULE_0__.AbstractModifier);

/***/ },

/***/ "./src/typescript/Dataset/Modifier/Split.ts"
/*!**************************************************!*\
  !*** ./src/typescript/Dataset/Modifier/Split.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SplitDatasetModifier: () => (/* binding */ SplitDatasetModifier)
/* harmony export */ });
/* harmony import */ var _AbstractModifier__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractModifier */ "./src/typescript/Dataset/Modifier/AbstractModifier.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;
var SplitDatasetModifier = /*#__PURE__*/function (_AbstractModifier) {
  function SplitDatasetModifier() {
    _classCallCheck(this, SplitDatasetModifier);
    return _callSuper(this, SplitDatasetModifier, arguments);
  }
  _inherits(SplitDatasetModifier, _AbstractModifier);
  return _createClass(SplitDatasetModifier);
}(_AbstractModifier__WEBPACK_IMPORTED_MODULE_0__.AbstractModifier);

/***/ },

/***/ "./src/typescript/Dataset/Modifier/index.ts"
/*!**************************************************!*\
  !*** ./src/typescript/Dataset/Modifier/index.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MinMaxScalingDatasetModifier: () => (/* reexport safe */ _MinMaxScaling__WEBPACK_IMPORTED_MODULE_0__.MinMaxScalingDatasetModifier),
/* harmony export */   MissingDataDatasetModifier: () => (/* reexport safe */ _MissingData__WEBPACK_IMPORTED_MODULE_1__.MissingDataDatasetModifier),
/* harmony export */   ShuffleDatasetModifier: () => (/* reexport safe */ _Shuffle__WEBPACK_IMPORTED_MODULE_2__.ShuffleDatasetModifier),
/* harmony export */   SplitDatasetModifier: () => (/* reexport safe */ _Split__WEBPACK_IMPORTED_MODULE_3__.SplitDatasetModifier)
/* harmony export */ });
/* harmony import */ var _MinMaxScaling__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./MinMaxScaling */ "./src/typescript/Dataset/Modifier/MinMaxScaling.ts");
/* harmony import */ var _MissingData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./MissingData */ "./src/typescript/Dataset/Modifier/MissingData.ts");
/* harmony import */ var _Shuffle__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Shuffle */ "./src/typescript/Dataset/Modifier/Shuffle.ts");
/* harmony import */ var _Split__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Split */ "./src/typescript/Dataset/Modifier/Split.ts");






/***/ },

/***/ "./src/typescript/Dataset/index.ts"
/*!*****************************************!*\
  !*** ./src/typescript/Dataset/index.ts ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Dataset: () => (/* reexport safe */ _Dataset__WEBPACK_IMPORTED_MODULE_0__.Dataset)
/* harmony export */ });
/* harmony import */ var _Dataset__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Dataset */ "./src/typescript/Dataset/Dataset.ts");



/***/ },

/***/ "./src/typescript/Math/Calc.ts"
/*!*************************************!*\
  !*** ./src/typescript/Math/Calc.ts ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Calc: () => (/* binding */ Calc)
/* harmony export */ });
/* harmony import */ var _main__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../main */ "./src/typescript/main.ts");
/* harmony import */ var _CalcElement__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./CalcElement */ "./src/typescript/Math/CalcElement.ts");
/* harmony import */ var _Computation__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Computation */ "./src/typescript/Math/Computation/index.ts");
/* harmony import */ var _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./CalcMatrix2D */ "./src/typescript/Math/CalcMatrix2D.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;



var kernelRunners = new Map();

// loadModule dlopens the algebra library and builds V8 function templates.
// The native function pointer stays valid, so each kernel is bound once.
function kernelRunner(module, kernel) {
  var async = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  var key = "".concat((0,_Computation__WEBPACK_IMPORTED_MODULE_2__.getProcessor)(), ":").concat(module, ":").concat(kernel, ":").concat(async ? 1 : 0);
  var cached = kernelRunners.get(key);
  if (cached) {
    return cached;
  }
  var device = (0,_Computation__WEBPACK_IMPORTED_MODULE_2__.getDevice)();
  var loaded = device.loadModule(module);
  var fn = loaded.loadFunction(kernel);
  var runner = function runner(input, output) {
    return fn.execute((input || []).map(function (item) {
      return item.getMemory();
    }), (output || []).map(function (item) {
      return item.getMemory();
    }), async);
  };
  kernelRunners.set(key, runner);
  return runner;
}
var Calc = /*#__PURE__*/function () {
  function Calc() {
    _classCallCheck(this, Calc);
    _defineProperty(this, "_result", null);
    _defineProperty(this, "_params", null);
  }
  return _createClass(Calc, [{
    key: "setResult",
    value: function setResult(result) {
      this._result = result;
      return this;
    }
  }, {
    key: "setParams",
    value: function setParams(params) {
      this._params = params;
      return this;
    }
  }, {
    key: "execSync",
    value: function execSync(module, kernel) {
      this.exec(module, kernel)(this._params, this._result);
      return this;
    }

    /**
     * Note: This function is not truly asynchronous. The underlying native addon
     * does not support asynchronous execution.
     */
  }, {
    key: "execAsync",
    value: function execAsync(module, kernel) {
      var _this = this;
      return new Promise(function (resolve) {
        _this.exec(module, kernel, true)(_this._params, _this._result).then(function () {
          resolve(_this);
        });
      });
    }
  }, {
    key: "exec",
    value: function exec(module, kernel) {
      var async = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
      try {
        return kernelRunner(module, kernel, async);
      } catch (e) {
        console.error(e);
        return function () {};
      }
    }
  }], [{
    key: "get",
    value: function get() {
      return new Calc();
    }

    // The active processor. Matrices allocated after the switch are born there.
  }, {
    key: "processor",
    value: function processor() {
      return (0,_Computation__WEBPACK_IMPORTED_MODULE_2__.getProcessor)();
    }
  }, {
    key: "useCPU",
    value: function useCPU() {
      var _native = (0,_main__WEBPACK_IMPORTED_MODULE_0__.load)();
      (0,_Computation__WEBPACK_IMPORTED_MODULE_2__.setDevice)(new _native.Device.CPU());
      (0,_Computation__WEBPACK_IMPORTED_MODULE_2__.setProcessor)("cpu");
      kernelRunners.clear();
    }
  }, {
    key: "useGPU",
    value: function useGPU() {
      var deviceId = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var _native2 = (0,_main__WEBPACK_IMPORTED_MODULE_0__.load)();
      (0,_Computation__WEBPACK_IMPORTED_MODULE_2__.setDevice)(new _native2.Device.GPU(deviceId));
      (0,_Computation__WEBPACK_IMPORTED_MODULE_2__.setProcessor)("gpu");
      kernelRunners.clear();
    }

    // Move every matrix and scalar reachable from target onto the active processor.
    // Already-resident buffers stay where they are.
  }, {
    key: "reside",
    value: function reside(target, seen) {
      if (target === null || _typeof(target) !== "object") {
        return;
      }
      var seenSet = seen !== null && seen !== void 0 ? seen : new Set();
      if (seenSet.has(target)) {
        return;
      }
      seenSet.add(target);
      var record = target;
      if (typeof record.getMemory === "function" && typeof record.reside === "function") {
        record.reside();
      }
      if (Array.isArray(target)) {
        target.forEach(function (item) {
          return Calc.reside(item, seenSet);
        });
        return;
      }
      Object.keys(record).forEach(function (key) {
        Calc.reside(record[key], seenSet);
      });
    }
  }, {
    key: "run",
    value: function run(module, kernel, input) {
      var output = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
      return kernelRunner(module, kernel, false)(input, output);
    }
  }, {
    key: "usingNumbers",
    value: function usingNumbers(values, fn) {
      var scalars = values.map(function (value) {
        return new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([value]);
      });
      try {
        return fn(scalars);
      } finally {
        scalars.forEach(function (scalar) {
          return scalar.destroy();
        });
      }
    }
  }, {
    key: "instance",
    value: function instance(fn) {
      var props = {
        clone: function clone(m) {
          return m.clone();
        },
        newInstance: function newInstance() {
          var width = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
          var height = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(width, height).allocate();
          return result;
        },
        forwardPropagation: function forwardPropagation(input, W, b) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(W.rows(), input.cols()).allocate();
          new Calc().exec("algebra", "algebra_forward_propagation", false)([W, input, b, result]);
          return result;
        },
        sum: function sum(m) {
          var result = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([0]);
          new Calc().exec("algebra", "algebra_sum", false)([m, result]);
          return result;
        },
        pow: function pow(m, _pow) {
          var exponent = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([_pow]);
          new Calc().exec("algebra", "algebra_pow", false)([m, exponent]);
          exponent.destroy();
          return m;
        },
        setZeros: function setZeros(m) {
          new Calc().exec("matrix", "matrix_set_zeros", false)([m]);
          return m;
        },
        oneMinus: function oneMinus(m) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
          new Calc().exec("algebra", "algebra_one_minus", false)([m, result]);
          return result;
        },
        tanh: function tanh(m) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
          new Calc().exec("algebra", "algebra_tanh", false)([m, result]);
          return result;
        },
        logistic: function logistic(m) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
          new Calc().exec("algebra", "algebra_logistic_forward_propagation", false)([m, result]);
          return result;
        },
        tanhDerivative: function tanhDerivative(m) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
          new Calc().exec("algebra", "algebra_tanh_derivative", false)([m, result]);
          return result;
        },
        setRandom: function setRandom(m, number) {
          var nb = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([number]);
          new Calc().exec("matrix", "matrix_set_random", false)([m, nb]);
          nb.destroy();
          return m;
        },
        add: function add(m, n) {
          if (typeof n === "number") {
            var num = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([n]);
            var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
            new Calc().exec("algebra", "algebra_add_number", false)([m, num, result]);
            num.destroy();
            return result;
          } else {
            if (m.rows() !== n.rows() || m.cols() !== n.cols()) {
              throw new Error("Add - dimension error");
            }
            var _result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
            new Calc().exec("algebra", "algebra_add_matrix", false)([m, n, _result]);
            return _result;
          }
        },
        leakyRelu: function leakyRelu(m, alpha) {
          var scale = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([alpha]);
          new Calc().exec("algebra", "algebra_leaky_relu", false)([m, scale]);
          scale.destroy();
          return m;
        },
        leakyReluBackPropagation: function leakyReluBackPropagation(m, alpha) {
          var scale = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([alpha]);
          new Calc().exec("algebra", "algebra_leaky_reluBackpropagation", false)([m, scale]);
          scale.destroy();
          return m;
        },
        subtract: function subtract(m, num) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
          if (typeof num === "number") {
            var _num = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([num]);
            new Calc().exec("algebra", "algebra_subtract", false)([m, _num, result]);
            _num.destroy();
          } else {
            if (m.rows() !== num.rows() || m.cols() !== num.cols()) {
              throw new Error("Subtract - dimension error");
            }
            new Calc().exec("algebra", "algebra_subtract", false)([m, num, result]);
          }
          return result;
        },
        multiply: function multiply(m, n) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
          if (typeof n === "number") {
            var _n = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([n]);
            new Calc().exec("algebra", "algebra_multiply_number", false)([m, _n, result]);
            _n.destroy();
          } else {
            if (m.rows() !== n.rows() || m.cols() !== n.cols()) {
              throw new Error("Multiply - dimension error");
            }
            new Calc().exec("algebra", "algebra_multiply", false)([m, n, result]);
          }
          return result;
        },
        rowwiseSum: function rowwiseSum(m) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), 1).allocate();
          new Calc().exec("algebra", "algebra_rowwise_sum", false)([m, result]);
          return result;
        },
        transpose: function transpose(m) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.cols(), m.rows()).allocate();
          new Calc().exec("matrix", "matrix_transpose", false)([m, result]);
          return result;
        },
        divide: function divide(m, nOrNumber) {
          if (typeof nOrNumber === "number") {
            var num = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([nOrNumber]);
            new Calc().exec("algebra", "algebra_divide_number", false)([m, num]);
            num.destroy();
            return m;
          } else {
            if (m.rows() !== nOrNumber.rows() || m.cols() !== nOrNumber.cols()) {
              throw new Error("Divide - dimension error");
            }
            new Calc().exec("algebra", "algebra_divide_matrix", false)([m, nOrNumber]);
            return m;
          }
        },
        dot: function dot(m, n) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), n.cols()).allocate();
          if (n.rows() !== m.cols()) {
            console.trace();
            throw new Error("DOT - Dimension error");
          }
          new Calc().exec("algebra", "algebra_dot", false)([m, n, result]);
          return result;
        },
        softmax: function softmax(m) {
          new Calc().exec("algebra", "algebra_softmax", false)([m]);
          return m;
        },
        minMax: function minMax(m) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
          new Calc().exec("algebra", "algebra_min_max", false)([m, result]);
          return m;
        },
        row: function row(m, index) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(1, m.cols()).allocate();
          var at = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([index]);
          new Calc().exec("matrix", "matrix_row", false)([m, at, result]);
          at.destroy();
          return result;
        },
        col: function col(m, index) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), 1).allocate();
          var at = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([index]);
          new Calc().exec("matrix", "matrix_col", false)([m, at, result]);
          at.destroy();
          return result;
        },
        maxCoeff: function maxCoeff(m) {
          var result = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate();
          new Calc().exec("algebra", "algebra_max_coeff", false)([m, result]);
          return result;
        },
        block: function block(m, rowOffset, colOffset, numRows, numCols) {
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(numRows, numCols).allocate();
          var _rowOffset = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([rowOffset]);
          var _colOffset = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([colOffset]);
          var _numRows = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([numRows]);
          var _numCols = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([numCols]);
          new Calc().exec("matrix", "matrix_block", false)([m, _rowOffset, _colOffset, _numRows, _numCols, result]);
          _rowOffset.destroy();
          _colOffset.destroy();
          _numRows.destroy();
          _numCols.destroy();
          return result;
        },
        crossEntropyLoss: function crossEntropyLoss(correctOutput, predictions, epsilon) {
          var _epsilon = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([epsilon]);
          var result = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate();
          new Calc().exec("algebra", "algebra_cross_entropy_loss", false)([correctOutput, predictions, _epsilon], [result]);
          _epsilon.destroy();
          return result;
        },
        adamOptimize: function adamOptimize(W, b, gW, gb, vW, vb, sW, sb, learningRate, beta1, beta2, epsilon, t) {
          // Allocate memory for the results
          var updatedW = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(W.rows(), W.cols()).allocate();
          var updatedB = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(b.rows(), b.cols()).allocate();
          var updatedVW = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(vW.rows(), vW.cols()).allocate();
          var updatedVB = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(vb.rows(), vb.cols()).allocate();
          var updatedSW = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(sW.rows(), sW.cols()).allocate();
          var updatedSB = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(sb.rows(), sb.cols()).allocate();

          // Create CalcScalar instances for numbers
          var _learningRate = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([learningRate]);
          var _beta1 = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([beta1]);
          var _beta2 = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([beta2]);
          var _epsilon = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([epsilon]);
          var _t = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([t]);

          // Call the C++ function
          new Calc().exec("algebra", "algebra_adam_optimize", false)([W, b, gW, gb, vW, vb, sW, sb, _learningRate, _beta1, _beta2, _epsilon, _t],
          // Inputs
          [updatedW, updatedB, updatedVW, updatedVB, updatedSW, updatedSB] // Outputs
          );
          _learningRate.destroy();
          _beta1.destroy();
          _beta2.destroy();
          _epsilon.destroy();
          _t.destroy();
          return [updatedW, updatedB, updatedVW, updatedVB, updatedSW, updatedSB];
        },
        setMin: function setMin(m, number) {
          var nb = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([number]);
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
          new Calc().exec("matrix", "matrix_set_min", false)([m, nb, result]);
          nb.destroy();
          return result;
        },
        setMax: function setMax(m, number) {
          var nb = new _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate().set([number]);
          var result = new _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_3__.CalcMatrix2D(m.rows(), m.cols()).allocate();
          new Calc().exec("matrix", "matrix_set_max", false)([m, nb, result]);
          nb.destroy();
          return result;
        }
      };
      return fn(props);
    }
  }]);
}();

/***/ },

/***/ "./src/typescript/Math/CalcColVector.ts"
/*!**********************************************!*\
  !*** ./src/typescript/Math/CalcColVector.ts ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CalcColVector: () => (/* binding */ CalcColVector)
/* harmony export */ });
/* harmony import */ var _CalcElement__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./CalcElement */ "./src/typescript/Math/CalcElement.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;
var CalcColVector = /*#__PURE__*/function (_CalcElement) {
  function CalcColVector() {
    var cols = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
    _classCallCheck(this, CalcColVector);
    return _callSuper(this, CalcColVector, [1, cols]);
  }
  _inherits(CalcColVector, _CalcElement);
  return _createClass(CalcColVector, [{
    key: "isColVector",
    value: function isColVector() {
      return true;
    }
  }], [{
    key: "fromMemory",
    value: function fromMemory(memory, cols) {
      var result = new CalcColVector(cols);
      result._memory = memory;
      result._allocated = true;
      return result;
    }
  }]);
}(_CalcElement__WEBPACK_IMPORTED_MODULE_0__.CalcElement);

/***/ },

/***/ "./src/typescript/Math/CalcElement.ts"
/*!********************************************!*\
  !*** ./src/typescript/Math/CalcElement.ts ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CalcElement: () => (/* binding */ CalcElement),
/* harmony export */   CalcScalar: () => (/* binding */ CalcScalar)
/* harmony export */ });
/* harmony import */ var _Computation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Computation */ "./src/typescript/Math/Computation/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;
var CalcElement = /*#__PURE__*/function () {
  function CalcElement() {
    var width = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
    var height = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
    var depth = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
    _classCallCheck(this, CalcElement);
    _defineProperty(this, "_dims", []);
    _defineProperty(this, "_allocated", false);
    _defineProperty(this, "_memory", null);
    _defineProperty(this, "_device", null);
    this._dims = [width, height, depth];
    this._device = (0,_Computation__WEBPACK_IMPORTED_MODULE_0__.getDevice)();
  }
  return _createClass(CalcElement, [{
    key: "dims",
    value: function dims() {
      return this._dims;
    }
  }, {
    key: "rows",
    value: function rows() {
      return this._dims[0];
    }
  }, {
    key: "cols",
    value: function cols() {
      return this._dims[1];
    }
  }, {
    key: "depth",
    value: function depth() {
      return this._dims[2];
    }
  }, {
    key: "count",
    value: function count() {
      var _this$_dims = _slicedToArray(this._dims, 3),
        width = _this$_dims[0],
        height = _this$_dims[1],
        depth = _this$_dims[2];
      return width * height * depth;
    }
  }, {
    key: "resize",
    value: function resize() {
      var width = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
      var height = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      var depth = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
      this._dims = [width, height, depth];
      this.allocate();
      return this;
    }

    // One move onto the processor selected by Calc.useGPU or Calc.useCPU.
  }, {
    key: "reside",
    value: function reside() {
      this._device = (0,_Computation__WEBPACK_IMPORTED_MODULE_0__.getDevice)();
      if (this._allocated && this._memory && typeof this._memory.reside === "function") {
        this._memory.reside((0,_Computation__WEBPACK_IMPORTED_MODULE_0__.getProcessor)() === "gpu");
      }
      return this;
    }
  }, {
    key: "allocate",
    value: function allocate() {
      if (!this._allocated) {
        this._memory = this._device.alloc(this.count());
        this._memory.setWidth(this.rows());
        this._memory.setHeight(this.cols());
        this._memory.setDepth(this.depth());
        this._allocated = true;
      }
      return this;
    }
  }, {
    key: "set",
    value: function set(arr) {
      this._memory.set(new Float64Array(arr));
      return this;
    }
  }, {
    key: "get",
    value: function get() {
      return this._memory.get();
    }
  }, {
    key: "isScalar",
    value: function isScalar() {
      return false;
    }
  }, {
    key: "isRowVector",
    value: function isRowVector() {
      return false;
    }
  }, {
    key: "isColVector",
    value: function isColVector() {
      return false;
    }
  }, {
    key: "isMatrix2D",
    value: function isMatrix2D() {
      return false;
    }
  }, {
    key: "isMatrix3D",
    value: function isMatrix3D() {
      return false;
    }
  }, {
    key: "getCalcSandbox",
    value: function getCalcSandbox() {
      var async = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      return {};
    }
  }, {
    key: "getMemory",
    value: function getMemory() {
      return this._memory;
    }
  }, {
    key: Symbol.dispose,
    value: function value() {
      this._memory.free();
    }
  }, {
    key: "destroy",
    value: function destroy() {
      if (this._allocated) {
        this._memory.free();
        this._dims = [0, 0, 0];
        this._allocated = false;
      }
    }
  }, {
    key: "copyFrom",
    value: function copyFrom(other) {
      this.destroy();
      this._dims = other.dims();
      this.allocate();
      this._memory.copyFrom(other.getMemory());
      return this;
    }
  }, {
    key: "replace",
    value: function replace(other) {
      if (this.rows() !== other.rows() || this.cols() !== other.cols() || this.depth() !== other.depth()) {
        this.destroy();
        this.copyFrom(other);
      } else {
        this._memory.copyFrom(other.getMemory());
      }
      other.destroy();
      return this;
    }
  }]);
}();
var CalcScalar = /*#__PURE__*/function (_CalcElement2) {
  function CalcScalar() {
    _classCallCheck(this, CalcScalar);
    return _callSuper(this, CalcScalar, [1]);
  }
  _inherits(CalcScalar, _CalcElement2);
  return _createClass(CalcScalar, [{
    key: "isScalar",
    value: function isScalar() {
      return true;
    }
  }]);
}(CalcElement);

/***/ },

/***/ "./src/typescript/Math/CalcMatrix2D.ts"
/*!*********************************************!*\
  !*** ./src/typescript/Math/CalcMatrix2D.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CalcMatrix2D: () => (/* binding */ CalcMatrix2D)
/* harmony export */ });
/* harmony import */ var _CalcElement__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./CalcElement */ "./src/typescript/Math/CalcElement.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _readOnlyError(r) { throw new TypeError('"' + r + '" is read-only'); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;
var CalcMatrix2D = /*#__PURE__*/function (_CalcElement) {
  function CalcMatrix2D() {
    var rows = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
    var cols = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
    _classCallCheck(this, CalcMatrix2D);
    return _callSuper(this, CalcMatrix2D, [rows, cols]);
  }
  _inherits(CalcMatrix2D, _CalcElement);
  return _createClass(CalcMatrix2D, [{
    key: "isMatrix2D",
    value: function isMatrix2D() {
      return true;
    }

    /*protected getCalcSandbox(async = false) {
      const baseSandbox = super.getCalcSandbox(async);
      const that = this;
      return {
        ...baseSandbox,
        fraction: (number: number) => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          return that._call(
            "algebra",
            "algebra_fraction",
            async,
          )([this, new CalcScalar().allocate().set([number]), result])(result);
        },
        sqrt: () => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          return that._call("algebra", "algebra_sqrt", async)([this, result])(result);
        },
        tanh: () => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          return that._call("algebra", "algebra_tanh", async)([this, result])(result);
        },
        tanhDerivative: () => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          return that._call("algebra", "algebra_tanh_derivative", async)([this, result])(result);
        },
        softmaxDerivative: () => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          return that._call("algebra", "algebra_softmax_derivative", async)([this, result])(result);
        },
        rowwiseSum: () => {
          const result = new CalcMatrix2D(this.rows(), 1).allocate();
          return that._call("algebra", "algebra_rowwise_sum", async)([this, result])(result);
        },
        multiply: (m: CalcMatrix2D | number) => {
          if (typeof m === "number") {
            const _m = new CalcScalar().allocate().set([m]);
            const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
            return that._call("algebra", "algebra_multiply_number", async)([this, _m, result])(result);
          } else {
            const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
            return that._call("algebra", "algebra_multiply", async)([this, m, result])(result);
          }
        },
        log: () => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          return that._call("algebra", "algebra_log", async)([this, result])(result);
        },
        minusOne: () => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate(); // Corrected dimensions for dot product result
          return that._call("algebra", "algebra_minus_one", async)([this, result])(result);
        },
        logisticForwardPropagation: () => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          return that._call("algebra", "algebra_logistic_forward_propagation", async)([this, result])(result);
        },
        logisticBackwardPropagation: () => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          return that._call("algebra", "algebra_logistic_backward_propagation", async)([this, result])(result);
        },
        min: () => {
          const result = new CalcScalar().allocate();
          return that._call("matrix", "matrix_min", async)([this, result])(result);
        },
        max: () => {
          const result = new CalcScalar().allocate();
          return that._call("matrix", "matrix_max", async)([this, result])(result);
        },
        minMax: () => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          return that._call("algebra", "algebra_min_max", async)([this, result])(result);
        },
        img2col: (filterSize, stride, padding) => {
          const result = new CalcMatrix2D(this.rows(), this.cols()).allocate();
          const params = new CalcRowVector(3).allocate().set([filterSize, stride, padding]);
          return that._call("algebra", "algebra_img2col", async)([this, params, result])(result);
        },
      };
    }*/
  }, {
    key: "clone",
    value: function clone() {
      var clone = new CalcMatrix2D(this.rows(), this.cols());
      clone.copyFrom(this);
      return clone;
    }
  }]);
}(_CalcElement__WEBPACK_IMPORTED_MODULE_0__.CalcElement);

/***/ },

/***/ "./src/typescript/Math/CalcMatrix3D.ts"
/*!*********************************************!*\
  !*** ./src/typescript/Math/CalcMatrix3D.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CalcMatrix3D: () => (/* binding */ CalcMatrix3D)
/* harmony export */ });
/* harmony import */ var _CalcElement__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./CalcElement */ "./src/typescript/Math/CalcElement.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;
var CalcMatrix3D = /*#__PURE__*/function (_CalcElement) {
  function CalcMatrix3D() {
    var rows = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
    var cols = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
    var depth = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
    _classCallCheck(this, CalcMatrix3D);
    return _callSuper(this, CalcMatrix3D, [rows, cols, depth]);
  }
  _inherits(CalcMatrix3D, _CalcElement);
  return _createClass(CalcMatrix3D, [{
    key: "isMatrix3D",
    value: function isMatrix3D() {
      return true;
    }
  }]);
}(_CalcElement__WEBPACK_IMPORTED_MODULE_0__.CalcElement);

/***/ },

/***/ "./src/typescript/Math/CalcRowVector.ts"
/*!**********************************************!*\
  !*** ./src/typescript/Math/CalcRowVector.ts ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CalcRowVector: () => (/* binding */ CalcRowVector)
/* harmony export */ });
/* harmony import */ var _CalcElement__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./CalcElement */ "./src/typescript/Math/CalcElement.ts");
/* harmony import */ var _CalcColVector__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./CalcColVector */ "./src/typescript/Math/CalcColVector.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var CalcRowVector = /*#__PURE__*/function (_CalcElement) {
  function CalcRowVector() {
    var rows = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
    _classCallCheck(this, CalcRowVector);
    return _callSuper(this, CalcRowVector, [rows]);
  }
  _inherits(CalcRowVector, _CalcElement);
  return _createClass(CalcRowVector, [{
    key: "isRowVector",
    value: function isRowVector() {
      return true;
    }
  }, {
    key: "transpose",
    value: function transpose() {
      var result = _CalcColVector__WEBPACK_IMPORTED_MODULE_1__.CalcColVector.fromMemory(this.getMemory().clone(), this.rows());
      return result;
    }
  }]);
}(_CalcElement__WEBPACK_IMPORTED_MODULE_0__.CalcElement);

/***/ },

/***/ "./src/typescript/Math/Computation/index.ts"
/*!**************************************************!*\
  !*** ./src/typescript/Math/Computation/index.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getDevice: () => (/* reexport safe */ _utils__WEBPACK_IMPORTED_MODULE_0__.getDevice),
/* harmony export */   getProcessor: () => (/* reexport safe */ _utils__WEBPACK_IMPORTED_MODULE_0__.getProcessor),
/* harmony export */   setDevice: () => (/* reexport safe */ _utils__WEBPACK_IMPORTED_MODULE_0__.setDevice),
/* harmony export */   setProcessor: () => (/* reexport safe */ _utils__WEBPACK_IMPORTED_MODULE_0__.setProcessor)
/* harmony export */ });
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils */ "./src/typescript/Math/Computation/utils.ts");



/***/ },

/***/ "./src/typescript/Math/Computation/utils.ts"
/*!**************************************************!*\
  !*** ./src/typescript/Math/Computation/utils.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getDevice: () => (/* binding */ getDevice),
/* harmony export */   getProcessor: () => (/* binding */ getProcessor),
/* harmony export */   setDevice: () => (/* binding */ setDevice),
/* harmony export */   setProcessor: () => (/* binding */ setProcessor)
/* harmony export */ });
/* harmony import */ var _main__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../main */ "./src/typescript/main.ts");

var currentDevice = null;
var processor = "cpu";
var setDevice = function setDevice(device) {
  currentDevice = device;
};
var getProcessor = function getProcessor() {
  return processor;
};
var setProcessor = function setProcessor(value) {
  processor = value;
};
var getDevice = function getDevice() {
  if (!currentDevice) {
    var _native = (0,_main__WEBPACK_IMPORTED_MODULE_0__.load)();
    currentDevice = new _native.Device.CPU();
  }
  return currentDevice;
};

/***/ },

/***/ "./src/typescript/Math/index.ts"
/*!**************************************!*\
  !*** ./src/typescript/Math/index.ts ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Calc: () => (/* reexport safe */ _Calc__WEBPACK_IMPORTED_MODULE_0__.Calc),
/* harmony export */   CalcColVector: () => (/* reexport safe */ _CalcColVector__WEBPACK_IMPORTED_MODULE_2__.CalcColVector),
/* harmony export */   CalcMatrix2D: () => (/* reexport safe */ _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_4__.CalcMatrix2D),
/* harmony export */   CalcMatrix3D: () => (/* reexport safe */ _CalcMatrix3D__WEBPACK_IMPORTED_MODULE_5__.CalcMatrix3D),
/* harmony export */   CalcRowVector: () => (/* reexport safe */ _CalcRowVector__WEBPACK_IMPORTED_MODULE_3__.CalcRowVector),
/* harmony export */   CalcScalar: () => (/* reexport safe */ _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   round: () => (/* binding */ round)
/* harmony export */ });
/* harmony import */ var _Calc__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Calc */ "./src/typescript/Math/Calc.ts");
/* harmony import */ var _CalcElement__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./CalcElement */ "./src/typescript/Math/CalcElement.ts");
/* harmony import */ var _CalcColVector__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./CalcColVector */ "./src/typescript/Math/CalcColVector.ts");
/* harmony import */ var _CalcRowVector__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./CalcRowVector */ "./src/typescript/Math/CalcRowVector.ts");
/* harmony import */ var _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./CalcMatrix2D */ "./src/typescript/Math/CalcMatrix2D.ts");
/* harmony import */ var _CalcMatrix3D__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./CalcMatrix3D */ "./src/typescript/Math/CalcMatrix3D.ts");






var round = function round(num, decimalPlaces) {
  return Math.round((num + 2.23e-16) * Math.pow(10, decimalPlaces)) / Math.pow(10, decimalPlaces);
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  Calc: _Calc__WEBPACK_IMPORTED_MODULE_0__.Calc,
  CalcScalar: _CalcElement__WEBPACK_IMPORTED_MODULE_1__.CalcScalar,
  CalcMatrix2D: _CalcMatrix2D__WEBPACK_IMPORTED_MODULE_4__.CalcMatrix2D,
  CalcColVector: _CalcColVector__WEBPACK_IMPORTED_MODULE_2__.CalcColVector,
  CalcRowVector: _CalcRowVector__WEBPACK_IMPORTED_MODULE_3__.CalcRowVector,
  CalcMatrix3D: _CalcMatrix3D__WEBPACK_IMPORTED_MODULE_5__.CalcMatrix3D,
  round: round
});

/***/ },

/***/ "./src/typescript/Network/AbstractNetwork.ts"
/*!***************************************************!*\
  !*** ./src/typescript/Network/AbstractNetwork.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractNetwork: () => (/* binding */ AbstractNetwork),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var AbstractNetwork = /*#__PURE__*/function () {
  function AbstractNetwork(dimensions) {
    _classCallCheck(this, AbstractNetwork);
    _defineProperty(this, "dimensions", null);
    _defineProperty(this, "size", 0);
    _defineProperty(this, "layers", []);
    this.configure(dimensions);
  }
  return _createClass(AbstractNetwork, [{
    key: "configure",
    value: function configure(dimensions) {
      this.dimensions = dimensions;
    }
  }, {
    key: "addLayer",
    value: function addLayer(layer) {
      this.size++;
      this.layers.push(layer);
      return this;
    }
  }, {
    key: "getLayers",
    value: function getLayers() {
      return this.layers;
    }
  }, {
    key: "getLastLayer",
    value: function getLastLayer() {
      return this.layers[this.layers.length - 1];
    }
  }]);
}();

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AbstractNetwork);

/***/ },

/***/ "./src/typescript/Network/Builder/AbstractNetworkBuilder.ts"
/*!******************************************************************!*\
  !*** ./src/typescript/Network/Builder/AbstractNetworkBuilder.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractNetworkBuilder: () => (/* binding */ AbstractNetworkBuilder)
/* harmony export */ });
/* harmony import */ var _Math_Calc__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math/Calc */ "./src/typescript/Math/Calc.ts");
/* harmony import */ var _Layer_Backpropagation_BackpropagationFactory__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Layer/Backpropagation/BackpropagationFactory */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationFactory.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;

var AbstractNetworkBuilder = /*#__PURE__*/function () {
  function AbstractNetworkBuilder(dimension) {
    _classCallCheck(this, AbstractNetworkBuilder);
    _defineProperty(this, "dimensions", null);
    _defineProperty(this, "lastLayer", null);
    _defineProperty(this, "network", null);
    this.configure(dimension);
  }
  return _createClass(AbstractNetworkBuilder, [{
    key: "createLayer",
    value: function createLayer(layerClass) {
      var callback = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      var layer = new layerClass();
      if (typeof callback === "function") {
        callback(layer);
      }
      if (this.lastLayer === null) {
        this.firstLayerTransition(layer);
      } else {
        layer.transition(this.lastLayer);
      }
      layer.configure();
      layer.setBackPropagation(_Layer_Backpropagation_BackpropagationFactory__WEBPACK_IMPORTED_MODULE_1__.BackpropagationFactory.create(this.lastLayer, layer));
      _Math_Calc__WEBPACK_IMPORTED_MODULE_0__.Calc.reside(layer);
      this.network.addLayer(layer);
      this.lastLayer = layer;
      return this;
    }
  }, {
    key: "getNetwork",
    value: function getNetwork() {
      return this.network;
    }
  }]);
}();


/***/ },

/***/ "./src/typescript/Network/Builder/NetworkBuilder.ts"
/*!**********************************************************!*\
  !*** ./src/typescript/Network/Builder/NetworkBuilder.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NetworkBuilder: () => (/* binding */ NetworkBuilder)
/* harmony export */ });
/* harmony import */ var _AbstractNetworkBuilder__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractNetworkBuilder */ "./src/typescript/Network/Builder/AbstractNetworkBuilder.ts");
/* harmony import */ var _Math_Calc__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Math/Calc */ "./src/typescript/Math/Calc.ts");
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../index */ "./src/typescript/Network/index.ts");
/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! fs */ "fs");
/* harmony import */ var _Layer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Layer */ "./src/typescript/Network/Layer/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;




var NetworkBuilder = /*#__PURE__*/function (_AbstractNetworkBuild) {
  function NetworkBuilder() {
    _classCallCheck(this, NetworkBuilder);
    return _callSuper(this, NetworkBuilder, arguments);
  }
  _inherits(NetworkBuilder, _AbstractNetworkBuild);
  return _createClass(NetworkBuilder, [{
    key: "configure",
    value: function configure(dimension) {
      this.dimensions = dimension;
      this.network = new _index__WEBPACK_IMPORTED_MODULE_2__.Network(this.dimensions);
    }
  }, {
    key: "firstLayerTransition",
    value: function firstLayerTransition(layer) {
      if (this.dimensions.length === 3 && layer.is3D()) {
        layer.setWidth(this.dimensions[0]);
        layer.setHeight(this.dimensions[1]);
        layer.setDepth(this.dimensions[2]);
        return;
      }
      layer.setWidth(this.dimensions[0]);
    }
  }], [{
    key: "fromJSON",
    value: function fromJSON(jsonPath) {
      return new Promise(function (resolve, reject) {
        fs__WEBPACK_IMPORTED_MODULE_3__.readFile(jsonPath, function (err, data) {
          if (err) {
            reject(err);
            return;
          }
          var json = JSON.parse(data.toString());
          var builder = new NetworkBuilder(json["dimensions"]);
          json["layers"].forEach(function (layerData) {
            var layerClass = null;
            if (layerData["type"] === "logistic") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.LogisticLayer;
            } else if (layerData["type"] === "softmax") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.SoftmaxLayer;
            } else if (layerData["type"] === "relu") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.ReluLayer;
            } else if (layerData["type"] === "purelin") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.PurelinLayer;
            } else if (layerData["type"] === "tanh") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.TanhLayer;
            } else if (layerData["type"] === "lstm") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.LSTMLayer;
            } else if (layerData["type"] === "rnn") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.RNNLayer;
            } else if (layerData["type"] === "embedding") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.EmbeddingLayer;
            } else if (layerData["type"] === "concatenate") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.ConcatenateLayer;
            } else if (layerData["type"] === "attention") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.AttentionWeightedAverageLayer;
            } else if (layerData["type"] === "multihead") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.MultiHeadAttentionLayer;
            } else if (layerData["type"] === "layernorm") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.LayerNormLayer;
            } else if (layerData["type"] === "gelu") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.GELULayer;
            } else if (layerData["type"] === "linear") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.TokenLinearLayer;
            } else if (layerData["type"] === "residual") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.ResidualAddLayer;
            } else if (layerData["type"] === "last") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.LastTokenLayer;
            } else if (layerData["type"] === "dense") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.DenseLayer;
            } else if (layerData["type"] === "convolution") {
              layerClass = _Layer__WEBPACK_IMPORTED_MODULE_4__.ConvolutionLayer;
            }
            builder.createLayer(layerClass, function (layer) {
              var tunable = layer;
              if (layerData.heads && tunable.setHeads) {
                tunable.setHeads(layerData.heads);
              }
              if (typeof layerData.kernel === "number" && tunable.setKernelSize) {
                tunable.setKernelSize(layerData.kernel);
              }
              if (typeof layerData.stride === "number" && tunable.setStride) {
                tunable.setStride(layerData.stride);
              }
              if (typeof layerData.padding === "number" && tunable.setPadding) {
                tunable.setPadding(layerData.padding);
              }
              if (layerData.returnHidden && tunable.setReturnHidden) {
                tunable.setReturnHidden(true);
              }
              if (layerData.sources && tunable.setSources) {
                var created = builder.getNetwork().getLayers();
                tunable.setSources(layerData.sources.map(function (index) {
                  return created[index];
                }));
              }
              if (tunable.setSize) {
                tunable.setSize(layerData.size);
              }
            });
          });
          var network = builder.getNetwork();
          network.getLayers().forEach(function (layer, i) {
            layer.build(json["layers"][i]["weights"]);
            _Math_Calc__WEBPACK_IMPORTED_MODULE_1__.Calc.reside(layer);
          });
          resolve(network);
        });
      });
    }
  }]);
}(_AbstractNetworkBuilder__WEBPACK_IMPORTED_MODULE_0__.AbstractNetworkBuilder);


/***/ },

/***/ "./src/typescript/Network/Builder/index.ts"
/*!*************************************************!*\
  !*** ./src/typescript/Network/Builder/index.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractNetworkBuilder: () => (/* reexport safe */ _AbstractNetworkBuilder__WEBPACK_IMPORTED_MODULE_0__.AbstractNetworkBuilder),
/* harmony export */   NetworkBuilder: () => (/* reexport safe */ _NetworkBuilder__WEBPACK_IMPORTED_MODULE_1__.NetworkBuilder)
/* harmony export */ });
/* harmony import */ var _AbstractNetworkBuilder__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractNetworkBuilder */ "./src/typescript/Network/Builder/AbstractNetworkBuilder.ts");
/* harmony import */ var _NetworkBuilder__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./NetworkBuilder */ "./src/typescript/Network/Builder/NetworkBuilder.ts");




/***/ },

/***/ "./src/typescript/Network/Layer/AbstractLayer.ts"
/*!*******************************************************!*\
  !*** ./src/typescript/Network/Layer/AbstractLayer.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractLayer: () => (/* binding */ AbstractLayer)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var AbstractLayer = /*#__PURE__*/function () {
  function AbstractLayer() {
    _classCallCheck(this, AbstractLayer);
    _defineProperty(this, "width", 0);
    _defineProperty(this, "height", 0);
    _defineProperty(this, "depth", 0);
    _defineProperty(this, "previousLayer", null);
    _defineProperty(this, "backPropagation", null);
    _defineProperty(this, "outputSequence", []);
    _defineProperty(this, "extraSigma", null);
  }
  return _createClass(AbstractLayer, [{
    key: "setBackPropagation",
    value: function setBackPropagation(backPropagation) {
      this.backPropagation = backPropagation;
      return this;
    }
  }, {
    key: "getBackPropagation",
    value: function getBackPropagation() {
      return this.backPropagation;
    }
  }, {
    key: "setWidth",
    value: function setWidth(value) {
      this.width = value;
      return this;
    }
  }, {
    key: "getWidth",
    value: function getWidth() {
      return this.width;
    }
  }, {
    key: "setHeight",
    value: function setHeight(value) {
      this.height = value;
      return this;
    }
  }, {
    key: "getHeight",
    value: function getHeight() {
      return this.height;
    }
  }, {
    key: "setDepth",
    value: function setDepth(value) {
      this.depth = value;
      return this;
    }
  }, {
    key: "getDepth",
    value: function getDepth() {
      return this.depth;
    }
  }, {
    key: "getOutputFeatureCount",
    value: function getOutputFeatureCount() {
      return this.height;
    }
  }, {
    key: "getOutputSequence",
    value: function getOutputSequence() {
      return this.outputSequence;
    }
  }, {
    key: "transition",
    value: function transition(previousLayer) {
      this.previousLayer = previousLayer;
      return this;
    }
  }]);
}();


/***/ },

/***/ "./src/typescript/Network/Layer/AbstractLayer1D.ts"
/*!*********************************************************!*\
  !*** ./src/typescript/Network/Layer/AbstractLayer1D.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractLayer1D: () => (/* binding */ AbstractLayer1D)
/* harmony export */ });
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;

var AbstractLayer1D = /*#__PURE__*/function (_AbstractLayer) {
  function AbstractLayer1D() {
    var _this;
    _classCallCheck(this, AbstractLayer1D);
    _this = _callSuper(this, AbstractLayer1D);
    _defineProperty(_this, "depth", 1);
    _this.W = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.b = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.A = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.Z = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.gW = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.gb = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.vW = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.vb = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.sW = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.sb = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.dW = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    _this.db = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D();
    return _this;
  }
  _inherits(AbstractLayer1D, _AbstractLayer);
  return _createClass(AbstractLayer1D, [{
    key: "configure",
    value: function configure() {
      var _this2 = this;
      this.W.resize(this.getHeight(), this.getWidth());
      this.b.resize(this.getHeight(), 1);
      this.gW.resize(this.getHeight(), this.getWidth());
      this.gb.resize(this.getHeight(), 1);
      this.sW.resize(this.getHeight(), this.getWidth());
      this.sb.resize(this.getHeight(), 1);
      this.vW.resize(this.getHeight(), this.getWidth());
      this.vb.resize(this.getHeight(), 1);
      this.dW.resize(this.getHeight(), this.getWidth());
      this.db.resize(this.getHeight(), 1);
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.instance(function (_ref) {
        var setZeros = _ref.setZeros,
          setRandom = _ref.setRandom;
        setRandom(_this2.W, Math.sqrt(6) / _this2.getWidth());
        setZeros(_this2.b);
        setZeros(_this2.gW);
        setZeros(_this2.gb);
        setZeros(_this2.sW);
        setZeros(_this2.sb);
        setZeros(_this2.vW);
        setZeros(_this2.vb);
        setZeros(_this2.dW);
        setZeros(_this2.db);
      });
    }
  }, {
    key: "forward",
    value: function forward(input) {
      var _this3 = this;
      this.Z.destroy();
      this.A.destroy();
      this.Z = _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.instance(function (_ref2) {
        var forwardPropagation = _ref2.forwardPropagation;
        return forwardPropagation(input, _this3.W, _this3.b);
      });
      this.A = this.activation(this.Z);
      return this.A;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return true;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "transition",
    value: function transition(previousLayer) {
      if (previousLayer.is1D()) {
        this.setWidth(previousLayer.getSize());
      } else if (previousLayer.is3D()) {
        this.setWidth(previousLayer.getOutputWidth() * previousLayer.getOutputHeight() * previousLayer.getOutputDepth());
      }
      _superPropGet(AbstractLayer1D, "transition", this, 3)([previousLayer]);
      return this;
    }
  }, {
    key: "setSize",
    value: function setSize(value) {
      this.setHeight(value);
      return this;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.height;
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return this.width;
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.height;
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      var _this4 = this;
      return _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.instance(function (_ref3) {
        var pow = _ref3.pow,
          sum = _ref3.sum,
          clone = _ref3.clone;
        var powered = pow(clone(_this4.W), 2);
        var result = sum(powered);
        powered.destroy();
        return result;
      });
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(learningRate) {
      var _this5 = this;
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([learningRate, 2], function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          rate = _ref5[0],
          count = _ref5[1];
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_sgd", [rate, count, _this5.W, _this5.gW, _this5.b, _this5.gb]);
      });
    }
  }, {
    key: "build",
    value: function build(weights) {
      if (!weights || !weights.W || !weights.b) {
        return;
      }
      this.W.destroy();
      this.b.destroy();
      this.W = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
      this.b = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(weights.b.rows, weights.b.cols).allocate().set(weights.b.data);
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_0__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/AttentionWeightedAverage.ts"
/*!******************************************************************!*\
  !*** ./src/typescript/Network/Layer/AttentionWeightedAverage.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AttentionWeightedAverageLayer: () => (/* binding */ AttentionWeightedAverageLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var AttentionWeightedAverageLayer = /*#__PURE__*/function (_AbstractLayer) {
  function AttentionWeightedAverageLayer() {
    var _this;
    _classCallCheck(this, AttentionWeightedAverageLayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, AttentionWeightedAverageLayer, _toConsumableArray(args));
    _defineProperty(_this, "W", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dW", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "recency", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dRecency", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "A", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "attentionWeights", []);
    _defineProperty(_this, "attentionWeightColumn", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "inputSequence", []);
    return _this;
  }
  _inherits(AttentionWeightedAverageLayer, _AbstractLayer);
  return _createClass(AttentionWeightedAverageLayer, [{
    key: "setSize",
    value: function setSize(value) {
      this.setHeight(value);
      return this;
    }
  }, {
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(AttentionWeightedAverageLayer, "transition", this, 3)([previousLayer]);
      var features = previousLayer.getOutputFeatureCount();
      this.setWidth(features);
      this.setHeight(features);
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      var _this2 = this;
      var features = this.getWidth();
      if (features <= 0) {
        throw new Error("AttentionWeightedAverageLayer requires a concatenated sequence.");
      }
      this.W.resize(features, 1);
      this.dW.resize(features, 1);
      this.recency.resize(1, 1);
      this.dRecency.resize(1, 1);
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var setRandom = _ref.setRandom,
          setZeros = _ref.setZeros;
        setRandom(_this2.W, 0.05);
        setZeros(_this2.dW);
        setZeros(_this2.dRecency);
      });
      // A step back starts 0.25 nats below the next one, so the latest tokens
      // carry the loss before the content weights have learned anything.
      this.recency.set([0.25]);
    }
  }, {
    key: "forward",
    value: function forward(input) {
      var _this3 = this;
      if (input.length === 0) {
        throw new Error("AttentionWeightedAverageLayer received an empty sequence.");
      }
      this.inputSequence = input;
      var features = input[0].rows();
      this.A.destroy();
      this.attentionWeightColumn.destroy();
      this.A = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(features, 1).allocate();
      this.attentionWeightColumn = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(input.length, 1).allocate();
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([input.length], function (_ref2) {
        var _ref3 = _slicedToArray(_ref2, 1),
          count = _ref3[0];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_attention_forward", [_this3.W, _this3.recency, count].concat(_toConsumableArray(input)), [_this3.A, _this3.attentionWeightColumn]);
      });
      this.attentionWeights = Array.from(this.attentionWeightColumn.get());
      return this.A;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return true;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return 1;
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.getHeight();
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.attention;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0]);
    }

    // Context vector is consumed by the following dense layer before this backward runs.
    // inputSequence belongs to the previous layer, so only the reference is dropped.
  }, {
    key: "releaseActivations",
    value: function releaseActivations() {
      this.A.destroy();
      this.attentionWeightColumn.destroy();
      this.attentionWeights = [];
      this.inputSequence = [];
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(learningRate) {
      var _this4 = this;
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([learningRate, 2], function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          rate = _ref5[0],
          count = _ref5[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_sgd", [rate, count, _this4.W, _this4.dW, _this4.recency, _this4.dRecency]);
      });
    }
  }, {
    key: "build",
    value: function build(weights) {
      if (!weights || !weights.W) {
        return;
      }
      this.W.destroy();
      this.W = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
      if (weights.recency) {
        this.recency.destroy();
        this.recency = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.recency.rows, weights.recency.cols).allocate().set(weights.recency.data);
      }
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts"
/*!*********************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractBackPropagation: () => (/* binding */ AbstractBackPropagation)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var AbstractBackPropagation = /*#__PURE__*/_createClass(function AbstractBackPropagation(layer, previousLayer) {
  _classCallCheck(this, AbstractBackPropagation);
  _defineProperty(this, "layer", null);
  _defineProperty(this, "previousLayer", null);
  this.layer = layer;
  this.previousLayer = previousLayer;
});

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/Backpropagation1Dto1D.ts"
/*!*******************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/Backpropagation1Dto1D.ts ***!
  \*******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Backpropagation1Dto1D: () => (/* binding */ Backpropagation1Dto1D)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var Backpropagation1Dto1D = /*#__PURE__*/function (_AbstractBackPropagat) {
  function Backpropagation1Dto1D() {
    _classCallCheck(this, Backpropagation1Dto1D);
    return _callSuper(this, Backpropagation1Dto1D, arguments);
  }
  _inherits(Backpropagation1Dto1D, _AbstractBackPropagat);
  return _createClass(Backpropagation1Dto1D, [{
    key: "propagate",
    value: function propagate(input, numberOfExamples, layer, sigma, isLastLayer) {
      var previousActivations = this.previousLayer !== null ? this.previousLayer.A : input;
      return _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.instance(function (_ref) {
        var subtract = _ref.subtract,
          multiply = _ref.multiply,
          dot = _ref.dot,
          transpose = _ref.transpose,
          divide = _ref.divide,
          rowwiseSum = _ref.rowwiseSum;
        var dZ;
        if (isLastLayer) {
          dZ = subtract(layer.A, sigma);
        } else {
          var deriv = layer.derivative(layer.Z);
          dZ = multiply(sigma, deriv);
          if (deriv !== layer.Z) {
            deriv.destroy();
          }
        }
        var previousT = transpose(previousActivations);
        layer.gW.replace(divide(dot(dZ, previousT), numberOfExamples));
        previousT.destroy();
        layer.gb.replace(divide(rowwiseSum(dZ), numberOfExamples));
        var weightT = transpose(layer.W);
        var dA_prev = dot(weightT, dZ);
        weightT.destroy();
        dZ.destroy();
        return dA_prev;
      });
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationAttention.ts"
/*!**********************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationAttention.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationAttention: () => (/* binding */ BackpropagationAttention)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationAttention = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationAttention() {
    _classCallCheck(this, BackpropagationAttention);
    return _callSuper(this, BackpropagationAttention, arguments);
  }
  _inherits(BackpropagationAttention, _AbstractBackPropagat);
  return _createClass(BackpropagationAttention, [{
    key: "propagate",
    value: function propagate(_input, _numberOfExamples, layer, sigma, _isLastLayer) {
      var steps = layer.inputSequence.length;
      var result = layer.inputSequence.map(function (token) {
        return new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(token.rows(), 1).allocate();
      });
      if (steps === 0) {
        layer.releaseActivations();
        return result;
      }
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([steps], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 1),
          count = _ref2[0];
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_attention_backward", [layer.W, layer.dW, layer.dRecency, sigma, layer.attentionWeightColumn, count].concat(_toConsumableArray(layer.inputSequence)), result);
      });
      layer.releaseActivations();
      return result;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationConcatenate.ts"
/*!************************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationConcatenate.ts ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationConcatenate: () => (/* binding */ BackpropagationConcatenate)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationConcatenate = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationConcatenate() {
    _classCallCheck(this, BackpropagationConcatenate);
    return _callSuper(this, BackpropagationConcatenate, arguments);
  }
  _inherits(BackpropagationConcatenate, _AbstractBackPropagat);
  return _createClass(BackpropagationConcatenate, [{
    key: "propagate",
    value: function propagate(_input, _numberOfExamples, layer, sigma, _isLastLayer) {
      var sources = layer.getSources();
      var steps = sigma.length;
      var parts = sources.map(function () {
        return [];
      });
      var outputs = [];
      var offsets = [];
      var heights = [];
      sources.forEach(function (source, sourceIndex) {
        var rows = source.getOutputFeatureCount();
        offsets.push(layer.getSourceOffset(sourceIndex));
        heights.push(rows);
        for (var t = 0; t < steps; t += 1) {
          var piece = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(rows, 1).allocate();
          parts[sourceIndex][t] = piece;
          outputs.push(piece);
        }
      });
      if (steps > 0 && sources.length > 0) {
        var offsetColumn = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(sources.length, 1).allocate().set(offsets);
        var heightColumn = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(sources.length, 1).allocate().set(heights);
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([sources.length, steps], function (_ref) {
          var _ref2 = _slicedToArray(_ref, 2),
            partCount = _ref2[0],
            stepCount = _ref2[1];
          _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_split", [partCount, stepCount, offsetColumn, heightColumn].concat(_toConsumableArray(sigma)), outputs);
        });
        offsetColumn.destroy();
        heightColumn.destroy();
      }
      var previousGradient = null;
      sources.forEach(function (source, sourceIndex) {
        if (source === layer.previousLayer) {
          previousGradient = parts[sourceIndex];
          return;
        }
        source.extraSigma = parts[sourceIndex];
      });
      if (previousGradient === null) {
        parts.forEach(function (sequence) {
          return sequence.forEach(function (matrix) {
            return matrix.destroy();
          });
        });
        throw new Error("ConcatenateLayer did not find the previous layer among its sources.");
      }
      layer.releaseOutputs();
      return previousGradient;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationConvolution.ts"
/*!************************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationConvolution.ts ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationConvolution: () => (/* binding */ BackpropagationConvolution)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;
var BackpropagationConvolution = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationConvolution() {
    _classCallCheck(this, BackpropagationConvolution);
    return _callSuper(this, BackpropagationConvolution, arguments);
  }
  _inherits(BackpropagationConvolution, _AbstractBackPropagat);
  return _createClass(BackpropagationConvolution, [{
    key: "propagate",
    value: function propagate(input, numberOfExamples, layer, sigma, isLastLayer) {
      if (Array.isArray(input) || Array.isArray(sigma)) {
        throw new Error("ConvolutionLayer expects a batch matrix.");
      }
      var source = this.previousLayer !== null ? this.previousLayer.A : input;
      return layer.backwardPass(source, sigma, numberOfExamples, isLastLayer);
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationEmbedding.ts"
/*!**********************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationEmbedding.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationEmbedding: () => (/* binding */ BackpropagationEmbedding)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationEmbedding = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationEmbedding() {
    _classCallCheck(this, BackpropagationEmbedding);
    return _callSuper(this, BackpropagationEmbedding, arguments);
  }
  _inherits(BackpropagationEmbedding, _AbstractBackPropagat);
  return _createClass(BackpropagationEmbedding, [{
    key: "propagate",
    value: function propagate(input, _numberOfExamples, layer, sigma, _isLastLayer) {
      var result = input.map(function (token) {
        return new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(token.rows(), 1).allocate();
      });
      if (input.length === 0) {
        layer.releaseOutputs();
        return result;
      }
      for (var t = 0; t < input.length; t += 1) {
        if (!sigma || sigma[t] == null) {
          result.forEach(function (matrix) {
            return matrix.destroy();
          });
          throw new Error("Embedding backward is missing a gradient at timestep ".concat(t, "."));
        }
      }
      var pairs = [];
      input.forEach(function (token, t) {
        pairs.push(token, sigma[t]);
      });
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([input.length], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 1),
          count = _ref2[0];
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_embedding_backward", [layer.W, layer.dW, count].concat(pairs), result);
      });
      layer.releaseOutputs();
      return result;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationFactory.ts"
/*!********************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationFactory.ts ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationFactory: () => (/* binding */ BackpropagationFactory)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../types */ "./src/typescript/types.ts");
/* harmony import */ var _BackpropagationRNN__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BackpropagationRNN */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts");
/* harmony import */ var _BackpropagationLSTM__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BackpropagationLSTM */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationLSTM.ts");
/* harmony import */ var _Backpropagation1Dto1D__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Backpropagation1Dto1D */ "./src/typescript/Network/Layer/Backpropagation/Backpropagation1Dto1D.ts");
/* harmony import */ var _BackpropagationEmbedding__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BackpropagationEmbedding */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationEmbedding.ts");
/* harmony import */ var _BackpropagationConcatenate__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./BackpropagationConcatenate */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationConcatenate.ts");
/* harmony import */ var _BackpropagationAttention__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./BackpropagationAttention */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationAttention.ts");
/* harmony import */ var _BackpropagationLayerNorm__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./BackpropagationLayerNorm */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationLayerNorm.ts");
/* harmony import */ var _BackpropagationMultiHead__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./BackpropagationMultiHead */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationMultiHead.ts");
/* harmony import */ var _BackpropagationGELU__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./BackpropagationGELU */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationGELU.ts");
/* harmony import */ var _BackpropagationTokenLinear__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./BackpropagationTokenLinear */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationTokenLinear.ts");
/* harmony import */ var _BackpropagationResidual__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./BackpropagationResidual */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationResidual.ts");
/* harmony import */ var _BackpropagationLastToken__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./BackpropagationLastToken */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationLastToken.ts");
/* harmony import */ var _BackpropagationConvolution__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./BackpropagationConvolution */ "./src/typescript/Network/Layer/Backpropagation/BackpropagationConvolution.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;













var BackpropagationFactory = /*#__PURE__*/function () {
  function BackpropagationFactory() {
    _classCallCheck(this, BackpropagationFactory);
  }
  return _createClass(BackpropagationFactory, null, [{
    key: "create",
    value: function create(previousLayer, layer) {
      if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.rnn) {
        return new _BackpropagationRNN__WEBPACK_IMPORTED_MODULE_1__.BackpropagationRNN(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.lstm) {
        return new _BackpropagationLSTM__WEBPACK_IMPORTED_MODULE_2__.BackpropagationLSTM(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.embedding) {
        return new _BackpropagationEmbedding__WEBPACK_IMPORTED_MODULE_4__.BackpropagationEmbedding(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.concatenate) {
        return new _BackpropagationConcatenate__WEBPACK_IMPORTED_MODULE_5__.BackpropagationConcatenate(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.attention) {
        return new _BackpropagationAttention__WEBPACK_IMPORTED_MODULE_6__.BackpropagationAttention(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.layernorm) {
        return new _BackpropagationLayerNorm__WEBPACK_IMPORTED_MODULE_7__.BackpropagationLayerNorm(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.multihead) {
        return new _BackpropagationMultiHead__WEBPACK_IMPORTED_MODULE_8__.BackpropagationMultiHead(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.gelu) {
        return new _BackpropagationGELU__WEBPACK_IMPORTED_MODULE_9__.BackpropagationGELU(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.linear) {
        return new _BackpropagationTokenLinear__WEBPACK_IMPORTED_MODULE_10__.BackpropagationTokenLinear(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.residual) {
        return new _BackpropagationResidual__WEBPACK_IMPORTED_MODULE_11__.BackpropagationResidual(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.last) {
        return new _BackpropagationLastToken__WEBPACK_IMPORTED_MODULE_12__.BackpropagationLastToken(layer, previousLayer);
      } else if (layer.getType() === _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.convolution) {
        return new _BackpropagationConvolution__WEBPACK_IMPORTED_MODULE_13__.BackpropagationConvolution(layer, previousLayer);
      } else {
        return new _Backpropagation1Dto1D__WEBPACK_IMPORTED_MODULE_3__.Backpropagation1Dto1D(layer, previousLayer);
      }
    }
  }]);
}();

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationGELU.ts"
/*!*****************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationGELU.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationGELU: () => (/* binding */ BackpropagationGELU)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationGELU = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationGELU() {
    _classCallCheck(this, BackpropagationGELU);
    return _callSuper(this, BackpropagationGELU, arguments);
  }
  _inherits(BackpropagationGELU, _AbstractBackPropagat);
  return _createClass(BackpropagationGELU, [{
    key: "propagate",
    value: function propagate(_input, _numberOfExamples, layer, sigma, _isLastLayer) {
      var steps = layer.xCache.length;
      if (steps === 0) {
        layer.releaseOutputs();
        return [];
      }
      if (!Array.isArray(sigma) || sigma.length !== steps) {
        throw new Error("GELU backward received a gradient with a different length.");
      }
      var result = layer.xCache.map(function (token) {
        return new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(token.rows(), 1).allocate();
      });
      var pairs = [];
      layer.xCache.forEach(function (token, index) {
        pairs.push(token, sigma[index]);
      });
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([steps], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 1),
          count = _ref2[0];
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_gelu_backward", [count].concat(pairs), result);
      });
      layer.releaseOutputs();
      return result;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationLSTM.ts"
/*!*****************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationLSTM.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationLSTM: () => (/* binding */ BackpropagationLSTM)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationLSTM = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationLSTM() {
    _classCallCheck(this, BackpropagationLSTM);
    return _callSuper(this, BackpropagationLSTM, arguments);
  }
  _inherits(BackpropagationLSTM, _AbstractBackPropagat);
  return _createClass(BackpropagationLSTM, [{
    key: "propagate",
    value: function propagate(input, _numberOfExamples, layer, sigma, _isLastLayer) {
      var result = [];
      var dANext = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(layer.aCache[0].rows(), layer.aCache[0].cols()).allocate();
      var dCNext = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(layer.cCache[0].rows(), layer.cCache[0].cols()).allocate();
      var gradients = [layer.dWfx, layer.dWfa, layer.dbf, layer.dWix, layer.dWia, layer.dbi, layer.dWcx, layer.dWca, layer.dbc, layer.dWox, layer.dWoa, layer.dbo, layer.dWya, layer.dby];
      try {
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([0, gradients.length], function (_ref) {
          var _ref2 = _slicedToArray(_ref, 2),
            zero = _ref2[0],
            count = _ref2[1];
          _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_fill", [zero, count].concat(gradients));
        });
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([0, 2], function (_ref3) {
          var _ref4 = _slicedToArray(_ref3, 2),
            zero = _ref4[0],
            count = _ref4[1];
          _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_fill", [zero, count, dANext, dCNext]);
        });
        for (var t = input.length - 1; t >= 0; --t) {
          if (!sigma || sigma[t] == null) {
            throw new Error("LSTM backward is missing a target at timestep ".concat(t, "."));
          }
          var x = layer.xCache.length > 0 ? layer.xCache[t] : input[t];
          var dx = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(x.rows(), 1).allocate();
          var tape = [sigma[t], dANext, dCNext, x, layer.aCache[t], layer.cCache[t], layer.fCache[t], layer.iCache[t], layer.gCache[t], layer.oCache[t], layer.tanhCCache[t], layer.Wfx, layer.Wfa, layer.Wix, layer.Wia, layer.Wcx, layer.Wca, layer.Wox, layer.Woa, layer.dWfx, layer.dWfa, layer.dbf, layer.dWix, layer.dWia, layer.dbi, layer.dWcx, layer.dWca, layer.dbc, layer.dWox, layer.dWoa, layer.dbo];
          if (layer.returnsHiddenState()) {
            _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_lstm_backward", tape, [dx]);
          } else {
            _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_lstm_backward_output", [].concat(_toConsumableArray(tape), [layer.yCache[t], layer.aCache[t + 1], layer.Wya, layer.dWya, layer.dby]), [dx]);
          }
          result[t] = dx;
        }
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([-5, 5, gradients.length], function (_ref5) {
          var _ref6 = _slicedToArray(_ref5, 3),
            low = _ref6[0],
            high = _ref6[1],
            count = _ref6[2];
          _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_clip", [low, high, count].concat(gradients));
        });
      } finally {
        dANext.destroy();
        dCNext.destroy();
        layer.releaseCaches();
      }
      return result;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationLastToken.ts"
/*!**********************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationLastToken.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationLastToken: () => (/* binding */ BackpropagationLastToken)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationLastToken = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationLastToken() {
    _classCallCheck(this, BackpropagationLastToken);
    return _callSuper(this, BackpropagationLastToken, arguments);
  }
  _inherits(BackpropagationLastToken, _AbstractBackPropagat);
  return _createClass(BackpropagationLastToken, [{
    key: "propagate",
    value: function propagate(_input, _numberOfExamples, layer, sigma, _isLastLayer) {
      var steps = layer.steps;
      if (steps <= 0) {
        throw new Error("LastToken backward ran without a forward sequence.");
      }
      var result = Array.from({
        length: steps
      }, function () {
        return new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(sigma.rows(), 1).allocate();
      });
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([0, steps], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          zero = _ref2[0],
          count = _ref2[1];
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_fill", [zero, count].concat(result));
      });
      result[steps - 1].copyFrom(sigma);
      layer.releaseOutputs();
      return result;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationLayerNorm.ts"
/*!**********************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationLayerNorm.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationLayerNorm: () => (/* binding */ BackpropagationLayerNorm)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationLayerNorm = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationLayerNorm() {
    _classCallCheck(this, BackpropagationLayerNorm);
    return _callSuper(this, BackpropagationLayerNorm, arguments);
  }
  _inherits(BackpropagationLayerNorm, _AbstractBackPropagat);
  return _createClass(BackpropagationLayerNorm, [{
    key: "propagate",
    value: function propagate(_input, _numberOfExamples, layer, sigma, _isLastLayer) {
      var steps = layer.xCache.length;
      if (steps === 0) {
        layer.releaseOutputs();
        return [];
      }
      if (!Array.isArray(sigma) || sigma.length !== steps) {
        throw new Error("LayerNorm backward received a gradient with a different length.");
      }
      var result = layer.xCache.map(function (token) {
        return new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(token.rows(), 1).allocate();
      });
      var pairs = [];
      layer.xCache.forEach(function (token, index) {
        pairs.push(token, sigma[index]);
      });
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([steps, layer.getEps()], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          count = _ref2[0],
          eps = _ref2[1];
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_layernorm_backward", [layer.gamma, layer.dGamma, layer.dBeta, eps, count].concat(pairs), result);
      });
      layer.releaseOutputs();
      return result;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationMultiHead.ts"
/*!**********************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationMultiHead.ts ***!
  \**********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationMultiHead: () => (/* binding */ BackpropagationMultiHead)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationMultiHead = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationMultiHead() {
    _classCallCheck(this, BackpropagationMultiHead);
    return _callSuper(this, BackpropagationMultiHead, arguments);
  }
  _inherits(BackpropagationMultiHead, _AbstractBackPropagat);
  return _createClass(BackpropagationMultiHead, [{
    key: "propagate",
    value: function propagate(_input, _numberOfExamples, layer, sigma, _isLastLayer) {
      var steps = layer.xCache.length;
      if (steps === 0) {
        layer.releaseOutputs();
        return [];
      }
      if (!Array.isArray(sigma) || sigma.length !== steps) {
        throw new Error("MultiHeadAttention backward received a gradient with a different length.");
      }
      var result = layer.xCache.map(function (token) {
        return new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(token.rows(), 1).allocate();
      });
      var pairs = [];
      layer.xCache.forEach(function (token, index) {
        pairs.push(token, sigma[index]);
      });
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([layer.getHeads(), steps], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          heads = _ref2[0],
          count = _ref2[1];
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_mha_backward", [layer.Wq, layer.bq, layer.Wk, layer.bk, layer.Wv, layer.bv, layer.Wo, layer.dWq, layer.dbq, layer.dWk, layer.dbk, layer.dWv, layer.dbv, layer.dWo, layer.dbo, heads, count].concat(pairs), result);
      });
      layer.releaseOutputs();
      return result;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts"
/*!****************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationRNN: () => (/* binding */ BackpropagationRNN)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationRNN = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationRNN() {
    _classCallCheck(this, BackpropagationRNN);
    return _callSuper(this, BackpropagationRNN, arguments);
  }
  _inherits(BackpropagationRNN, _AbstractBackPropagat);
  return _createClass(BackpropagationRNN, [{
    key: "propagate",
    value: function propagate(input, numberOfExamples, layer, sigma, isLastLayer) {
      var result = [];
      var dANext = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(layer.aCache[0].rows(), layer.aCache[0].cols()).allocate();
      try {
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.instance(function (_ref) {
          var setZeros = _ref.setZeros,
            add = _ref.add,
            dot = _ref.dot,
            transpose = _ref.transpose,
            subtract = _ref.subtract,
            multiply = _ref.multiply,
            setMax = _ref.setMax,
            setMin = _ref.setMin,
            oneMinus = _ref.oneMinus;
          var clip = function clip(gradient) {
            var lowerBounded = setMin(gradient, -5);
            var clipped = setMax(lowerBounded, 5);
            lowerBounded.destroy();
            gradient.replace(clipped);
          };
          setZeros(dANext);
          setZeros(layer.dWax);
          setZeros(layer.dWaa);
          setZeros(layer.dWya);
          setZeros(layer.dba);
          setZeros(layer.dby);
          for (var t = input.length - 1; t >= 0; --t) {
            if (!sigma || sigma[t] == null) {
              throw new Error("RNN backward is missing a target at timestep ".concat(t, "."));
            }
            var x = layer.xCache.length > 0 ? layer.xCache[t] : input[t];
            var dy = isLastLayer ? subtract(layer.yCache[t], sigma[t]) : sigma[t];
            var aT = transpose(layer.aCache[t + 1]);
            var dWyaInc = dot(dy, aT);
            var dWyaNext = add(layer.dWya, dWyaInc);
            layer.dWya.replace(dWyaNext);
            aT.destroy();
            dWyaInc.destroy();
            var dbyNext = add(layer.dby, dy);
            layer.dby.replace(dbyNext);
            var wyaT = transpose(layer.Wya);
            var fromOutput = dot(wyaT, dy);
            wyaT.destroy();
            if (isLastLayer) {
              dy.destroy();
            }
            var da = add(fromOutput, dANext);
            fromOutput.destroy();
            var aSquared = multiply(layer.aCache[t + 1], layer.aCache[t + 1]);
            var oneMinusASquared = oneMinus(aSquared);
            aSquared.destroy();
            var dtanh = multiply(da, oneMinusASquared);
            da.destroy();
            oneMinusASquared.destroy();
            var aPrevT = transpose(layer.aCache[t]);
            var dWaaInc = dot(dtanh, aPrevT);
            var dWaaNext = add(layer.dWaa, dWaaInc);
            layer.dWaa.replace(dWaaNext);
            aPrevT.destroy();
            dWaaInc.destroy();
            var xT = transpose(x);
            var dWaxInc = dot(dtanh, xT);
            var dWaxNext = add(layer.dWax, dWaxInc);
            layer.dWax.replace(dWaxNext);
            xT.destroy();
            dWaxInc.destroy();
            var dbaNext = add(layer.dba, dtanh);
            layer.dba.replace(dbaNext);
            var waxT = transpose(layer.Wax);
            result[t] = dot(waxT, dtanh);
            waxT.destroy();
            var waaT = transpose(layer.Waa);
            var daPrev = dot(waaT, dtanh);
            waaT.destroy();
            dtanh.destroy();
            dANext.replace(daPrev);
          }
          clip(layer.dWax);
          clip(layer.dWya);
          clip(layer.dWaa);
          clip(layer.dba);
          clip(layer.dby);
        });
      } finally {
        dANext.destroy();
        layer.releaseCaches();
      }
      return result;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationResidual.ts"
/*!*********************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationResidual.ts ***!
  \*********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationResidual: () => (/* binding */ BackpropagationResidual)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;
var BackpropagationResidual = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationResidual() {
    _classCallCheck(this, BackpropagationResidual);
    return _callSuper(this, BackpropagationResidual, arguments);
  }
  _inherits(BackpropagationResidual, _AbstractBackPropagat);
  return _createClass(BackpropagationResidual, [{
    key: "propagate",
    value: function propagate(_input, _numberOfExamples, layer, sigma, _isLastLayer) {
      if (!Array.isArray(sigma)) {
        throw new Error("ResidualAdd backward expected a sequence gradient.");
      }
      var sources = layer.getSources();
      var previous = sources.find(function (source) {
        return source === layer.previousLayer;
      });
      if (!previous) {
        throw new Error("ResidualAddLayer did not find the previous layer among its sources.");
      }

      // The network destroys the returned sequence. Both branches need their own copy.
      var returned = null;
      sources.forEach(function (source) {
        var copy = sigma.map(function (matrix) {
          return matrix.clone();
        });
        if (source === previous) {
          returned = copy;
          return;
        }
        source.extraSigma = copy;
      });
      layer.releaseOutputs();
      return returned;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Backpropagation/BackpropagationTokenLinear.ts"
/*!************************************************************************************!*\
  !*** ./src/typescript/Network/Layer/Backpropagation/BackpropagationTokenLinear.ts ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BackpropagationTokenLinear: () => (/* binding */ BackpropagationTokenLinear)
/* harmony export */ });
/* harmony import */ var _AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractBackpropagation */ "./src/typescript/Network/Layer/Backpropagation/AbstractBackpropagation.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;

var BackpropagationTokenLinear = /*#__PURE__*/function (_AbstractBackPropagat) {
  function BackpropagationTokenLinear() {
    _classCallCheck(this, BackpropagationTokenLinear);
    return _callSuper(this, BackpropagationTokenLinear, arguments);
  }
  _inherits(BackpropagationTokenLinear, _AbstractBackPropagat);
  return _createClass(BackpropagationTokenLinear, [{
    key: "propagate",
    value: function propagate(_input, _numberOfExamples, layer, sigma, _isLastLayer) {
      var steps = layer.xCache.length;
      if (steps === 0) {
        layer.releaseOutputs();
        return [];
      }
      if (!Array.isArray(sigma) || sigma.length !== steps) {
        throw new Error("TokenLinear backward received a gradient with a different length.");
      }
      var result = layer.xCache.map(function () {
        return new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(layer.getWidth(), 1).allocate();
      });
      var pairs = [];
      layer.xCache.forEach(function (token, index) {
        pairs.push(token, sigma[index]);
      });
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.usingNumbers([steps], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 1),
          count = _ref2[0];
        _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_token_linear_backward", [layer.W, layer.dW, layer.db, count].concat(pairs), result);
      });
      layer.releaseOutputs();
      return result;
    }
  }]);
}(_AbstractBackpropagation__WEBPACK_IMPORTED_MODULE_0__.AbstractBackPropagation);

/***/ },

/***/ "./src/typescript/Network/Layer/Concatenate.ts"
/*!*****************************************************!*\
  !*** ./src/typescript/Network/Layer/Concatenate.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConcatenateLayer: () => (/* binding */ ConcatenateLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var ConcatenateLayer = /*#__PURE__*/function (_AbstractLayer) {
  function ConcatenateLayer() {
    var _this;
    _classCallCheck(this, ConcatenateLayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, ConcatenateLayer, _toConsumableArray(args));
    _defineProperty(_this, "sources", []);
    _defineProperty(_this, "offsets", []);
    return _this;
  }
  _inherits(ConcatenateLayer, _AbstractLayer);
  return _createClass(ConcatenateLayer, [{
    key: "setSources",
    value: function setSources(sources) {
      this.sources = sources;
      return this;
    }
  }, {
    key: "getSources",
    value: function getSources() {
      return this.sources;
    }
  }, {
    key: "getSourceIndices",
    value: function getSourceIndices(layers) {
      return this.sources.map(function (source) {
        return layers.indexOf(source);
      });
    }
  }, {
    key: "setSize",
    value: function setSize(value) {
      this.setHeight(value);
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      var _this2 = this;
      if (this.sources.length === 0) {
        throw new Error("ConcatenateLayer requires setSources before configure.");
      }
      var offset = 0;
      this.offsets = [];
      this.sources.forEach(function (source) {
        var features = source.getOutputFeatureCount();
        if (features <= 0) {
          throw new Error("ConcatenateLayer source has no output features.");
        }
        _this2.offsets.push(offset);
        offset += features;
      });
      this.setHeight(offset);
    }
  }, {
    key: "getSourceOffset",
    value: function getSourceOffset(index) {
      return this.offsets[index];
    }
  }, {
    key: "forward",
    value: function forward(_input) {
      var _this3 = this;
      this.release(this.outputSequence);
      this.outputSequence = [];
      var sequences = this.sources.map(function (source) {
        return source.getOutputSequence();
      });
      var steps = sequences[0].length;
      sequences.forEach(function (sequence) {
        if (sequence.length !== steps) {
          throw new Error("ConcatenateLayer sources produced different sequence lengths.");
        }
      });
      if (steps === 0) {
        return this.outputSequence;
      }
      var width = this.getHeight();
      var flat = [];
      var _loop = function _loop(t) {
        _this3.outputSequence.push(new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(width, 1).allocate());
        sequences.forEach(function (sequence) {
          return flat.push(sequence[t]);
        });
      };
      for (var t = 0; t < steps; t += 1) {
        _loop(t);
      }
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([sequences.length, steps], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          partCount = _ref2[0],
          stepCount = _ref2[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_concat", [partCount, stepCount].concat(flat), _this3.outputSequence);
      });
      return this.outputSequence;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return 1;
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.getHeight();
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.concatenate;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(_learningRate) {}

    // Concatenated columns are copies. Backward reads the incoming gradient, not this sequence.
  }, {
    key: "releaseOutputs",
    value: function releaseOutputs() {
      this.release(this.outputSequence);
      this.outputSequence = [];
    }
  }, {
    key: "build",
    value: function build(_weights) {}
  }, {
    key: "release",
    value: function release(cache) {
      cache.forEach(function (matrix) {
        return matrix.destroy();
      });
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/Convolution.ts"
/*!*****************************************************!*\
  !*** ./src/typescript/Network/Layer/Convolution.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConvolutionLayer: () => (/* binding */ ConvolutionLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var ConvolutionLayer = /*#__PURE__*/function (_AbstractLayer) {
  function ConvolutionLayer() {
    var _this;
    _classCallCheck(this, ConvolutionLayer);
    _this = _callSuper(this, ConvolutionLayer);
    _defineProperty(_this, "filters", 8);
    _defineProperty(_this, "kernel", 3);
    _defineProperty(_this, "stride", 1);
    _defineProperty(_this, "padding", 0);
    _defineProperty(_this, "inputWidth", 0);
    _defineProperty(_this, "inputHeight", 0);
    _defineProperty(_this, "inputChannels", 0);
    var fresh = function fresh() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    };
    _this.W = fresh();
    _this.b = fresh();
    _this.A = fresh();
    _this.Z = fresh();
    _this.gW = fresh();
    _this.gb = fresh();
    _this.vW = fresh();
    _this.vb = fresh();
    _this.sW = fresh();
    _this.sb = fresh();
    _this.dW = fresh();
    _this.db = fresh();
    return _this;
  }
  _inherits(ConvolutionLayer, _AbstractLayer);
  return _createClass(ConvolutionLayer, [{
    key: "setFilters",
    value: function setFilters(value) {
      this.filters = value;
      return this;
    }
  }, {
    key: "setKernelSize",
    value: function setKernelSize(value) {
      this.kernel = value;
      return this;
    }
  }, {
    key: "setStride",
    value: function setStride(value) {
      this.stride = value;
      return this;
    }
  }, {
    key: "setPadding",
    value: function setPadding(value) {
      this.padding = value;
      return this;
    }
  }, {
    key: "setSize",
    value: function setSize(value) {
      return this.setFilters(value);
    }
  }, {
    key: "getFilters",
    value: function getFilters() {
      return this.filters;
    }
  }, {
    key: "getKernelSize",
    value: function getKernelSize() {
      return this.kernel;
    }
  }, {
    key: "getStride",
    value: function getStride() {
      return this.stride;
    }
  }, {
    key: "getPadding",
    value: function getPadding() {
      return this.padding;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return true;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.convolution;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.filters;
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return this.spatial(this.inputWidth);
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.spatial(this.inputHeight);
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return this.filters;
    }
  }, {
    key: "getOutputFeatureCount",
    value: function getOutputFeatureCount() {
      return this.getOutputWidth() * this.getOutputHeight() * this.getOutputDepth();
    }
  }, {
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(ConvolutionLayer, "transition", this, 3)([previousLayer]);
      if (previousLayer.is3D()) {
        this.inputWidth = previousLayer.getOutputWidth();
        this.inputHeight = previousLayer.getOutputHeight();
        this.inputChannels = previousLayer.getOutputDepth();
      } else {
        var features = previousLayer.is1D() ? previousLayer.getSize() : previousLayer.getOutputFeatureCount();
        this.readFlat(features);
      }
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      var _this2 = this;
      if (this.inputWidth === 0 || this.inputHeight === 0) {
        if (this.getWidth() > 0 && this.getHeight() > 0 && this.getDepth() > 0) {
          this.inputWidth = this.getWidth();
          this.inputHeight = this.getHeight();
          this.inputChannels = this.getDepth();
        } else {
          this.readFlat(this.getWidth());
        }
      }
      if (this.filters < 1 || this.kernel < 1 || this.stride < 1 || this.padding < 0) {
        throw new Error("ConvolutionLayer filters, kernel, and stride must be positive.");
      }
      if (this.getOutputWidth() < 1 || this.getOutputHeight() < 1) {
        throw new Error("ConvolutionLayer kernel does not fit the input. Reduce the kernel or add padding.");
      }
      var fanIn = this.patchSize();
      var fanOut = this.filters;
      this.W.resize(fanOut, fanIn);
      this.b.resize(fanOut, 1);
      this.gW.resize(fanOut, fanIn);
      this.gb.resize(fanOut, 1);
      this.vW.resize(fanOut, fanIn);
      this.vb.resize(fanOut, 1);
      this.sW.resize(fanOut, fanIn);
      this.sb.resize(fanOut, 1);
      this.dW.resize(fanOut, fanIn);
      this.db.resize(fanOut, 1);
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var setZeros = _ref.setZeros,
          setRandom = _ref.setRandom;
        setRandom(_this2.W, Math.sqrt(6) / fanIn);
        setZeros(_this2.b);
        setZeros(_this2.gW);
        setZeros(_this2.gb);
        setZeros(_this2.vW);
        setZeros(_this2.vb);
        setZeros(_this2.sW);
        setZeros(_this2.sb);
        setZeros(_this2.dW);
        setZeros(_this2.db);
      });
    }
  }, {
    key: "forward",
    value: function forward(input) {
      if (Array.isArray(input)) {
        throw new Error("ConvolutionLayer expects a batch matrix.");
      }
      this.assertInput(input);
      this.Z.destroy();
      this.A.destroy();
      var batch = input.cols();
      var packed = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(this.filters * this.outputSpatial(), batch).allocate();
      try {
        for (var offset = 0; offset < batch; offset += ConvolutionLayer.tile) {
          var count = Math.min(ConvolutionLayer.tile, batch - offset);
          var image = this.columns(input, offset, count);
          try {
            var tile = this.forwardTile(image);
            try {
              this.copyColumns(tile, packed, offset);
            } finally {
              tile.destroy();
            }
          } finally {
            image.destroy();
          }
        }
      } catch (error) {
        packed.destroy();
        throw error;
      }

      // The layer is linear, so the activation and the pre-activation are the same matrix.
      this.Z = packed;
      this.A = packed;
      return this.A;
    }
  }, {
    key: "backwardPass",
    value: function backwardPass(input, sigma, numberOfExamples, isLastLayer) {
      var _this3 = this;
      var batch = input.cols();
      var spatial = this.outputSpatial();
      if (sigma.cols() !== batch || sigma.rows() !== this.filters * spatial) {
        throw new Error("ConvolutionLayer gradient does not match the convolution output.");
      }
      var upstream = sigma;
      if (isLastLayer) {
        upstream = _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref2) {
          var subtract = _ref2.subtract;
          return subtract(_this3.A, sigma);
        });
      }
      var dInput = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(input.rows(), batch).allocate();
      var accW = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(this.filters, this.patchSize()).allocate();
      var accB = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(this.filters, 1).allocate();
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref3) {
        var setZeros = _ref3.setZeros;
        setZeros(dInput);
        setZeros(accW);
        setZeros(accB);
      });
      try {
        var _loop = function _loop() {
          var count = Math.min(ConvolutionLayer.tile, batch - offset);
          var image = _this3.columns(input, offset, count);
          var gradient = _this3.columns(upstream, offset, count);
          try {
            var part = _this3.backwardTile(image, gradient);
            try {
              var nextW = _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref6) {
                var add = _ref6.add;
                return add(accW, part.gradW);
              });
              accW.destroy();
              accW = nextW;
              var nextB = _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref7) {
                var add = _ref7.add;
                return add(accB, part.gradB);
              });
              accB.destroy();
              accB = nextB;
              _this3.copyColumns(part.dImage, dInput, offset);
            } finally {
              part.gradW.destroy();
              part.gradB.destroy();
              part.dImage.destroy();
            }
          } finally {
            image.destroy();
            gradient.destroy();
          }
        };
        for (var offset = 0; offset < batch; offset += ConvolutionLayer.tile) {
          _loop();
        }
        this.gW.replace(_Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref4) {
          var divide = _ref4.divide;
          return divide(accW, numberOfExamples);
        }));
        this.gb.replace(_Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref5) {
          var divide = _ref5.divide;
          return divide(accB, numberOfExamples);
        }));
      } catch (error) {
        accW.destroy();
        accB.destroy();
        dInput.destroy();
        throw error;
      } finally {
        if (upstream !== sigma) {
          upstream.destroy();
        }
      }
      return dInput;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      var _this4 = this;
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref8) {
        var pow = _ref8.pow,
          sum = _ref8.sum,
          clone = _ref8.clone;
        var powered = pow(clone(_this4.W), 2);
        var result = sum(powered);
        powered.destroy();
        return result;
      });
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(learningRate) {
      var _this5 = this;
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([learningRate, 2], function (_ref9) {
        var _ref0 = _slicedToArray(_ref9, 2),
          rate = _ref0[0],
          count = _ref0[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_sgd", [rate, count, _this5.W, _this5.gW, _this5.b, _this5.gb]);
      });
    }
  }, {
    key: "build",
    value: function build(weights) {
      if (!weights || !weights.W || !weights.b) {
        return;
      }
      this.W.destroy();
      this.b.destroy();
      this.W = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
      this.b = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.b.rows, weights.b.cols).allocate().set(weights.b.data);
    }
  }, {
    key: "spatial",
    value: function spatial(length) {
      return Math.floor((length + 2 * this.padding - this.kernel) / this.stride) + 1;
    }
  }, {
    key: "outputSpatial",
    value: function outputSpatial() {
      return this.getOutputHeight() * this.getOutputWidth();
    }
  }, {
    key: "patchSize",
    value: function patchSize() {
      return this.kernel * this.kernel * this.inputChannels;
    }
  }, {
    key: "readFlat",
    value: function readFlat(features) {
      var side = Math.round(Math.sqrt(features));
      if (side * side !== features || side < 1) {
        throw new Error("ConvolutionLayer cannot infer an image from ".concat(features, " features. Use dimensions [width, height, channels]."));
      }
      this.inputWidth = side;
      this.inputHeight = side;
      this.inputChannels = 1;
    }
  }, {
    key: "assertInput",
    value: function assertInput(input) {
      var expected = this.inputChannels * this.inputHeight * this.inputWidth;
      if (input.rows() !== expected) {
        throw new Error("ConvolutionLayer expected ".concat(expected, " features (").concat(this.inputWidth, "x").concat(this.inputHeight, "x").concat(this.inputChannels, ") and received ").concat(input.rows(), "."));
      }
    }
  }, {
    key: "columns",
    value: function columns(matrix, offset, count) {
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref1) {
        var block = _ref1.block;
        return block(matrix, 0, offset, matrix.rows(), count);
      });
    }
  }, {
    key: "copyColumns",
    value: function copyColumns(source, destination, offset) {
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([offset], function (_ref10) {
        var _ref11 = _slicedToArray(_ref10, 1),
          column = _ref11[0];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_copy_columns", [source, destination, column]);
      });
    }
  }, {
    key: "withShape",
    value: function withShape(values, fn) {
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers(values, fn);
    }
  }, {
    key: "im2col",
    value: function im2col(image, columns) {
      this.withShape([this.inputHeight, this.inputWidth, this.inputChannels, this.kernel, this.stride, this.padding], function (_ref12) {
        var _ref13 = _slicedToArray(_ref12, 6),
          height = _ref13[0],
          width = _ref13[1],
          channels = _ref13[2],
          kernel = _ref13[3],
          stride = _ref13[4],
          padding = _ref13[5];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_im2col", [image, height, width, channels, kernel, stride, padding, columns]);
      });
    }
  }, {
    key: "col2im",
    value: function col2im(columns, image) {
      this.withShape([this.inputHeight, this.inputWidth, this.inputChannels, this.kernel, this.stride, this.padding], function (_ref14) {
        var _ref15 = _slicedToArray(_ref14, 6),
          height = _ref15[0],
          width = _ref15[1],
          channels = _ref15[2],
          kernel = _ref15[3],
          stride = _ref15[4],
          padding = _ref15[5];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_col2im", [columns, height, width, channels, kernel, stride, padding, image]);
      });
    }
  }, {
    key: "pack",
    value: function pack(patches, packed, spatial) {
      this.withShape([spatial], function (_ref16) {
        var _ref17 = _slicedToArray(_ref16, 1),
          count = _ref17[0];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_conv_pack", [patches, count, packed]);
      });
    }
  }, {
    key: "unpack",
    value: function unpack(packed, patches, spatial) {
      this.withShape([spatial], function (_ref18) {
        var _ref19 = _slicedToArray(_ref18, 1),
          count = _ref19[0];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_conv_unpack", [packed, count, patches]);
      });
    }
  }, {
    key: "forwardTile",
    value: function forwardTile(image) {
      var _this6 = this;
      var count = image.cols();
      var spatial = this.outputSpatial();
      var columns = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(this.patchSize(), count * spatial).allocate();
      try {
        this.im2col(image, columns);
        var patches = _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref20) {
          var forwardPropagation = _ref20.forwardPropagation;
          return forwardPropagation(columns, _this6.W, _this6.b);
        });
        try {
          var packed = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(this.filters * spatial, count).allocate();
          this.pack(patches, packed, spatial);
          return packed;
        } finally {
          patches.destroy();
        }
      } finally {
        columns.destroy();
      }
    }
  }, {
    key: "backwardTile",
    value: function backwardTile(image, gradient) {
      var _this7 = this;
      var count = image.cols();
      var spatial = this.outputSpatial();
      var columns = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(this.patchSize(), count * spatial).allocate();
      var patches = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(this.filters, count * spatial).allocate();
      try {
        this.im2col(image, columns);
        this.unpack(gradient, patches, spatial);
        var gradW = _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref21) {
          var dot = _ref21.dot,
            transpose = _ref21.transpose;
          var columnsT = transpose(columns);
          var product = dot(patches, columnsT);
          columnsT.destroy();
          return product;
        });
        var gradB = _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref22) {
          var rowwiseSum = _ref22.rowwiseSum;
          return rowwiseSum(patches);
        });
        var spread = _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref23) {
          var dot = _ref23.dot,
            transpose = _ref23.transpose;
          var weightT = transpose(_this7.W);
          var product = dot(weightT, patches);
          weightT.destroy();
          return product;
        });
        var dImage = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(image.rows(), count).allocate();
        try {
          this.col2im(spread, dImage);
        } catch (error) {
          dImage.destroy();
          gradW.destroy();
          gradB.destroy();
          throw error;
        } finally {
          spread.destroy();
        }
        return {
          gradW: gradW,
          gradB: gradB,
          dImage: dImage
        };
      } finally {
        columns.destroy();
        patches.destroy();
      }
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);
// The full MNIST matrix does not fit in one im2col buffer.
_defineProperty(ConvolutionLayer, "tile", 128);


/***/ },

/***/ "./src/typescript/Network/Layer/Dense.ts"
/*!***********************************************!*\
  !*** ./src/typescript/Network/Layer/Dense.ts ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DenseLayer: () => (/* binding */ DenseLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer1D */ "./src/typescript/Network/Layer/AbstractLayer1D.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;


var DenseLayer = /*#__PURE__*/function (_AbstractLayer1D) {
  function DenseLayer() {
    _classCallCheck(this, DenseLayer);
    return _callSuper(this, DenseLayer, arguments);
  }
  _inherits(DenseLayer, _AbstractLayer1D);
  return _createClass(DenseLayer, [{
    key: "activation",
    value: function activation(Z) {
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var softmax = _ref.softmax,
          clone = _ref.clone;
        return softmax(clone(Z));
      });
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.dense;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "build",
    value: function build(weights) {
      if (!weights || !weights.W || !weights.b) {
        return;
      }
      this.W.destroy();
      this.b.destroy();
      this.W = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
      this.b = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.b.rows, weights.b.cols).allocate().set(weights.b.data);
    }
  }]);
}(_AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer1D);


/***/ },

/***/ "./src/typescript/Network/Layer/Embedding.ts"
/*!***************************************************!*\
  !*** ./src/typescript/Network/Layer/Embedding.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EmbeddingLayer: () => (/* binding */ EmbeddingLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var EmbeddingLayer = /*#__PURE__*/function (_AbstractLayer) {
  function EmbeddingLayer() {
    var _this;
    _classCallCheck(this, EmbeddingLayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, EmbeddingLayer, _toConsumableArray(args));
    _defineProperty(_this, "W", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dW", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    return _this;
  }
  _inherits(EmbeddingLayer, _AbstractLayer);
  return _createClass(EmbeddingLayer, [{
    key: "setSize",
    value: function setSize(value) {
      this.setHeight(value);
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      var _this2 = this;
      if (this.getHeight() <= 0 || this.getWidth() <= 0) {
        throw new Error("EmbeddingLayer requires setSize(embeddingDim) and a vocabulary width.");
      }
      this.W.resize(this.getHeight(), this.getWidth());
      this.dW.resize(this.getHeight(), this.getWidth());
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var setRandom = _ref.setRandom,
          setZeros = _ref.setZeros;
        setRandom(_this2.W, 0.05);
        setZeros(_this2.dW);
      });
    }
  }, {
    key: "forward",
    value: function forward(input) {
      var _this3 = this;
      this.release(this.outputSequence);
      this.outputSequence = input.map(function () {
        return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(_this3.getHeight(), 1).allocate();
      });
      if (input.length === 0) {
        return this.outputSequence;
      }
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([input.length], function (_ref2) {
        var _ref3 = _slicedToArray(_ref2, 1),
          count = _ref3[0];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_embedding_forward", [_this3.W, count].concat(_toConsumableArray(input)), _this3.outputSequence);
      });
      return this.outputSequence;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return this.getWidth();
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.getHeight();
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.embedding;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(learningRate) {
      var _this4 = this;
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([learningRate, 1], function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          rate = _ref5[0],
          count = _ref5[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_sgd", [rate, count, _this4.W, _this4.dW]);
      });
    }

    // The sequence is only needed until this layer's backward finishes.
  }, {
    key: "releaseOutputs",
    value: function releaseOutputs() {
      this.release(this.outputSequence);
      this.outputSequence = [];
    }
  }, {
    key: "build",
    value: function build(weights) {
      if (!weights || !weights.W) {
        return;
      }
      this.W.destroy();
      this.W = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
    }
  }, {
    key: "release",
    value: function release(cache) {
      cache.forEach(function (matrix) {
        return matrix.destroy();
      });
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/GELU.ts"
/*!**********************************************!*\
  !*** ./src/typescript/Network/Layer/GELU.ts ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GELULayer: () => (/* binding */ GELULayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var GELULayer = /*#__PURE__*/function (_AbstractLayer) {
  function GELULayer() {
    var _this;
    _classCallCheck(this, GELULayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, GELULayer, _toConsumableArray(args));
    _defineProperty(_this, "xCache", []);
    return _this;
  }
  _inherits(GELULayer, _AbstractLayer);
  return _createClass(GELULayer, [{
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(GELULayer, "transition", this, 3)([previousLayer]);
      var features = previousLayer.getOutputFeatureCount();
      this.setWidth(features);
      this.setHeight(features);
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      if (this.getHeight() <= 0) {
        throw new Error("GELULayer requires a sequence with features.");
      }
    }
  }, {
    key: "forward",
    value: function forward(input) {
      var _this2 = this;
      this.releaseOutputs();
      this.xCache = input.slice();
      this.outputSequence = input.map(function () {
        return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(_this2.getHeight(), 1).allocate();
      });
      if (input.length === 0) {
        return this.outputSequence;
      }
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([input.length], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 1),
          count = _ref2[0];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_gelu_forward", [count].concat(_toConsumableArray(input)), _this2.outputSequence);
      });
      return this.outputSequence;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return 1;
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.getHeight();
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.gelu;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(_learningRate) {}
  }, {
    key: "releaseOutputs",
    value: function releaseOutputs() {
      this.outputSequence.forEach(function (matrix) {
        return matrix.destroy();
      });
      this.outputSequence = [];
      this.xCache = [];
    }
  }, {
    key: "build",
    value: function build(_weights) {}
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/LSTM.ts"
/*!**********************************************!*\
  !*** ./src/typescript/Network/Layer/LSTM.ts ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LSTMLayer: () => (/* binding */ LSTMLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var LSTMLayer = /*#__PURE__*/function (_AbstractLayer) {
  function LSTMLayer() {
    var _this;
    _classCallCheck(this, LSTMLayer);
    _this = _callSuper(this, LSTMLayer);
    _defineProperty(_this, "aCache", []);
    _defineProperty(_this, "cCache", []);
    _defineProperty(_this, "fCache", []);
    _defineProperty(_this, "iCache", []);
    _defineProperty(_this, "gCache", []);
    _defineProperty(_this, "oCache", []);
    _defineProperty(_this, "tanhCCache", []);
    _defineProperty(_this, "yCache", []);
    _defineProperty(_this, "xCache", []);
    _defineProperty(_this, "returnHidden", false);
    var fresh = function fresh() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    };
    _this.Wfx = fresh();
    _this.Wfa = fresh();
    _this.bf = fresh();
    _this.Wix = fresh();
    _this.Wia = fresh();
    _this.bi = fresh();
    _this.Wcx = fresh();
    _this.Wca = fresh();
    _this.bc = fresh();
    _this.Wox = fresh();
    _this.Woa = fresh();
    _this.bo = fresh();
    _this.Wya = fresh();
    _this.by = fresh();
    _this.dWfx = fresh();
    _this.dWfa = fresh();
    _this.dbf = fresh();
    _this.dWix = fresh();
    _this.dWia = fresh();
    _this.dbi = fresh();
    _this.dWcx = fresh();
    _this.dWca = fresh();
    _this.dbc = fresh();
    _this.dWox = fresh();
    _this.dWoa = fresh();
    _this.dbo = fresh();
    _this.dWya = fresh();
    _this.dby = fresh();
    return _this;
  }
  _inherits(LSTMLayer, _AbstractLayer);
  return _createClass(LSTMLayer, [{
    key: "configure",
    value: function configure() {
      var _this2 = this;
      var hidden = this.getHeight();
      var input = this.getWidth();
      var resize = function resize(parameter, gradient, rows, cols) {
        parameter.resize(rows, cols);
        gradient.resize(rows, cols);
      };
      resize(this.Wfx, this.dWfx, hidden, input);
      resize(this.Wfa, this.dWfa, hidden, hidden);
      resize(this.bf, this.dbf, hidden, 1);
      resize(this.Wix, this.dWix, hidden, input);
      resize(this.Wia, this.dWia, hidden, hidden);
      resize(this.bi, this.dbi, hidden, 1);
      resize(this.Wcx, this.dWcx, hidden, input);
      resize(this.Wca, this.dWca, hidden, hidden);
      resize(this.bc, this.dbc, hidden, 1);
      resize(this.Wox, this.dWox, hidden, input);
      resize(this.Woa, this.dWoa, hidden, hidden);
      resize(this.bo, this.dbo, hidden, 1);
      resize(this.Wya, this.dWya, input, hidden);
      resize(this.by, this.dby, input, 1);
      var scale = Math.sqrt(2 / hidden);
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var setZeros = _ref.setZeros,
          setRandom = _ref.setRandom;
        var initWeight = function initWeight(parameter, gradient) {
          setZeros(gradient);
          setRandom(parameter, scale);
        };
        var initBias = function initBias(parameter, gradient) {
          setZeros(parameter);
          setZeros(gradient);
        };
        initWeight(_this2.Wfx, _this2.dWfx);
        initWeight(_this2.Wfa, _this2.dWfa);
        initBias(_this2.bf, _this2.dbf);
        initWeight(_this2.Wix, _this2.dWix);
        initWeight(_this2.Wia, _this2.dWia);
        initBias(_this2.bi, _this2.dbi);
        initWeight(_this2.Wcx, _this2.dWcx);
        initWeight(_this2.Wca, _this2.dWca);
        initBias(_this2.bc, _this2.dbc);
        initWeight(_this2.Wox, _this2.dWox);
        initWeight(_this2.Woa, _this2.dWoa);
        initBias(_this2.bo, _this2.dbo);
        initWeight(_this2.Wya, _this2.dWya);
        initBias(_this2.by, _this2.dby);
      });

      // An open forget gate at the start lets the cell carry state before the weights have learned to.
      this.bf.set(new Array(hidden).fill(1));
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is2D",
    value: function is2D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "forward",
    value: function forward(input) {
      var _this3 = this;
      this.releaseCaches();
      this.xCache = input;
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (ops) {
        _this3.aCache[0] = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(_this3.getHeight(), 1).allocate();
        _this3.cCache[0] = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(_this3.getHeight(), 1).allocate();
        ops.setZeros(_this3.aCache[0]);
        ops.setZeros(_this3.cCache[0]);
        for (var t = 0; t < input.length; t++) {
          var step = _this3.computeStep(ops, input[t], _this3.aCache[t], _this3.cCache[t]);
          _this3.fCache[t] = step.f;
          _this3.iCache[t] = step.i;
          _this3.gCache[t] = step.g;
          _this3.oCache[t] = step.o;
          _this3.tanhCCache[t] = step.tanhC;
          _this3.cCache[t + 1] = step.c;
          _this3.aCache[t + 1] = step.a;
          if (!_this3.returnHidden && step.y) {
            _this3.yCache[t] = step.y;
          } else if (step.y) {
            step.y.destroy();
          }
        }
      });
      this.outputSequence = this.returnHidden ? this.aCache.slice(1) : this.yCache;
      return this.outputSequence;
    }

    // Single step used by sampling. The caller owns x, aPrev and cPrev.
  }, {
    key: "predict",
    value: function predict(x, aPrev, cPrev) {
      var _this4 = this;
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (ops) {
        var step = _this4.computeStep(ops, x, aPrev, cPrev);
        var probabilities = step.y ? Array.from(step.y.get()) : [];
        if (step.y) {
          step.y.destroy();
        }
        step.f.destroy();
        step.i.destroy();
        step.g.destroy();
        step.o.destroy();
        step.tanhC.destroy();
        return {
          probabilities: probabilities,
          a: step.a,
          c: step.c
        };
      });
    }
  }, {
    key: "activation",
    value: function activation(m) {
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref2) {
        var tanh = _ref2.tanh;
        return tanh(m);
      });
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.lstm;
    }
  }, {
    key: "derivative",
    value: function derivative(sigma) {
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref3) {
        var tanhDerivative = _ref3.tanhDerivative;
        return tanhDerivative(sigma);
      });
    }
  }, {
    key: "setSize",
    value: function setSize(value) {
      this.setHeight(value);
      return this;
    }
  }, {
    key: "setReturnHidden",
    value: function setReturnHidden(value) {
      this.returnHidden = value;
      return this;
    }
  }, {
    key: "returnsHiddenState",
    value: function returnsHiddenState() {
      return this.returnHidden;
    }
  }, {
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(LSTMLayer, "transition", this, 3)([previousLayer]);
      this.setWidth(previousLayer.getOutputFeatureCount());
      return this;
    }
  }, {
    key: "getOutputFeatureCount",
    value: function getOutputFeatureCount() {
      return this.returnHidden ? this.getHeight() : this.getWidth();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      throw new Error("Method not implemented.");
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      throw new Error("Method not implemented.");
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      throw new Error("Method not implemented.");
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0.0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(learningRate) {
      var pairs = [this.Wfx, this.dWfx, this.Wfa, this.dWfa, this.bf, this.dbf, this.Wix, this.dWix, this.Wia, this.dWia, this.bi, this.dbi, this.Wcx, this.dWcx, this.Wca, this.dWca, this.bc, this.dbc, this.Wox, this.dWox, this.Woa, this.dWoa, this.bo, this.dbo];
      if (!this.returnHidden) {
        pairs.push(this.Wya, this.dWya, this.by, this.dby);
      }
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([learningRate, pairs.length / 2], function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          rate = _ref5[0],
          count = _ref5[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_sgd", [rate, count].concat(pairs));
      });
    }
  }, {
    key: "computeStep",
    value: function computeStep(ops, x, aPrev, cPrev) {
      var hidden = this.getHeight();
      var column = function column() {
        return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(hidden, 1).allocate();
      };
      var f = column();
      var i = column();
      var g = column();
      var o = column();
      var c = column();
      var a = column();
      var tanhC = column();
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_lstm_forward", [x, aPrev, cPrev, this.Wfx, this.Wfa, this.bf, this.Wix, this.Wia, this.bi, this.Wcx, this.Wca, this.bc, this.Wox, this.Woa, this.bo], [f, i, g, o, c, a, tanhC]);
      var y = null;
      if (!this.returnHidden) {
        var dot = ops.dot,
          add = ops.add,
          softmax = ops.softmax;
        var projected = dot(this.Wya, a);
        var logits = add(projected, this.by);
        projected.destroy();
        y = softmax(logits);
      }
      return {
        a: a,
        c: c,
        y: y,
        f: f,
        i: i,
        g: g,
        o: o,
        tanhC: tanhC
      };
    }

    // Drops the sequence kept for backward. xCache is only a reference to the caller input.
  }, {
    key: "releaseCaches",
    value: function releaseCaches() {
      this.aCache = this.release(this.aCache);
      this.cCache = this.release(this.cCache);
      this.fCache = this.release(this.fCache);
      this.iCache = this.release(this.iCache);
      this.gCache = this.release(this.gCache);
      this.oCache = this.release(this.oCache);
      this.tanhCCache = this.release(this.tanhCCache);
      this.yCache = this.release(this.yCache);
      this.outputSequence = [];
      this.xCache = [];
    }
  }, {
    key: "release",
    value: function release(cache) {
      cache.forEach(function (matrix) {
        return matrix.destroy();
      });
      return [];
    }
  }, {
    key: "sample",
    value: function sample(inputDataset) {
      var maxSize = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 50;
      var chars = inputDataset.getChars();
      var vocabSize = inputDataset.getCharsLength();
      var newlineIndex = chars.indexOf("\n");
      var hidden = this.getHeight();
      var x = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(vocabSize, 1).allocate();
      var start = new Array(vocabSize).fill(0);
      if (newlineIndex >= 0) {
        start[newlineIndex] = 1;
      }
      x.set(start);
      var a = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(hidden, 1).allocate();
      var c = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(hidden, 1).allocate();
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref6) {
        var setZeros = _ref6.setZeros;
        setZeros(a);
        setZeros(c);
      });
      var generated = "";
      try {
        for (var count = 0; count < maxSize; count++) {
          var step = this.predict(x, a, c);
          if (a !== step.a) {
            a.destroy();
          }
          if (c !== step.c) {
            c.destroy();
          }
          a = step.a;
          c = step.c;
          var index = this.chooseIndex(step.probabilities);
          var _char = chars[index];
          if (_char === "\n") {
            break;
          }
          generated += _char;
          var next = new Array(vocabSize).fill(0);
          next[index] = 1;
          x.set(next);
        }
      } finally {
        x.destroy();
        a.destroy();
        c.destroy();
      }
      return generated;
    }
  }, {
    key: "chooseIndex",
    value: function chooseIndex(probabilities) {
      var total = 0;
      for (var i = 0; i < probabilities.length; i++) {
        if (probabilities[i] > 0) {
          total += probabilities[i];
        }
      }
      if (total <= 0) {
        return 0;
      }
      var remaining = Math.random() * total;
      for (var _i = 0; _i < probabilities.length; _i++) {
        if (probabilities[_i] > 0) {
          remaining -= probabilities[_i];
          if (remaining <= 0) {
            return _i;
          }
        }
      }
      return probabilities.length - 1;
    }
  }, {
    key: "build",
    value: function build(weights) {
      var _this5 = this;
      if (!weights) {
        return;
      }
      var assign = function assign(key) {
        var spec = weights[key];
        if (!spec) {
          return;
        }
        if (_this5[key]) {
          _this5[key].destroy();
        }
        _this5[key] = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(spec.rows, spec.cols).allocate().set(spec.data);
      };
      ["Wfx", "Wfa", "bf", "Wix", "Wia", "bi", "Wcx", "Wca", "bc", "Wox", "Woa", "bo", "Wya", "by"].forEach(assign);
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/LastToken.ts"
/*!***************************************************!*\
  !*** ./src/typescript/Network/Layer/LastToken.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LastTokenLayer: () => (/* binding */ LastTokenLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var LastTokenLayer = /*#__PURE__*/function (_AbstractLayer) {
  function LastTokenLayer() {
    var _this;
    _classCallCheck(this, LastTokenLayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, LastTokenLayer, _toConsumableArray(args));
    _defineProperty(_this, "A", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "steps", 0);
    return _this;
  }
  _inherits(LastTokenLayer, _AbstractLayer);
  return _createClass(LastTokenLayer, [{
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(LastTokenLayer, "transition", this, 3)([previousLayer]);
      var features = previousLayer.getOutputFeatureCount();
      this.setWidth(features);
      this.setHeight(features);
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      if (this.getHeight() <= 0) {
        throw new Error("LastTokenLayer requires a sequence with features.");
      }
    }

    // Dense reads previousLayer.A. The copy stays after the sequence buffer is released.
  }, {
    key: "forward",
    value: function forward(input) {
      if (input.length === 0) {
        throw new Error("LastTokenLayer received an empty sequence.");
      }
      this.releaseOutputs();
      this.steps = input.length;
      this.A = input[input.length - 1].clone();
      return this.A;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return true;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return 1;
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.getHeight();
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.last;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(_learningRate) {}
  }, {
    key: "releaseOutputs",
    value: function releaseOutputs() {
      this.A.destroy();
      this.steps = 0;
    }
  }, {
    key: "build",
    value: function build(_weights) {}
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/LayerNorm.ts"
/*!***************************************************!*\
  !*** ./src/typescript/Network/Layer/LayerNorm.ts ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LayerNormLayer: () => (/* binding */ LayerNormLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var LayerNormLayer = /*#__PURE__*/function (_AbstractLayer) {
  function LayerNormLayer() {
    var _this;
    _classCallCheck(this, LayerNormLayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, LayerNormLayer, _toConsumableArray(args));
    _defineProperty(_this, "gamma", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "beta", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dGamma", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dBeta", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "xCache", []);
    _defineProperty(_this, "eps", 1e-5);
    return _this;
  }
  _inherits(LayerNormLayer, _AbstractLayer);
  return _createClass(LayerNormLayer, [{
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(LayerNormLayer, "transition", this, 3)([previousLayer]);
      var features = previousLayer.getOutputFeatureCount();
      this.setWidth(features);
      this.setHeight(features);
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      var _this2 = this;
      var features = this.getHeight();
      if (features <= 0) {
        throw new Error("LayerNormLayer requires a sequence with features.");
      }
      this.gamma.resize(features, 1);
      this.beta.resize(features, 1);
      this.dGamma.resize(features, 1);
      this.dBeta.resize(features, 1);
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([1, 1], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          one = _ref2[0],
          count = _ref2[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_fill", [one, count, _this2.gamma]);
      });
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref3) {
        var setZeros = _ref3.setZeros;
        setZeros(_this2.beta);
        setZeros(_this2.dGamma);
        setZeros(_this2.dBeta);
      });
    }
  }, {
    key: "getEps",
    value: function getEps() {
      return this.eps;
    }
  }, {
    key: "forward",
    value: function forward(input) {
      var _this3 = this;
      this.releaseOutputs();
      this.xCache = input.slice();
      this.outputSequence = input.map(function () {
        return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(_this3.getHeight(), 1).allocate();
      });
      if (input.length === 0) {
        return this.outputSequence;
      }
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([input.length, this.eps], function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          count = _ref5[0],
          eps = _ref5[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_layernorm_forward", [_this3.gamma, _this3.beta, eps, count].concat(_toConsumableArray(input)), _this3.outputSequence);
      });
      return this.outputSequence;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return 1;
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.getHeight();
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.layernorm;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(learningRate) {
      var _this4 = this;
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([learningRate, 2], function (_ref6) {
        var _ref7 = _slicedToArray(_ref6, 2),
          rate = _ref7[0],
          count = _ref7[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_sgd", [rate, count, _this4.gamma, _this4.dGamma, _this4.beta, _this4.dBeta]);
      });
    }

    // xCache points at the previous sequence. Only this layer's columns are owned.
  }, {
    key: "releaseOutputs",
    value: function releaseOutputs() {
      this.outputSequence.forEach(function (matrix) {
        return matrix.destroy();
      });
      this.outputSequence = [];
      this.xCache = [];
    }
  }, {
    key: "build",
    value: function build(weights) {
      if (!weights || !weights.gamma || !weights.beta) {
        return;
      }
      this.gamma.destroy();
      this.beta.destroy();
      this.gamma = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.gamma.rows, weights.gamma.cols).allocate().set(weights.gamma.data);
      this.beta = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.beta.rows, weights.beta.cols).allocate().set(weights.beta.data);
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/Logistic.ts"
/*!**************************************************!*\
  !*** ./src/typescript/Network/Layer/Logistic.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LogisticLayer: () => (/* binding */ LogisticLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer1D */ "./src/typescript/Network/Layer/AbstractLayer1D.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;


var LogisticLayer = /*#__PURE__*/function (_AbstractLayer1D) {
  function LogisticLayer() {
    _classCallCheck(this, LogisticLayer);
    return _callSuper(this, LogisticLayer, arguments);
  }
  _inherits(LogisticLayer, _AbstractLayer1D);
  return _createClass(LogisticLayer, [{
    key: "activation",
    value: function activation(m) {
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var logistic = _ref.logistic;
        return logistic(m);
      });
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.logistic;
    }
  }, {
    key: "derivative",
    value: function derivative(preActivation) {
      var result = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(preActivation.rows(), preActivation.cols()).allocate();
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_logistic_backward_propagation", [preActivation, result]);
      return result;
    }
  }]);
}(_AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer1D);


/***/ },

/***/ "./src/typescript/Network/Layer/MultiHeadAttention.ts"
/*!************************************************************!*\
  !*** ./src/typescript/Network/Layer/MultiHeadAttention.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MultiHeadAttentionLayer: () => (/* binding */ MultiHeadAttentionLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var MultiHeadAttentionLayer = /*#__PURE__*/function (_AbstractLayer) {
  function MultiHeadAttentionLayer() {
    var _this;
    _classCallCheck(this, MultiHeadAttentionLayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, MultiHeadAttentionLayer, _toConsumableArray(args));
    _defineProperty(_this, "heads", 0);
    _defineProperty(_this, "Wq", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "bq", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "Wk", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "bk", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "Wv", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "bv", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "Wo", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "bo", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dWq", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dbq", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dWk", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dbk", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dWv", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dbv", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dWo", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dbo", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "xCache", []);
    return _this;
  }
  _inherits(MultiHeadAttentionLayer, _AbstractLayer);
  return _createClass(MultiHeadAttentionLayer, [{
    key: "setHeads",
    value: function setHeads(value) {
      this.heads = value;
      return this;
    }
  }, {
    key: "getHeads",
    value: function getHeads() {
      return this.heads;
    }
  }, {
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(MultiHeadAttentionLayer, "transition", this, 3)([previousLayer]);
      var features = previousLayer.getOutputFeatureCount();
      this.setWidth(features);
      this.setHeight(features);
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      var _this2 = this;
      var features = this.getHeight();
      if (features <= 0) {
        throw new Error("MultiHeadAttentionLayer requires a sequence with features.");
      }
      if (this.heads <= 0 || features % this.heads !== 0) {
        throw new Error("MultiHeadAttentionLayer heads must divide the model width.");
      }
      var matrices = [this.Wq, this.Wk, this.Wv, this.Wo, this.dWq, this.dWk, this.dWv, this.dWo];
      matrices.forEach(function (matrix) {
        return matrix.resize(features, features);
      });
      var vectors = [this.bq, this.bk, this.bv, this.bo, this.dbq, this.dbk, this.dbv, this.dbo];
      vectors.forEach(function (matrix) {
        return matrix.resize(features, 1);
      });
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var setRandom = _ref.setRandom,
          setZeros = _ref.setZeros;
        setRandom(_this2.Wq, 0.02);
        setRandom(_this2.Wk, 0.02);
        setRandom(_this2.Wv, 0.02);
        setRandom(_this2.Wo, 0.02);
        vectors.forEach(function (matrix) {
          return setZeros(matrix);
        });
        setZeros(_this2.dWq);
        setZeros(_this2.dWk);
        setZeros(_this2.dWv);
        setZeros(_this2.dWo);
      });
    }
  }, {
    key: "forward",
    value: function forward(input) {
      var _this3 = this;
      this.releaseOutputs();
      this.xCache = input.slice();
      this.outputSequence = input.map(function () {
        return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(_this3.getHeight(), 1).allocate();
      });
      if (input.length === 0) {
        return this.outputSequence;
      }
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([this.heads, input.length], function (_ref2) {
        var _ref3 = _slicedToArray(_ref2, 2),
          heads = _ref3[0],
          count = _ref3[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_mha_forward", [_this3.Wq, _this3.bq, _this3.Wk, _this3.bk, _this3.Wv, _this3.bv, _this3.Wo, _this3.bo, heads, count].concat(_toConsumableArray(input)), _this3.outputSequence);
      });
      return this.outputSequence;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return 1;
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.getHeight();
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.multihead;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(learningRate) {
      var _this4 = this;
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([learningRate, 8], function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          rate = _ref5[0],
          count = _ref5[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_sgd", [rate, count, _this4.Wq, _this4.dWq, _this4.bq, _this4.dbq, _this4.Wk, _this4.dWk, _this4.bk, _this4.dbk, _this4.Wv, _this4.dWv, _this4.bv, _this4.dbv, _this4.Wo, _this4.dWo, _this4.bo, _this4.dbo]);
      });
    }
  }, {
    key: "releaseOutputs",
    value: function releaseOutputs() {
      this.outputSequence.forEach(function (matrix) {
        return matrix.destroy();
      });
      this.outputSequence = [];
      this.xCache = [];
    }
  }, {
    key: "build",
    value: function build(weights) {
      if (!weights || !weights.Wq || !weights.Wo) {
        return;
      }
      var load = function load(name) {
        var encoded = weights[name];
        return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(encoded.rows, encoded.cols).allocate().set(encoded.data);
      };
      this.Wq.destroy();
      this.bq.destroy();
      this.Wk.destroy();
      this.bk.destroy();
      this.Wv.destroy();
      this.bv.destroy();
      this.Wo.destroy();
      this.Wq = load("Wq");
      this.bq = load("bq");
      this.Wk = load("Wk");
      this.bk = load("bk");
      this.Wv = load("Wv");
      this.bv = load("bv");
      this.Wo = load("Wo");
      if (weights.bo) {
        this.bo.destroy();
        this.bo = load("bo");
      }
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/Purelin.ts"
/*!*************************************************!*\
  !*** ./src/typescript/Network/Layer/Purelin.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PurelinLayer: () => (/* binding */ PurelinLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer1D */ "./src/typescript/Network/Layer/AbstractLayer1D.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;


var PurelinLayer = /*#__PURE__*/function (_AbstractLayer1D) {
  function PurelinLayer() {
    _classCallCheck(this, PurelinLayer);
    return _callSuper(this, PurelinLayer, arguments);
  }
  _inherits(PurelinLayer, _AbstractLayer1D);
  return _createClass(PurelinLayer, [{
    key: "activation",
    value: function activation(m) {
      return m;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.purelin;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      var ones = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(delta.rows(), delta.cols()).allocate();
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([1, 1], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 2),
          value = _ref2[0],
          count = _ref2[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_fill", [value, count, ones]);
      });
      return ones;
    }
  }]);
}(_AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer1D);


/***/ },

/***/ "./src/typescript/Network/Layer/RNN.ts"
/*!*********************************************!*\
  !*** ./src/typescript/Network/Layer/RNN.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RNNLayer: () => (/* binding */ RNNLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var RNNLayer = /*#__PURE__*/function (_AbstractLayer) {
  function RNNLayer() {
    var _this;
    _classCallCheck(this, RNNLayer);
    _this = _callSuper(this, RNNLayer);
    _defineProperty(_this, "aCache", []);
    _defineProperty(_this, "yCache", []);
    _defineProperty(_this, "xCache", []);
    _this.Wax = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    _this.Waa = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    _this.Wya = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    _this.ba = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    _this.by = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    _this.dWax = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    _this.dWaa = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    _this.dWya = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    _this.dba = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    _this.dby = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D();
    return _this;
  }
  _inherits(RNNLayer, _AbstractLayer);
  return _createClass(RNNLayer, [{
    key: "configure",
    value: function configure() {
      var _this2 = this;
      this.Wax.resize(this.getHeight(), this.getWidth());
      this.dWax.resize(this.getHeight(), this.getWidth());
      this.Waa.resize(this.getHeight(), this.getHeight());
      this.dWaa.resize(this.getHeight(), this.getHeight());
      this.Wya.resize(this.getWidth(), this.getHeight());
      this.dWya.resize(this.getWidth(), this.getHeight());
      this.ba.resize(this.getHeight(), 1);
      this.dba.resize(this.getHeight(), 1);
      this.by.resize(this.getWidth(), 1);
      this.dby.resize(this.getWidth(), 1);
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var setZeros = _ref.setZeros,
          setRandom = _ref.setRandom;
        setZeros(_this2.dWax);
        setRandom(_this2.Wax, Math.sqrt(2 / _this2.getHeight()));
        setRandom(_this2.Waa, Math.sqrt(2 / _this2.getHeight()));
        setRandom(_this2.Wya, Math.sqrt(2 / _this2.getHeight()));
        setZeros(_this2.ba);
        setZeros(_this2.by);
        setZeros(_this2.dba);
        setZeros(_this2.dby);
      });
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is2D",
    value: function is2D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(RNNLayer, "transition", this, 3)([previousLayer]);
      this.setWidth(previousLayer.getOutputFeatureCount());
      return this;
    }

    // The published sequence is the softmax over the input width, not the hidden state.
  }, {
    key: "getOutputFeatureCount",
    value: function getOutputFeatureCount() {
      return this.getWidth();
    }
  }, {
    key: "forward",
    value: function forward(input) {
      var _this3 = this;
      this.releaseCaches();
      this.xCache = input;
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref2) {
        var setZeros = _ref2.setZeros,
          dot = _ref2.dot,
          add = _ref2.add,
          tanh = _ref2.tanh,
          softmax = _ref2.softmax;
        _this3.aCache[0] = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(_this3.getHeight(), 1).allocate();
        setZeros(_this3.aCache[0]);
        for (var row = 0, aCacheIndex = 1; row < input.length; row++, aCacheIndex++) {
          var recurrent = dot(_this3.Waa, _this3.aCache[aCacheIndex - 1]);
          var current = dot(_this3.Wax, input[row]);
          var biased = add(current, _this3.ba);
          var z = add(recurrent, biased);
          _this3.aCache[aCacheIndex] = tanh(z);
          var projected = dot(_this3.Wya, _this3.aCache[aCacheIndex]);
          var logits = add(projected, _this3.by);
          _this3.yCache[row] = softmax(logits);
          recurrent.destroy();
          current.destroy();
          biased.destroy();
          z.destroy();
          projected.destroy();
        }
      });
      this.outputSequence = this.yCache;
      return this.yCache;
    }
  }, {
    key: "releaseCaches",
    value: function releaseCaches() {
      this.aCache.forEach(function (matrix) {
        return matrix.destroy();
      });
      this.aCache = [];
      this.yCache.forEach(function (matrix) {
        return matrix.destroy();
      });
      this.yCache = [];
      this.outputSequence = [];
      this.xCache = [];
    }
  }, {
    key: "activation",
    value: function activation(m) {
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref3) {
        var tanh = _ref3.tanh;
        return tanh(m);
      });
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.rnn;
    }
  }, {
    key: "derivative",
    value: function derivative(sigma) {
      return sigma.tanhDerivative();
    }
  }, {
    key: "setSize",
    value: function setSize(value) {
      this.setHeight(value);
      return this;
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      throw new Error("Method not implemented.");
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      throw new Error("Method not implemented.");
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      throw new Error("Method not implemented.");
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0.0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(learningRate) {
      var _this4 = this;
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref4) {
        var multiply = _ref4.multiply,
          subtract = _ref4.subtract;
        var descend = function descend(parameter, gradient) {
          var scaled = multiply(gradient, learningRate);
          var updated = subtract(parameter, scaled);
          scaled.destroy();
          parameter.replace(updated);
        };
        descend(_this4.Wax, _this4.dWax);
        descend(_this4.Waa, _this4.dWaa);
        descend(_this4.Wya, _this4.dWya);
        descend(_this4.ba, _this4.dba);
        descend(_this4.by, _this4.dby);
      });
    }
  }, {
    key: "sample",
    value: function sample(inputDataset) {
      var _this5 = this;
      var maxSize = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 50;
      var chars = inputDataset.getChars();
      var vocabSize = inputDataset.getCharsLength();
      var newlineIndex = chars.indexOf("\n");
      var x = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(vocabSize, 1).allocate();
      var start = new Array(vocabSize).fill(0);
      if (newlineIndex >= 0) {
        start[newlineIndex] = 1;
      }
      x.set(start);
      var a = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(this.Waa.rows(), 1).allocate();
      a = _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (calc) {
        return calc.setZeros(a);
      });
      var generated = "";
      try {
        for (var count = 0; count < maxSize; count++) {
          var probabilities = _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref5) {
            var dot = _ref5.dot,
              add = _ref5.add,
              tanh = _ref5.tanh,
              softmax = _ref5.softmax;
            var recurrent = dot(_this5.Waa, a);
            var current = dot(_this5.Wax, x);
            var summed = add(recurrent, current);
            recurrent.destroy();
            current.destroy();
            var z = add(summed, _this5.ba);
            summed.destroy();
            var nextA = tanh(z);
            z.destroy();
            var projected = dot(_this5.Wya, nextA);
            var logits = add(projected, _this5.by);
            projected.destroy();
            var distribution = softmax(logits);
            var values = Array.from(distribution.get());
            distribution.destroy();
            a.destroy();
            a = nextA;
            return values;
          });
          var index = this.chooseIndex(probabilities);
          var _char = chars[index];
          if (_char === "\n") {
            break;
          }
          generated += _char;
          var next = new Array(vocabSize).fill(0);
          next[index] = 1;
          x.set(next);
        }
      } finally {
        x.destroy();
        a.destroy();
      }
      return generated;
    }
  }, {
    key: "chooseIndex",
    value: function chooseIndex(probabilities) {
      var total = 0;
      for (var i = 0; i < probabilities.length; i++) {
        if (probabilities[i] > 0) {
          total += probabilities[i];
        }
      }
      if (total <= 0) {
        return 0;
      }
      var remaining = Math.random() * total;
      for (var _i = 0; _i < probabilities.length; _i++) {
        if (probabilities[_i] > 0) {
          remaining -= probabilities[_i];
          if (remaining <= 0) {
            return _i;
          }
        }
      }
      return probabilities.length - 1;
    }
  }, {
    key: "build",
    value: function build(weights) {
      this.Wax.destroy();
      this.Waa.destroy();
      this.Wya.destroy();
      this.ba.destroy();
      this.by.destroy();
      this.Wax = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights["Wax"].rows, weights["Wax"].cols).allocate().set(weights["Wax"].data);
      this.Waa = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights["Waa"].rows, weights["Waa"].cols).allocate().set(weights["Waa"].data);
      this.Wya = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights["Wya"].rows, weights["Wya"].cols).allocate().set(weights["Wya"].data);
      this.ba = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights["ba"].rows, weights["ba"].cols).allocate().set(weights["ba"].data);
      this.by = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights["by"].rows, weights["by"].cols).allocate().set(weights["by"].data);
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/Relu.ts"
/*!**********************************************!*\
  !*** ./src/typescript/Network/Layer/Relu.ts ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReluLayer: () => (/* binding */ ReluLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer1D */ "./src/typescript/Network/Layer/AbstractLayer1D.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var ReluLayer = /*#__PURE__*/function (_AbstractLayer1D) {
  function ReluLayer() {
    var _this;
    _classCallCheck(this, ReluLayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, ReluLayer, _toConsumableArray(args));
    _defineProperty(_this, "alpha", 0.01);
    return _this;
  }
  _inherits(ReluLayer, _AbstractLayer1D);
  return _createClass(ReluLayer, [{
    key: "activation",
    value: function activation(Z) {
      var _this2 = this;
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var leakyRelu = _ref.leakyRelu,
          clone = _ref.clone;
        return leakyRelu(clone(Z), _this2.alpha);
      });
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.relu;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      var _this3 = this;
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref2) {
        var leakyReluBackPropagation = _ref2.leakyReluBackPropagation,
          clone = _ref2.clone;
        return leakyReluBackPropagation(clone(delta), _this3.alpha);
      });
    }
  }]);
}(_AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer1D);


/***/ },

/***/ "./src/typescript/Network/Layer/ResidualAdd.ts"
/*!*****************************************************!*\
  !*** ./src/typescript/Network/Layer/ResidualAdd.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ResidualAddLayer: () => (/* binding */ ResidualAddLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var ResidualAddLayer = /*#__PURE__*/function (_AbstractLayer) {
  function ResidualAddLayer() {
    var _this;
    _classCallCheck(this, ResidualAddLayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, ResidualAddLayer, _toConsumableArray(args));
    _defineProperty(_this, "sources", []);
    return _this;
  }
  _inherits(ResidualAddLayer, _AbstractLayer);
  return _createClass(ResidualAddLayer, [{
    key: "setSources",
    value: function setSources(sources) {
      this.sources = sources;
      return this;
    }
  }, {
    key: "getSources",
    value: function getSources() {
      return this.sources;
    }
  }, {
    key: "getSourceIndices",
    value: function getSourceIndices(layers) {
      return this.sources.map(function (source) {
        return layers.indexOf(source);
      });
    }
  }, {
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(ResidualAddLayer, "transition", this, 3)([previousLayer]);
      var features = previousLayer.getOutputFeatureCount();
      this.setWidth(features);
      this.setHeight(features);
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      if (this.sources.length !== 2) {
        throw new Error("ResidualAddLayer requires two sources.");
      }
      var features = this.sources[0].getOutputFeatureCount();
      if (features <= 0 || this.sources[1].getOutputFeatureCount() !== features) {
        throw new Error("ResidualAddLayer sources must share one feature count.");
      }
      this.setWidth(features);
      this.setHeight(features);
    }
  }, {
    key: "forward",
    value: function forward(_input) {
      var _this2 = this;
      this.releaseOutputs();
      var sequences = this.sources.map(function (source) {
        return source.getOutputSequence();
      });
      var steps = sequences[0].length;
      if (sequences[1].length !== steps) {
        throw new Error("ResidualAddLayer sources produced different sequence lengths.");
      }
      this.outputSequence = Array.from({
        length: steps
      }, function () {
        return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(_this2.getHeight(), 1).allocate();
      });
      if (steps === 0) {
        return this.outputSequence;
      }
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([steps], function (_ref) {
        var _ref2 = _slicedToArray(_ref, 1),
          count = _ref2[0];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_residual_forward", [count].concat(_toConsumableArray(sequences[0]), _toConsumableArray(sequences[1])), _this2.outputSequence);
      });
      return this.outputSequence;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return 1;
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.getHeight();
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.residual;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(_learningRate) {}
  }, {
    key: "releaseOutputs",
    value: function releaseOutputs() {
      this.outputSequence.forEach(function (matrix) {
        return matrix.destroy();
      });
      this.outputSequence = [];
    }
  }, {
    key: "build",
    value: function build(_weights) {}
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/Softmax.ts"
/*!*************************************************!*\
  !*** ./src/typescript/Network/Layer/Softmax.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SoftmaxLayer: () => (/* binding */ SoftmaxLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer1D */ "./src/typescript/Network/Layer/AbstractLayer1D.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;


var SoftmaxLayer = /*#__PURE__*/function (_AbstractLayer1D) {
  function SoftmaxLayer() {
    _classCallCheck(this, SoftmaxLayer);
    return _callSuper(this, SoftmaxLayer, arguments);
  }
  _inherits(SoftmaxLayer, _AbstractLayer1D);
  return _createClass(SoftmaxLayer, [{
    key: "activation",
    value: function activation(Z) {
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var softmax = _ref.softmax,
          clone = _ref.clone;
        return softmax(clone(Z));
      });
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.softmax;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      // When CrossEntropyCost is used with Softmax, the cost function's derivative
      // already computes dZ (A - Y). We should just pass it through.
      return delta;
    }
  }]);
}(_AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer1D);


/***/ },

/***/ "./src/typescript/Network/Layer/Tanh.ts"
/*!**********************************************!*\
  !*** ./src/typescript/Network/Layer/Tanh.ts ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TanhLayer: () => (/* binding */ TanhLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer1D */ "./src/typescript/Network/Layer/AbstractLayer1D.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;


var TanhLayer = /*#__PURE__*/function (_AbstractLayer1D) {
  function TanhLayer() {
    _classCallCheck(this, TanhLayer);
    return _callSuper(this, TanhLayer, arguments);
  }
  _inherits(TanhLayer, _AbstractLayer1D);
  return _createClass(TanhLayer, [{
    key: "activation",
    value: function activation(m) {
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var tanh = _ref.tanh;
        return tanh(m);
      });
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.tanh;
    }
  }, {
    key: "derivative",
    value: function derivative(sigma) {
      return _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref2) {
        var tanhDerivative = _ref2.tanhDerivative;
        return tanhDerivative(sigma);
      });
    }
  }]);
}(_AbstractLayer1D__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer1D);


/***/ },

/***/ "./src/typescript/Network/Layer/TokenLinear.ts"
/*!*****************************************************!*\
  !*** ./src/typescript/Network/Layer/TokenLinear.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TokenLinearLayer: () => (/* binding */ TokenLinearLayer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _superPropGet(t, o, e, r) { var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e); return 2 & r && "function" == typeof p ? function (t) { return p.apply(e, t); } : p; }
function _get() { return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) { var p = _superPropBase(e, t); if (p) { var n = Object.getOwnPropertyDescriptor(p, t); return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value; } }, _get.apply(null, arguments); }
function _superPropBase(t, o) { for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t));); return t; }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;


var TokenLinearLayer = /*#__PURE__*/function (_AbstractLayer) {
  function TokenLinearLayer() {
    var _this;
    _classCallCheck(this, TokenLinearLayer);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, TokenLinearLayer, _toConsumableArray(args));
    _defineProperty(_this, "W", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "b", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "dW", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "db", new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D());
    _defineProperty(_this, "xCache", []);
    return _this;
  }
  _inherits(TokenLinearLayer, _AbstractLayer);
  return _createClass(TokenLinearLayer, [{
    key: "setSize",
    value: function setSize(value) {
      this.setHeight(value);
      return this;
    }
  }, {
    key: "transition",
    value: function transition(previousLayer) {
      _superPropGet(TokenLinearLayer, "transition", this, 3)([previousLayer]);
      this.setWidth(previousLayer.getOutputFeatureCount());
      return this;
    }
  }, {
    key: "configure",
    value: function configure() {
      var _this2 = this;
      if (this.getHeight() <= 0 || this.getWidth() <= 0) {
        throw new Error("TokenLinearLayer requires setSize(outputFeatures) after a sequence.");
      }
      this.W.resize(this.getHeight(), this.getWidth());
      this.b.resize(this.getHeight(), 1);
      this.dW.resize(this.getHeight(), this.getWidth());
      this.db.resize(this.getHeight(), 1);
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
        var setRandom = _ref.setRandom,
          setZeros = _ref.setZeros;
        setRandom(_this2.W, 0.02);
        setZeros(_this2.b);
        setZeros(_this2.dW);
        setZeros(_this2.db);
      });
    }
  }, {
    key: "forward",
    value: function forward(input) {
      var _this3 = this;
      this.releaseOutputs();
      this.xCache = input.slice();
      this.outputSequence = input.map(function () {
        return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(_this3.getHeight(), 1).allocate();
      });
      if (input.length === 0) {
        return this.outputSequence;
      }
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([input.length], function (_ref2) {
        var _ref3 = _slicedToArray(_ref2, 1),
          count = _ref3[0];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_token_linear_forward", [_this3.W, _this3.b, count].concat(_toConsumableArray(input)), _this3.outputSequence);
      });
      return this.outputSequence;
    }
  }, {
    key: "is1D",
    value: function is1D() {
      return false;
    }
  }, {
    key: "is3D",
    value: function is3D() {
      return false;
    }
  }, {
    key: "getSize",
    value: function getSize() {
      return this.getHeight();
    }
  }, {
    key: "getOutputFeatureCount",
    value: function getOutputFeatureCount() {
      return this.getHeight();
    }
  }, {
    key: "getOutputWidth",
    value: function getOutputWidth() {
      return 1;
    }
  }, {
    key: "getOutputHeight",
    value: function getOutputHeight() {
      return this.getHeight();
    }
  }, {
    key: "getOutputDepth",
    value: function getOutputDepth() {
      return 1;
    }
  }, {
    key: "activation",
    value: function activation(value) {
      return value;
    }
  }, {
    key: "getType",
    value: function getType() {
      return _types__WEBPACK_IMPORTED_MODULE_1__.LayerType.linear;
    }
  }, {
    key: "derivative",
    value: function derivative(delta) {
      return delta;
    }
  }, {
    key: "penalty",
    value: function penalty() {
      return new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcScalar().allocate().set([0]);
    }
  }, {
    key: "applyGradients",
    value: function applyGradients(learningRate) {
      var _this4 = this;
      _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.usingNumbers([learningRate, 2], function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          rate = _ref5[0],
          count = _ref5[1];
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.run("algebra", "algebra_sgd", [rate, count, _this4.W, _this4.dW, _this4.b, _this4.db]);
      });
    }
  }, {
    key: "releaseOutputs",
    value: function releaseOutputs() {
      this.outputSequence.forEach(function (matrix) {
        return matrix.destroy();
      });
      this.outputSequence = [];
      this.xCache = [];
    }
  }, {
    key: "build",
    value: function build(weights) {
      if (!weights || !weights.W || !weights.b) {
        return;
      }
      this.W.destroy();
      this.b.destroy();
      this.W = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
      this.b = new _Math__WEBPACK_IMPORTED_MODULE_0__.CalcMatrix2D(weights.b.rows, weights.b.cols).allocate().set(weights.b.data);
    }
  }]);
}(_AbstractLayer__WEBPACK_IMPORTED_MODULE_2__.AbstractLayer);


/***/ },

/***/ "./src/typescript/Network/Layer/index.ts"
/*!***********************************************!*\
  !*** ./src/typescript/Network/Layer/index.ts ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractLayer: () => (/* reexport safe */ _AbstractLayer__WEBPACK_IMPORTED_MODULE_0__.AbstractLayer),
/* harmony export */   AttentionWeightedAverageLayer: () => (/* reexport safe */ _AttentionWeightedAverage__WEBPACK_IMPORTED_MODULE_10__.AttentionWeightedAverageLayer),
/* harmony export */   ConcatenateLayer: () => (/* reexport safe */ _Concatenate__WEBPACK_IMPORTED_MODULE_9__.ConcatenateLayer),
/* harmony export */   ConvolutionLayer: () => (/* reexport safe */ _Convolution__WEBPACK_IMPORTED_MODULE_18__.ConvolutionLayer),
/* harmony export */   DenseLayer: () => (/* reexport safe */ _Dense__WEBPACK_IMPORTED_MODULE_11__.DenseLayer),
/* harmony export */   EmbeddingLayer: () => (/* reexport safe */ _Embedding__WEBPACK_IMPORTED_MODULE_8__.EmbeddingLayer),
/* harmony export */   GELULayer: () => (/* reexport safe */ _GELU__WEBPACK_IMPORTED_MODULE_14__.GELULayer),
/* harmony export */   LSTMLayer: () => (/* reexport safe */ _LSTM__WEBPACK_IMPORTED_MODULE_7__.LSTMLayer),
/* harmony export */   LastTokenLayer: () => (/* reexport safe */ _LastToken__WEBPACK_IMPORTED_MODULE_17__.LastTokenLayer),
/* harmony export */   LayerNormLayer: () => (/* reexport safe */ _LayerNorm__WEBPACK_IMPORTED_MODULE_12__.LayerNormLayer),
/* harmony export */   LogisticLayer: () => (/* reexport safe */ _Logistic__WEBPACK_IMPORTED_MODULE_2__.LogisticLayer),
/* harmony export */   MultiHeadAttentionLayer: () => (/* reexport safe */ _MultiHeadAttention__WEBPACK_IMPORTED_MODULE_13__.MultiHeadAttentionLayer),
/* harmony export */   PurelinLayer: () => (/* reexport safe */ _Purelin__WEBPACK_IMPORTED_MODULE_5__.PurelinLayer),
/* harmony export */   RNNLayer: () => (/* reexport safe */ _RNN__WEBPACK_IMPORTED_MODULE_6__.RNNLayer),
/* harmony export */   ReluLayer: () => (/* reexport safe */ _Relu__WEBPACK_IMPORTED_MODULE_4__.ReluLayer),
/* harmony export */   ResidualAddLayer: () => (/* reexport safe */ _ResidualAdd__WEBPACK_IMPORTED_MODULE_16__.ResidualAddLayer),
/* harmony export */   SoftmaxLayer: () => (/* reexport safe */ _Softmax__WEBPACK_IMPORTED_MODULE_1__.SoftmaxLayer),
/* harmony export */   TanhLayer: () => (/* reexport safe */ _Tanh__WEBPACK_IMPORTED_MODULE_3__.TanhLayer),
/* harmony export */   TokenLinearLayer: () => (/* reexport safe */ _TokenLinear__WEBPACK_IMPORTED_MODULE_15__.TokenLinearLayer)
/* harmony export */ });
/* harmony import */ var _AbstractLayer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractLayer */ "./src/typescript/Network/Layer/AbstractLayer.ts");
/* harmony import */ var _Softmax__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Softmax */ "./src/typescript/Network/Layer/Softmax.ts");
/* harmony import */ var _Logistic__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Logistic */ "./src/typescript/Network/Layer/Logistic.ts");
/* harmony import */ var _Tanh__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Tanh */ "./src/typescript/Network/Layer/Tanh.ts");
/* harmony import */ var _Relu__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Relu */ "./src/typescript/Network/Layer/Relu.ts");
/* harmony import */ var _Purelin__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Purelin */ "./src/typescript/Network/Layer/Purelin.ts");
/* harmony import */ var _RNN__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./RNN */ "./src/typescript/Network/Layer/RNN.ts");
/* harmony import */ var _LSTM__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./LSTM */ "./src/typescript/Network/Layer/LSTM.ts");
/* harmony import */ var _Embedding__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Embedding */ "./src/typescript/Network/Layer/Embedding.ts");
/* harmony import */ var _Concatenate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Concatenate */ "./src/typescript/Network/Layer/Concatenate.ts");
/* harmony import */ var _AttentionWeightedAverage__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./AttentionWeightedAverage */ "./src/typescript/Network/Layer/AttentionWeightedAverage.ts");
/* harmony import */ var _Dense__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./Dense */ "./src/typescript/Network/Layer/Dense.ts");
/* harmony import */ var _LayerNorm__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./LayerNorm */ "./src/typescript/Network/Layer/LayerNorm.ts");
/* harmony import */ var _MultiHeadAttention__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./MultiHeadAttention */ "./src/typescript/Network/Layer/MultiHeadAttention.ts");
/* harmony import */ var _GELU__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./GELU */ "./src/typescript/Network/Layer/GELU.ts");
/* harmony import */ var _TokenLinear__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./TokenLinear */ "./src/typescript/Network/Layer/TokenLinear.ts");
/* harmony import */ var _ResidualAdd__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./ResidualAdd */ "./src/typescript/Network/Layer/ResidualAdd.ts");
/* harmony import */ var _LastToken__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./LastToken */ "./src/typescript/Network/Layer/LastToken.ts");
/* harmony import */ var _Convolution__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./Convolution */ "./src/typescript/Network/Layer/Convolution.ts");





















/***/ },

/***/ "./src/typescript/Network/Network.ts"
/*!*******************************************!*\
  !*** ./src/typescript/Network/Network.ts ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Network: () => (/* binding */ Network),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../types */ "./src/typescript/types.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! fs */ "fs");
/* harmony import */ var _AbstractNetwork__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./AbstractNetwork */ "./src/typescript/Network/AbstractNetwork.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;



var Network = /*#__PURE__*/function (_AbstractNetwork) {
  function Network() {
    _classCallCheck(this, Network);
    return _callSuper(this, Network, arguments);
  }
  _inherits(Network, _AbstractNetwork);
  return _createClass(Network, [{
    key: "forward",
    value: function forward(input) {
      var output = input;
      this.layers.forEach(function (layer) {
        output = layer.forward(output);
      });
      return output;
    }
  }, {
    key: "backward",
    value: function backward(X, sigma) {
      var _regularization = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      if (Array.isArray(X) && !Array.isArray(sigma)) {
        this.backwardGraph(X, sigma);
        return;
      }
      if (Array.isArray(X)) {
        this.backwardSequence(X, sigma);
        return;
      }
      var m = X.cols();
      var currentSigma = sigma;
      for (var i = this.layers.length - 1; i >= 0; i -= 1) {
        var layer = this.layers[i];
        var isLastLayer = i === this.layers.length - 1;
        var next = layer.getBackPropagation().propagate(X, m, layer, currentSigma, isLastLayer);
        if (currentSigma !== sigma && currentSigma !== next) {
          currentSigma.destroy();
        }
        currentSigma = next;
      }
      if (currentSigma !== sigma) {
        currentSigma.destroy();
      }
    }
  }, {
    key: "backwardSequence",
    value: function backwardSequence(X, sigma) {
      var m = 1;
      var currentSigma = sigma;
      for (var i = this.layers.length - 1; i >= 0; i -= 1) {
        var layer = this.layers[i];
        var isLastLayer = i === this.layers.length - 1;
        var next = layer.getBackPropagation().propagate(X, m, layer, currentSigma, isLastLayer);
        if (currentSigma !== sigma) {
          currentSigma.forEach(function (matrix) {
            return matrix.destroy();
          });
        }
        currentSigma = next;
      }
      if (currentSigma !== sigma) {
        currentSigma.forEach(function (matrix) {
          return matrix.destroy();
        });
      }
    }
  }, {
    key: "backwardGraph",
    value: function backwardGraph(X, sigma) {
      var currentSigma = sigma;
      var owned = false;
      for (var i = this.layers.length - 1; i >= 0; i -= 1) {
        var layer = this.layers[i];
        var prepared = this.mergeExtra(layer, currentSigma, owned);
        currentSigma = prepared.sigma;
        owned = prepared.owned;
        var next = layer.getBackPropagation().propagate(X, 1, layer, currentSigma, i === this.layers.length - 1);
        if (owned) {
          this.destroyOwned(currentSigma);
        }
        currentSigma = next;
        owned = true;
      }
      if (owned) {
        this.destroyOwned(currentSigma);
      }
    }
  }, {
    key: "mergeExtra",
    value: function mergeExtra(layer, sigma, owned) {
      var extra = layer.extraSigma;
      if (!extra) {
        return {
          sigma: sigma,
          owned: owned
        };
      }
      layer.extraSigma = null;
      if (!Array.isArray(sigma) || extra.length !== sigma.length) {
        extra.forEach(function (matrix) {
          return matrix.destroy();
        });
        throw new Error("Skip gradient for ".concat(layer.getType(), " does not match the incoming sequence."));
      }
      var combined = _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.instance(function (_ref) {
        var add = _ref.add;
        return extra.map(function (matrix, index) {
          return add(matrix, sigma[index]);
        });
      });
      extra.forEach(function (matrix) {
        return matrix.destroy();
      });
      if (owned) {
        this.destroyOwned(sigma);
      }
      return {
        sigma: combined,
        owned: true
      };
    }
  }, {
    key: "destroyOwned",
    value: function destroyOwned(sigma) {
      if (Array.isArray(sigma)) {
        sigma.forEach(function (matrix) {
          return matrix.destroy();
        });
        return;
      }
      sigma.destroy();
    }
  }, {
    key: "sample",
    value: function sample(dataset) {
      var maxSize = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 50;
      var last = this.getLastLayer();
      if (!last || last.getType() !== _types__WEBPACK_IMPORTED_MODULE_0__.LayerType.dense) {
        var first = this.layers[0];
        if (first && typeof first.sample === "function") {
          return first.sample(dataset, maxSize);
        }
        return "";
      }
      return this.sampleNextCharacter(dataset, maxSize);
    }
  }, {
    key: "sampleNextCharacter",
    value: function sampleNextCharacter(dataset, maxSize) {
      var _this = this;
      var chars = dataset.getChars();
      var vocabularySize = chars.length;
      var newlineIndex = chars.indexOf("\n");
      var context = [];
      if (newlineIndex >= 0) {
        context.push(newlineIndex);
      } else if (vocabularySize > 0) {
        context.push(0);
      }
      var generated = "";
      var maxLength = 40;
      try {
        for (var count = 0; count < maxSize; count += 1) {
          var window = context.slice(-maxLength);
          var input = window.map(function (index) {
            return _this.oneHot(vocabularySize, index);
          });
          try {
            var output = this.forward(input);
            var index = this.chooseIndex(Array.from(output.get()));
            var _char = chars[index];
            if (_char === "\n") {
              break;
            }
            generated += _char;
            context.push(index);
          } finally {
            input.forEach(function (matrix) {
              return matrix.destroy();
            });
          }
        }
      } finally {
        this.releaseForwardState();
      }
      return generated;
    }

    // Drops activations created by the last forward. Weights stay allocated.
  }, {
    key: "releaseForwardState",
    value: function releaseForwardState() {
      this.layers.forEach(function (layer) {
        var _transient = layer;
        if (typeof _transient.releaseCaches === "function") {
          _transient.releaseCaches();
        }
        if (typeof _transient.releaseOutputs === "function") {
          _transient.releaseOutputs();
        }
        if (typeof _transient.releaseActivations === "function") {
          _transient.releaseActivations();
        }
        if (_transient.A) {
          _transient.A.destroy();
        }
        if (_transient.Z) {
          _transient.Z.destroy();
        }
      });
    }
  }, {
    key: "oneHot",
    value: function oneHot(size, index) {
      var values = new Array(size).fill(0);
      if (index >= 0 && index < size) {
        values[index] = 1;
      }
      return new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcMatrix2D(size, 1).allocate().set(values);
    }

    // Same generation procedure as textgenrnn.generate / textgenrnn_generate:
    // https://github.com/minimaxir/textgenrnn
    // Temperature may be a list and is cycled as the text grows. The run starts
    // on the boundary token and stops when that token is produced again.
  }, {
    key: "generateText",
    value: function generateText(dataset) {
      var _options$n, _texts$;
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var n = (_options$n = options.n) !== null && _options$n !== void 0 ? _options$n : 1;
      var texts = [];
      for (var i = 0; i < Math.max(0, n); i += 1) {
        texts.push(this.generateOneText(dataset, options));
      }
      if (options.returnAsList || n !== 1) {
        return texts;
      }
      return (_texts$ = texts[0]) !== null && _texts$ !== void 0 ? _texts$ : "";
    }
  }, {
    key: "generateOneText",
    value: function generateOneText(dataset, options) {
      var _options$wordLevel,
        _options$singleText,
        _options$synthesize,
        _options$maxLength,
        _options$stopTokens,
        _options$maxGenLength,
        _options$metaToken,
        _this2 = this;
      var chars = dataset.getChars();
      var indices = dataset.getCharIndices();
      var vocabularySize = chars.length;
      var wordLevel = (_options$wordLevel = options.wordLevel) !== null && _options$wordLevel !== void 0 ? _options$wordLevel : false;
      var singleText = (_options$singleText = options.singleText) !== null && _options$singleText !== void 0 ? _options$singleText : false;
      var synthesize = (_options$synthesize = options.synthesize) !== null && _options$synthesize !== void 0 ? _options$synthesize : false;
      var maxLength = (_options$maxLength = options.maxLength) !== null && _options$maxLength !== void 0 ? _options$maxLength : 40;
      var stopTokens = (_options$stopTokens = options.stopTokens) !== null && _options$stopTokens !== void 0 ? _options$stopTokens : [" ", "\n"];
      var maxGenLength = (_options$maxGenLength = options.maxGenLength) !== null && _options$maxGenLength !== void 0 ? _options$maxGenLength : 300;
      var temperatures = this.temperatureSchedule(options.temperature);
      var meta = singleText ? null : this.boundaryToken(dataset, (_options$metaToken = options.metaToken) !== null && _options$metaToken !== void 0 ? _options$metaToken : "<s>");
      var prefix = this.prefixTokens(options.prefix, wordLevel);
      var tokens;
      if (singleText) {
        tokens = prefix.length > 0 ? prefix.slice() : [""];
        maxGenLength += maxLength;
      } else if (meta) {
        tokens = [meta.token].concat(_toConsumableArray(prefix));
      } else {
        tokens = prefix.length > 0 ? prefix.slice() : [chars[0] || ""];
      }
      var end = false;
      try {
        while (!end && tokens.length < maxGenLength) {
          var _chars$nextIndex;
          var temperature = temperatures[(tokens.length - 1) % temperatures.length];
          var context = tokens.slice(-maxLength);
          var input = context.map(function (token) {
            var _indices$token;
            return _this2.oneHot(vocabularySize, (_indices$token = indices[token]) !== null && _indices$token !== void 0 ? _indices$token : 0);
          });
          var nextIndex = 0;
          try {
            if (input.length === 0) {
              break;
            }
            var output = this.forward(input);
            var distribution = Array.isArray(output) ? output[output.length - 1] : output;
            nextIndex = this.samplePrediction(Array.from(distribution.get()), temperature, vocabularySize);
          } finally {
            input.forEach(function (matrix) {
              return matrix.destroy();
            });
          }
          var nextChar = (_chars$nextIndex = chars[nextIndex]) !== null && _chars$nextIndex !== void 0 ? _chars$nextIndex : "";
          tokens.push(nextChar);
          if (meta !== null && nextChar === meta.token || tokens.length >= maxGenLength) {
            end = true;
          }
          var reachedStop = stopTokens.indexOf(nextChar) >= 0 || wordLevel || stopTokens.length === 0;
          if (synthesize && reachedStop) {
            break;
          }
        }
      } finally {
        this.releaseForwardState();
      }
      if (singleText) {
        tokens = tokens.slice(maxLength);
      } else if (meta) {
        tokens = tokens.slice(1);
        var boundary = tokens.indexOf(meta.token);
        if (boundary >= 0) {
          tokens.splice(boundary, 1);
        }
      }
      var joined = tokens.join(wordLevel ? " " : "");
      return wordLevel ? this.cleanupWordLevel(joined) : joined;
    }
  }, {
    key: "temperatureSchedule",
    value: function temperatureSchedule(temperature) {
      if (temperature === undefined) {
        return [1.0, 0.5, 0.2, 0.2];
      }
      return Array.isArray(temperature) ? temperature : [temperature];
    }

    // textgenrnn inserts "<s>" as one vocabulary token. This model uses that
    // token when it was learned, and otherwise the newline that separates texts.
  }, {
    key: "boundaryToken",
    value: function boundaryToken(dataset, metaToken) {
      var indices = dataset.getCharIndices();
      if (indices[metaToken] !== undefined) {
        return {
          token: metaToken,
          index: indices[metaToken]
        };
      }
      if (metaToken !== "\n" && indices["\n"] !== undefined) {
        return {
          token: "\n",
          index: indices["\n"]
        };
      }
      return null;
    }
  }, {
    key: "prefixTokens",
    value: function prefixTokens(prefix, wordLevel) {
      if (!prefix) {
        return [];
      }
      if (!wordLevel) {
        return prefix.split("");
      }
      var punct = "!'#$%&()*+,-./:;<=>?@[\\]^_`{|}~";
      var spaced = prefix.replace(new RegExp("([".concat(this.characterClass(punct), "])"), "g"), " $1 ").replace(/ {2,}/g, " ").trim();
      if (spaced === "") {
        return [];
      }
      return spaced.split(" ").map(function (token) {
        return token.toLowerCase();
      });
    }
  }, {
    key: "cleanupWordLevel",
    value: function cleanupWordLevel(text) {
      var leftPunct = "!'%),.:;?@\\]_}";
      var rightPunct = "$([\\{";
      return text.replace(new RegExp(" ([".concat(this.characterClass(leftPunct), "])"), "g"), "$1").replace(new RegExp("([".concat(this.characterClass(rightPunct), "]) "), "g"), "$1").replace(/" (.+?) "/g, '"$1"');
    }
  }, {
    key: "characterClass",
    value: function characterClass(source) {
      return source.replace(/[\\\]^-]/g, "\\$&");
    }

    // textgenrnn_sample: argmax when temperature is 0, otherwise
    // log(p + eps) / temperature, exp, renormalize, then one multinomial draw.
    // Class 0 is rejected only when it is the extra padding class.
  }, {
    key: "samplePrediction",
    value: function samplePrediction(probabilities, temperature, characterCount) {
      if (temperature === null || temperature === 0) {
        return this.argmax(probabilities);
      }
      var epsilon = 1e-7;
      var adjusted = new Array(probabilities.length);
      var total = 0;
      for (var i = 0; i < probabilities.length; i += 1) {
        var value = Math.exp(Math.log(probabilities[i] + epsilon) / temperature);
        adjusted[i] = value;
        total += value;
      }
      if (!(total > 0) || adjusted.length === 0) {
        return 0;
      }
      var cursor = Math.random() * total;
      var index = adjusted.length - 1;
      for (var _i = 0; _i < adjusted.length; _i += 1) {
        cursor -= adjusted[_i];
        if (cursor < 0) {
          index = _i;
          break;
        }
      }
      if (index === 0 && probabilities.length > characterCount && probabilities.length > 1) {
        return this.secondBest(adjusted);
      }
      return index;
    }
  }, {
    key: "argmax",
    value: function argmax(values) {
      var best = 0;
      for (var i = 1; i < values.length; i += 1) {
        if (values[i] > values[best]) {
          best = i;
        }
      }
      return best;
    }
  }, {
    key: "secondBest",
    value: function secondBest(values) {
      if (values.length < 2) {
        return 0;
      }
      var best = 0;
      var second = 1;
      if (values[second] > values[best]) {
        best = 1;
        second = 0;
      }
      for (var i = 2; i < values.length; i += 1) {
        if (values[i] > values[best]) {
          second = best;
          best = i;
        } else if (values[i] > values[second]) {
          second = i;
        }
      }
      return second;
    }
  }, {
    key: "chooseIndex",
    value: function chooseIndex(probabilities) {
      var total = 0;
      for (var i = 0; i < probabilities.length; i += 1) {
        if (probabilities[i] > 0) {
          total += probabilities[i];
        }
      }
      if (total <= 0) {
        return 0;
      }
      var remaining = Math.random() * total;
      for (var _i2 = 0; _i2 < probabilities.length; _i2 += 1) {
        if (probabilities[_i2] > 0) {
          remaining -= probabilities[_i2];
          if (remaining <= 0) {
            return _i2;
          }
        }
      }
      return probabilities.length - 1;
    }
  }, {
    key: "save",
    value: function save(path) {
      var _this3 = this;
      var resultJSON = {
        dimensions: this.dimensions,
        layers: []
      };
      this.layers.forEach(function (layer) {
        var matrix = function matrix(value) {
          if (!value) {
            return null;
          }
          return {
            data: _toConsumableArray(value.get()),
            rows: value.rows(),
            cols: value.cols()
          };
        };
        var described = layer;
        var entry = {
          type: layer.getType(),
          size: layer.getSize(),
          weights: {
            W: matrix(layer.W),
            b: matrix(layer.b),
            Wfx: matrix(layer.Wfx),
            Wfa: matrix(layer.Wfa),
            bf: matrix(layer.bf),
            Wix: matrix(layer.Wix),
            Wia: matrix(layer.Wia),
            bi: matrix(layer.bi),
            Wcx: matrix(layer.Wcx),
            Wca: matrix(layer.Wca),
            bc: matrix(layer.bc),
            Wox: matrix(layer.Wox),
            Woa: matrix(layer.Woa),
            bo: matrix(layer.bo),
            Wya: matrix(layer.Wya),
            by: matrix(layer.by),
            Wax: matrix(layer.Wax),
            Waa: matrix(layer.Waa),
            ba: matrix(layer.ba),
            gamma: matrix(described.gamma),
            beta: matrix(described.beta),
            Wq: matrix(described.Wq),
            bq: matrix(described.bq),
            Wk: matrix(described.Wk),
            bk: matrix(described.bk),
            Wv: matrix(described.Wv),
            bv: matrix(described.bv),
            Wo: matrix(described.Wo),
            recency: matrix(described.recency)
          }
        };
        if (typeof described.getHeads === "function") {
          entry.heads = described.getHeads();
        }
        if (typeof described.getKernelSize === "function") {
          entry.kernel = described.getKernelSize();
          entry.stride = described.getStride();
          entry.padding = described.getPadding();
        }
        if (typeof described.returnsHiddenState === "function") {
          entry.returnHidden = described.returnsHiddenState();
        }
        if (typeof described.getSourceIndices === "function") {
          entry.sources = described.getSourceIndices(_this3.layers);
        }
        resultJSON.layers.push(entry);
      });
      var result = JSON.stringify(resultJSON);

      // The training loop is synchronous. An async write would keep every JSON
      // body alive until the loop returned to the event loop.
      try {
        fs__WEBPACK_IMPORTED_MODULE_2__.writeFileSync(path, result);
      } catch (err) {
        console.error(err);
        return Promise.reject(err);
      }
      return Promise.resolve(path);
    }
  }]);
}(_AbstractNetwork__WEBPACK_IMPORTED_MODULE_3__.AbstractNetwork);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Network);

/***/ },

/***/ "./src/typescript/Network/Trainer/AbstractTrainer.ts"
/*!***********************************************************!*\
  !*** ./src/typescript/Network/Trainer/AbstractTrainer.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractTrainer: () => (/* binding */ AbstractTrainer)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;
var AbstractTrainer = /*#__PURE__*/function () {
  function AbstractTrainer(network, optimizer, costFunction) {
    _classCallCheck(this, AbstractTrainer);
    _defineProperty(this, "regularization", 1e-4);
    _defineProperty(this, "iterations", 1000);
    _defineProperty(this, "learningRate", 0.001);
    _defineProperty(this, "verbose", true);
    _defineProperty(this, "verboseStep", 1);
    _defineProperty(this, "stepCallback", function (data) {
      return undefined;
    });
    this.network = network;
    this.optimizer = optimizer;
    this.costFunction = costFunction;
  }
  return _createClass(AbstractTrainer, [{
    key: "setRegularization",
    value: function setRegularization(regularization) {
      this.regularization = regularization;
      return this;
    }
  }, {
    key: "setIterations",
    value: function setIterations(iterations) {
      this.iterations = iterations;
      return this;
    }
  }, {
    key: "setLearningRate",
    value: function setLearningRate(learningRate) {
      this.learningRate = learningRate;
      return this;
    }
  }, {
    key: "setVerbose",
    value: function setVerbose(verbose) {
      this.verbose = verbose;
      return this;
    }
  }, {
    key: "setVerboseStep",
    value: function setVerboseStep(verboseStep) {
      this.verboseStep = verboseStep;
      return this;
    }
  }, {
    key: "setStepCallback",
    value: function setStepCallback(stepCallback) {
      this.stepCallback = stepCallback;
      return this;
    }
  }, {
    key: "cost",
    value: function cost(predictions, correctOutput) {
      var miniBatchSize = correctOutput.cols();
      var cost = this.costFunction.loss(correctOutput, predictions).get()[0];
      if (this.regularization > 0) {
        var penalty = 0;
        this.network.getLayers().forEach(function (layer) {
          var p = layer.penalty();
          penalty += p.get()[0];
          p.destroy();
        });
        cost += this.regularization / (2 * miniBatchSize) * penalty;
      }
      var correctPredictions = 0;
      var _loop = function _loop(i) {
        _Math__WEBPACK_IMPORTED_MODULE_0__.Calc.instance(function (_ref) {
          var col = _ref.col,
            maxCoeff = _ref.maxCoeff;
          var predictionCol = col(predictions, i);
          var outputCol = col(correctOutput, i);
          var predictionIndex = maxCoeff(predictionCol);
          var outputIndex = maxCoeff(outputCol);
          if (predictionIndex.get()[0] === outputIndex.get()[0]) {
            correctPredictions++;
          }
          predictionCol.destroy();
          outputCol.destroy();
          predictionIndex.destroy();
          outputIndex.destroy();
        });
      };
      for (var i = 0; i < miniBatchSize; i += 1) {
        _loop(i);
      }
      var accuracy = correctPredictions / miniBatchSize * 100.0;
      return {
        cost: cost,
        accuracy: accuracy
      };
    }
  }]);
}();

/***/ },

/***/ "./src/typescript/Network/Trainer/BatchTrainer.ts"
/*!********************************************************!*\
  !*** ./src/typescript/Network/Trainer/BatchTrainer.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BatchTrainer: () => (/* binding */ BatchTrainer)
/* harmony export */ });
/* harmony import */ var _AbstractTrainer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractTrainer */ "./src/typescript/Network/Trainer/AbstractTrainer.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;

var BatchTrainer = /*#__PURE__*/function (_AbstractTrainer) {
  function BatchTrainer(network, optimizer, costFunction) {
    var _this;
    _classCallCheck(this, BatchTrainer);
    _this = _callSuper(this, BatchTrainer, [network, optimizer, costFunction]);
    _defineProperty(_this, "_batchSize", 100);
    return _this;
  }
  _inherits(BatchTrainer, _AbstractTrainer);
  return _createClass(BatchTrainer, [{
    key: "setBatchSize",
    value: function setBatchSize(size) {
      this._batchSize = size;
      return this;
    }
  }, {
    key: "train",
    value: function train(inputDataset, outputDataset) {
      var _this2 = this;
      var numberOfExamples = inputDataset.getNumberOfExamples();
      var t = 0;
      this.optimizer.setBatchSize(this._batchSize);
      this.optimizer.setLearningRate(this.learningRate);
      var startTime = new Date().getTime();
      for (var i = 0; i < this.iterations; i += 1) {
        for (var offset = 0; offset < numberOfExamples; offset += this._batchSize) {
          var input = inputDataset.getBatch(offset, Math.min(numberOfExamples - offset, this._batchSize));
          var output = outputDataset.getBatch(offset, Math.min(numberOfExamples - offset, this._batchSize));
          var predictions = this.network.forward(input);
          this.network.backward(input, output, this.regularization);
          this.optimizer.setT(++t);
          this.network.getLayers().forEach(function (layer) {
            _this2.optimizer.optimize(layer);
          });
          input.destroy();
          output.destroy();
          predictions.destroy();
        }
        if (this.verbose && (i + 1) % this.verboseStep === 0) {
          var currentResult = this.cost(this.network.forward(inputDataset.data), outputDataset.data);
          var endTime = new Date().getTime();
          console.log("Iteration: ".concat(i + 1, " | Cost: ").concat((0,_Math__WEBPACK_IMPORTED_MODULE_1__.round)(currentResult.cost, 5), " | Accuracy: ").concat((0,_Math__WEBPACK_IMPORTED_MODULE_1__.round)(currentResult.accuracy, 2), "% | Time: ").concat((endTime - startTime) / 1000, " s."));
          this.stepCallback({
            iteration: i
          });
          startTime = new Date().getTime();
        }
      }
      return this;
    }
  }]);
}(_AbstractTrainer__WEBPACK_IMPORTED_MODULE_0__.AbstractTrainer);

/***/ },

/***/ "./src/typescript/Network/Trainer/Cost/AbstractCost.ts"
/*!*************************************************************!*\
  !*** ./src/typescript/Network/Trainer/Cost/AbstractCost.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractCost: () => (/* binding */ AbstractCost)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
var AbstractCost = /*#__PURE__*/_createClass(function AbstractCost() {
  _classCallCheck(this, AbstractCost);
});

/***/ },

/***/ "./src/typescript/Network/Trainer/Cost/CrossEntropyCost.ts"
/*!*****************************************************************!*\
  !*** ./src/typescript/Network/Trainer/Cost/CrossEntropyCost.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CrossEntropyCost: () => (/* binding */ CrossEntropyCost)
/* harmony export */ });
/* harmony import */ var _AbstractCost__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractCost */ "./src/typescript/Network/Trainer/Cost/AbstractCost.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;

var CrossEntropyCost = /*#__PURE__*/function (_AbstractCost) {
  function CrossEntropyCost() {
    var _this;
    _classCallCheck(this, CrossEntropyCost);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, CrossEntropyCost, _toConsumableArray(args));
    _defineProperty(_this, "epsilon", 1e-8);
    return _this;
  }
  _inherits(CrossEntropyCost, _AbstractCost);
  return _createClass(CrossEntropyCost, [{
    key: "loss",
    value: function loss(correctOutput, predictions) {
      var _this2 = this;
      return _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.instance(function (_ref) {
        var crossEntropyLoss = _ref.crossEntropyLoss;
        return crossEntropyLoss(correctOutput, predictions, _this2.epsilon);
      });
    }
  }]);
}(_AbstractCost__WEBPACK_IMPORTED_MODULE_0__.AbstractCost);

/***/ },

/***/ "./src/typescript/Network/Trainer/Cost/MeanSquaredErrorCost.ts"
/*!*********************************************************************!*\
  !*** ./src/typescript/Network/Trainer/Cost/MeanSquaredErrorCost.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MeanSquaredErrorCost: () => (/* binding */ MeanSquaredErrorCost)
/* harmony export */ });
/* harmony import */ var _AbstractCost__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractCost */ "./src/typescript/Network/Trainer/Cost/AbstractCost.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;
var MeanSquaredErrorCost = /*#__PURE__*/function (_AbstractCost) {
  function MeanSquaredErrorCost() {
    _classCallCheck(this, MeanSquaredErrorCost);
    return _callSuper(this, MeanSquaredErrorCost, arguments);
  }
  _inherits(MeanSquaredErrorCost, _AbstractCost);
  return _createClass(MeanSquaredErrorCost, [{
    key: "loss",
    value: function loss(correctOutput, predictions) {
      var miniBatchSize = correctOutput.cols();
      var error = predictions.subtract(correctOutput);
      var cost = error.pow(2).sum().get()[0];
      return cost / (2 * miniBatchSize);
    }
  }, {
    key: "derivative",
    value: function derivative(correctOutput, predictions, lastLayer) {
      return predictions.subtract(correctOutput);
    }
  }]);
}(_AbstractCost__WEBPACK_IMPORTED_MODULE_0__.AbstractCost);

/***/ },

/***/ "./src/typescript/Network/Trainer/Optimizer/AbstractOptimizer.ts"
/*!***********************************************************************!*\
  !*** ./src/typescript/Network/Trainer/Optimizer/AbstractOptimizer.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbstractOptimizer: () => (/* binding */ AbstractOptimizer)
/* harmony export */ });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var AbstractOptimizer = /*#__PURE__*/function () {
  function AbstractOptimizer() {
    _classCallCheck(this, AbstractOptimizer);
    _defineProperty(this, "batchSize", 0);
    _defineProperty(this, "t", 0);
    _defineProperty(this, "learningRate", 0);
  }
  return _createClass(AbstractOptimizer, [{
    key: "setBatchSize",
    value: function setBatchSize(batchSize) {
      this.batchSize = batchSize;
      return this;
    }
  }, {
    key: "setT",
    value: function setT(t) {
      this.t = t;
      return this;
    }
  }, {
    key: "setLearningRate",
    value: function setLearningRate(learningRate) {
      this.learningRate = learningRate;
      return this;
    }
  }]);
}();

/***/ },

/***/ "./src/typescript/Network/Trainer/Optimizer/OptimizerAdagrad.ts"
/*!**********************************************************************!*\
  !*** ./src/typescript/Network/Trainer/Optimizer/OptimizerAdagrad.ts ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OptimizerAdagrad: () => (/* binding */ OptimizerAdagrad)
/* harmony export */ });
/* harmony import */ var _AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractOptimizer */ "./src/typescript/Network/Trainer/Optimizer/AbstractOptimizer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;
var OptimizerAdagrad = /*#__PURE__*/function (_AbstractOptimizer) {
  function OptimizerAdagrad() {
    var _this;
    _classCallCheck(this, OptimizerAdagrad);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, OptimizerAdagrad, _toConsumableArray(args));
    _defineProperty(_this, "epsilon", 1e-8);
    return _this;
  }
  _inherits(OptimizerAdagrad, _AbstractOptimizer);
  return _createClass(OptimizerAdagrad, [{
    key: "optimize",
    value: function optimize(layer) {
      this.adagrad(layer, this.learningRate);
    }
  }, {
    key: "adagrad",
    value: function adagrad(layer, learningRate) {
      layer.dW = layer.dW.add(layer.gW.pow(2));
      layer.W = layer.W.subtract(layer.gW.multiply(learningRate).divide(layer.dW.add(this.epsilon).sqrt()));
      layer.db = layer.db.add(layer.gb.pow(2));
      layer.b = layer.b.subtract(layer.gb.multiply(learningRate).divide(layer.db.add(this.epsilon).sqrt()));
    }
  }]);
}(_AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__.AbstractOptimizer);

/***/ },

/***/ "./src/typescript/Network/Trainer/Optimizer/OptimizerAdam.ts"
/*!*******************************************************************!*\
  !*** ./src/typescript/Network/Trainer/Optimizer/OptimizerAdam.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OptimizerAdam: () => (/* binding */ OptimizerAdam)
/* harmony export */ });
/* harmony import */ var _AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractOptimizer */ "./src/typescript/Network/Trainer/Optimizer/AbstractOptimizer.ts");
/* harmony import */ var _Math___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math/ */ "./src/typescript/Math/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;

var OptimizerAdam = /*#__PURE__*/function (_AbstractOptimizer) {
  function OptimizerAdam() {
    var _this;
    _classCallCheck(this, OptimizerAdam);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, OptimizerAdam, _toConsumableArray(args));
    _defineProperty(_this, "beta1", 0.9);
    _defineProperty(_this, "beta2", 0.999);
    _defineProperty(_this, "epsilon", 1e-8);
    return _this;
  }
  _inherits(OptimizerAdam, _AbstractOptimizer);
  return _createClass(OptimizerAdam, [{
    key: "optimize",
    value: function optimize(layer) {
      var W = layer.W,
        b = layer.b,
        gW = layer.gW,
        gb = layer.gb,
        vW = layer.vW,
        vb = layer.vb,
        sW = layer.sW,
        sb = layer.sb;
      var learningRate = this.learningRate,
        beta1 = this.beta1,
        beta2 = this.beta2,
        epsilon = this.epsilon,
        t = this.t;
      var _Calc$instance = _Math___WEBPACK_IMPORTED_MODULE_1__.Calc.instance(function (_ref) {
          var adamOptimize = _ref.adamOptimize;
          return adamOptimize(W, b, gW, gb, vW, vb, sW, sb, learningRate, beta1, beta2, epsilon, t);
        }),
        _Calc$instance2 = _slicedToArray(_Calc$instance, 6),
        updatedW = _Calc$instance2[0],
        updatedB = _Calc$instance2[1],
        updatedVW = _Calc$instance2[2],
        updatedVB = _Calc$instance2[3],
        updatedSW = _Calc$instance2[4],
        updatedSB = _Calc$instance2[5];
      layer.W.replace(updatedW);
      layer.b.replace(updatedB);
      layer.vW.replace(updatedVW);
      layer.vb.replace(updatedVB);
      layer.sW.replace(updatedSW);
      layer.sb.replace(updatedSB);
    }
  }]);
}(_AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__.AbstractOptimizer);

/***/ },

/***/ "./src/typescript/Network/Trainer/Optimizer/OptimizerGradientDescent.ts"
/*!******************************************************************************!*\
  !*** ./src/typescript/Network/Trainer/Optimizer/OptimizerGradientDescent.ts ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OptimizerGradientDescent: () => (/* binding */ OptimizerGradientDescent)
/* harmony export */ });
/* harmony import */ var _AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractOptimizer */ "./src/typescript/Network/Trainer/Optimizer/AbstractOptimizer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;
var OptimizerGradientDescent = /*#__PURE__*/function (_AbstractOptimizer) {
  function OptimizerGradientDescent() {
    _classCallCheck(this, OptimizerGradientDescent);
    return _callSuper(this, OptimizerGradientDescent, arguments);
  }
  _inherits(OptimizerGradientDescent, _AbstractOptimizer);
  return _createClass(OptimizerGradientDescent, [{
    key: "optimize",
    value: function optimize(layer) {
      this.gradientDescent(layer, this.learningRate);
    }
  }, {
    key: "gradientDescent",
    value: function gradientDescent(layer, learningRate) {
      layer.applyGradients(learningRate);
    }
  }]);
}(_AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__.AbstractOptimizer);

/***/ },

/***/ "./src/typescript/Network/Trainer/Optimizer/OptimizerMomentum.ts"
/*!***********************************************************************!*\
  !*** ./src/typescript/Network/Trainer/Optimizer/OptimizerMomentum.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OptimizerMomentum: () => (/* binding */ OptimizerMomentum)
/* harmony export */ });
/* harmony import */ var _AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractOptimizer */ "./src/typescript/Network/Trainer/Optimizer/AbstractOptimizer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;
var OptimizerMomentum = /*#__PURE__*/function (_AbstractOptimizer) {
  function OptimizerMomentum() {
    var _this;
    _classCallCheck(this, OptimizerMomentum);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, OptimizerMomentum, _toConsumableArray(args));
    _defineProperty(_this, "beta", 0.9);
    return _this;
  }
  _inherits(OptimizerMomentum, _AbstractOptimizer);
  return _createClass(OptimizerMomentum, [{
    key: "optimize",
    value: function optimize(layer) {
      this.momentum(layer, this.learningRate);
    }
  }, {
    key: "setBeta",
    value: function setBeta(beta) {
      this.beta = beta;
      return this;
    }
  }, {
    key: "momentum",
    value: function momentum(layer, learningRate) {
      layer.vW = layer.gW.multiply(this.beta).add(layer.gW.multiply(1 - this.beta));
      layer.vb = layer.gb.multiply(this.beta).add(layer.gb.multiply(1 - this.beta));
      layer.W = layer.W.subtract(layer.vW.multiply(learningRate));
      layer.b = layer.b.subtract(layer.vb.multiply(learningRate));
    }
  }]);
}(_AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__.AbstractOptimizer);

/***/ },

/***/ "./src/typescript/Network/Trainer/Optimizer/OptimizerRMSProp.ts"
/*!**********************************************************************!*\
  !*** ./src/typescript/Network/Trainer/Optimizer/OptimizerRMSProp.ts ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OptimizerRMSProp: () => (/* binding */ OptimizerRMSProp)
/* harmony export */ });
/* harmony import */ var _AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractOptimizer */ "./src/typescript/Network/Trainer/Optimizer/AbstractOptimizer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
;
var OptimizerRMSProp = /*#__PURE__*/function (_AbstractOptimizer) {
  function OptimizerRMSProp() {
    var _this;
    _classCallCheck(this, OptimizerRMSProp);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _callSuper(this, OptimizerRMSProp, _toConsumableArray(args));
    _defineProperty(_this, "alpha", 1e-3);
    _defineProperty(_this, "beta", 0.9);
    return _this;
  }
  _inherits(OptimizerRMSProp, _AbstractOptimizer);
  return _createClass(OptimizerRMSProp, [{
    key: "setBeta",
    value: function setBeta(beta) {
      this.beta = beta;
      return this;
    }
  }, {
    key: "setAlpha",
    value: function setAlpha(alpha) {
      this.alpha = alpha;
      return this;
    }
  }, {
    key: "optimize",
    value: function optimize(layer) {
      this.rmsprop(layer, this.learningRate, this.alpha, this.beta);
    }
  }, {
    key: "rmsprop",
    value: function rmsprop(layer, learningRate, alpha, beta) {
      layer.sW = layer.sW.multiply(beta).add(layer.gW.pow(2).multiply(1 - beta));
      layer.sb = layer.sb.multiply(beta).add(layer.gb.pow(2).multiply(1 - beta));
      layer.W = layer.W.subtract(layer.gW.multiply(alpha).divide(layer.sW.sqrt().add(1e-8)));
      layer.b = layer.b.subtract(layer.gb.multiply(alpha).divide(layer.sb.sqrt().add(1e-8)));
    }
  }]);
}(_AbstractOptimizer__WEBPACK_IMPORTED_MODULE_0__.AbstractOptimizer);

/***/ },

/***/ "./src/typescript/Network/Trainer/Optimizer/index.ts"
/*!***********************************************************!*\
  !*** ./src/typescript/Network/Trainer/Optimizer/index.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OptimizerAdagrad: () => (/* reexport safe */ _OptimizerAdagrad__WEBPACK_IMPORTED_MODULE_2__.OptimizerAdagrad),
/* harmony export */   OptimizerAdam: () => (/* reexport safe */ _OptimizerAdam__WEBPACK_IMPORTED_MODULE_0__.OptimizerAdam),
/* harmony export */   OptimizerGradientDescent: () => (/* reexport safe */ _OptimizerGradientDescent__WEBPACK_IMPORTED_MODULE_1__.OptimizerGradientDescent),
/* harmony export */   OptimizerMomentum: () => (/* reexport safe */ _OptimizerMomentum__WEBPACK_IMPORTED_MODULE_3__.OptimizerMomentum),
/* harmony export */   OptimizerRMSProp: () => (/* reexport safe */ _OptimizerRMSProp__WEBPACK_IMPORTED_MODULE_4__.OptimizerRMSProp)
/* harmony export */ });
/* harmony import */ var _OptimizerAdam__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./OptimizerAdam */ "./src/typescript/Network/Trainer/Optimizer/OptimizerAdam.ts");
/* harmony import */ var _OptimizerGradientDescent__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./OptimizerGradientDescent */ "./src/typescript/Network/Trainer/Optimizer/OptimizerGradientDescent.ts");
/* harmony import */ var _OptimizerAdagrad__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./OptimizerAdagrad */ "./src/typescript/Network/Trainer/Optimizer/OptimizerAdagrad.ts");
/* harmony import */ var _OptimizerMomentum__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./OptimizerMomentum */ "./src/typescript/Network/Trainer/Optimizer/OptimizerMomentum.ts");
/* harmony import */ var _OptimizerRMSProp__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./OptimizerRMSProp */ "./src/typescript/Network/Trainer/Optimizer/OptimizerRMSProp.ts");







/***/ },

/***/ "./src/typescript/Network/Trainer/VocabularyTrainer.ts"
/*!*************************************************************!*\
  !*** ./src/typescript/Network/Trainer/VocabularyTrainer.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VocabularyTrainer: () => (/* binding */ VocabularyTrainer)
/* harmony export */ });
/* harmony import */ var _AbstractTrainer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AbstractTrainer */ "./src/typescript/Network/Trainer/AbstractTrainer.ts");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../types */ "./src/typescript/types.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
;


var VocabularyTrainer = /*#__PURE__*/function (_AbstractTrainer) {
  function VocabularyTrainer(network, optimizer, costFunction) {
    _classCallCheck(this, VocabularyTrainer);
    return _callSuper(this, VocabularyTrainer, [network, optimizer, costFunction]);
  }
  _inherits(VocabularyTrainer, _AbstractTrainer);
  return _createClass(VocabularyTrainer, [{
    key: "train",
    value: function train(inputDataset, tx, stride) {
      var vocabulary = inputDataset;
      if (typeof vocabulary.loop !== "function") {
        throw new Error("VocabularyTrainer.train expects a DatasetVocabulary.");
      }
      var network = this.network;
      var nextCharacter = this.network.getLastLayer().getType() === _types__WEBPACK_IMPORTED_MODULE_2__.LayerType.dense;
      var step = 0;
      this.optimizer.setBatchSize(1);
      this.optimizer.setLearningRate(this.learningRate);
      for (var iteration = 0; iteration < this.iterations; iteration += 1) {
        if (this.verbose) {
          console.log("Iteration: ".concat(iteration));
        }
        if (nextCharacter) {
          step = this.trainNextCharacter(vocabulary, network, tx, stride, iteration, step);
        } else {
          step = this.trainSequence(vocabulary, network, tx, stride, iteration, step);
        }
      }
      return this;
    }
  }, {
    key: "trainNextCharacter",
    value: function trainNextCharacter(vocabulary, network, tx, stride, iteration, step) {
      var _this = this;
      var smoothLoss = null;
      // A "<s>" vocabulary is the textgenrnn head: one line at a time.
      // tx is the maximum context, not a fixed window across the whole file.
      var yieldExamples = vocabulary.metaToken ? function (callback) {
        return vocabulary.loopLines(callback, tx, stride);
      } : function (callback) {
        return vocabulary.loop(callback, tx, stride, true);
      };
      yieldExamples(function (example, nextChar) {
        var output = null;
        try {
          if (!nextChar) {
            throw new Error("VocabularyTrainer expected the character after the window.");
          }
          output = network.forward(example);
          var loss = _this.crossEntropyVector(output, nextChar);
          smoothLoss = smoothLoss === null ? loss : smoothLoss * 0.99 + loss * 0.01;
          network.backward(example, nextChar, _this.regularization);
          output.destroy();
          output = null;
          _this.applyStep(++step);
          if (_this.verbose && _this.verboseStep > 0 && (step + 1) % _this.verboseStep === 0) {
            _this.stepCallback({
              iteration: iteration,
              loss: smoothLoss
            });
          }
        } finally {
          if (output) {
            output.destroy();
          }
          example.forEach(function (matrix) {
            return matrix.destroy();
          });
          if (nextChar) {
            nextChar.destroy();
          }
        }
      });
      return step;
    }
  }, {
    key: "trainSequence",
    value: function trainSequence(vocabulary, network, tx, stride, iteration, step) {
      var _this2 = this;
      var smoothLoss = null;
      vocabulary.loop(function (example, nextChar) {
        // The window is the input. Each step predicts the following character,
        // including the character just after the window. Stride only chooses
        // where the next window starts.
        var targets = example.slice(1);
        if (nextChar) {
          targets.push(nextChar);
        }
        try {
          if (!nextChar || targets.length !== example.length) {
            throw new Error("VocabularyTrainer expected the character after each window.");
          }
          var output = network.forward(example);
          var loss = _this2.crossEntropy(output, targets);
          smoothLoss = smoothLoss === null ? loss : smoothLoss * 0.99 + loss * 0.01;
          network.backward(example, targets, _this2.regularization);
          _this2.applyStep(++step);
          if (_this2.verbose && _this2.verboseStep > 0 && (step + 1) % _this2.verboseStep === 0) {
            _this2.stepCallback({
              iteration: iteration,
              loss: smoothLoss
            });
          }
        } finally {
          example.forEach(function (matrix) {
            return matrix.destroy();
          });
          if (nextChar && targets[targets.length - 1] === nextChar) {
            nextChar.destroy();
          }
        }
      }, tx, stride, true);
      return step;
    }
  }, {
    key: "crossEntropyVector",
    value: function crossEntropyVector(output, target) {
      var loss = new _Math__WEBPACK_IMPORTED_MODULE_1__.CalcScalar().allocate();
      _Math__WEBPACK_IMPORTED_MODULE_1__.Calc.run("algebra", "algebra_one_hot_nll", [output, target], [loss]);
      var value = loss.get()[0];
      loss.destroy();
      return value;
    }
  }, {
    key: "crossEntropy",
    value: function crossEntropy(outputs, targets) {
      if (outputs.length === 0) {
        return 0;
      }
      var loss = 0;
      for (var t = 0; t < outputs.length; t += 1) {
        loss += this.crossEntropyVector(outputs[t], targets[t]);
      }
      return loss / outputs.length;
    }
  }, {
    key: "applyStep",
    value: function applyStep(step) {
      var _this3 = this;
      this.optimizer.setT(step);
      this.network.getLayers().forEach(function (layer) {
        _this3.optimizer.optimize(layer);
      });
    }
  }]);
}(_AbstractTrainer__WEBPACK_IMPORTED_MODULE_0__.AbstractTrainer);

/***/ },

/***/ "./src/typescript/Network/Trainer/index.ts"
/*!*************************************************!*\
  !*** ./src/typescript/Network/Trainer/index.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BatchTrainer: () => (/* reexport safe */ _BatchTrainer__WEBPACK_IMPORTED_MODULE_0__.BatchTrainer),
/* harmony export */   VocabularyTrainer: () => (/* reexport safe */ _VocabularyTrainer__WEBPACK_IMPORTED_MODULE_1__.VocabularyTrainer),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _BatchTrainer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BatchTrainer */ "./src/typescript/Network/Trainer/BatchTrainer.ts");
/* harmony import */ var _VocabularyTrainer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VocabularyTrainer */ "./src/typescript/Network/Trainer/VocabularyTrainer.ts");



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  BatchTrainer: _BatchTrainer__WEBPACK_IMPORTED_MODULE_0__.BatchTrainer,
  VocabularyTrainer: _VocabularyTrainer__WEBPACK_IMPORTED_MODULE_1__.VocabularyTrainer
});

/***/ },

/***/ "./src/typescript/Network/index.ts"
/*!*****************************************!*\
  !*** ./src/typescript/Network/index.ts ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Network: () => (/* reexport safe */ _Network__WEBPACK_IMPORTED_MODULE_0__.Network)
/* harmony export */ });
/* harmony import */ var _Network__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Network */ "./src/typescript/Network/Network.ts");



/***/ },

/***/ "./src/typescript/main.ts"
/*!********************************!*\
  !*** ./src/typescript/main.ts ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Cost: () => (/* binding */ Cost),
/* harmony export */   Dataset: () => (/* binding */ Dataset),
/* harmony export */   DatasetBuilder: () => (/* binding */ DatasetBuilder),
/* harmony export */   DatasetBuilderSource: () => (/* binding */ DatasetBuilderSource),
/* harmony export */   DatasetModifier: () => (/* binding */ DatasetModifier),
/* harmony export */   Layer: () => (/* binding */ Layer),
/* harmony export */   Math: () => (/* reexport safe */ _Math__WEBPACK_IMPORTED_MODULE_0__["default"]),
/* harmony export */   NetworkBuilder: () => (/* binding */ NetworkBuilder),
/* harmony export */   Optimizer: () => (/* binding */ Optimizer),
/* harmony export */   Trainer: () => (/* reexport safe */ _Network_Trainer__WEBPACK_IMPORTED_MODULE_4__["default"]),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   load: () => (/* binding */ load)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Math */ "./src/typescript/Math/index.ts");
/* harmony import */ var _Network_Builder__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Network/Builder */ "./src/typescript/Network/Builder/index.ts");
/* harmony import */ var _Network_Layer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Network/Layer */ "./src/typescript/Network/Layer/index.ts");
/* harmony import */ var _Network_Trainer_Optimizer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Network/Trainer/Optimizer */ "./src/typescript/Network/Trainer/Optimizer/index.ts");
/* harmony import */ var _Network_Trainer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Network/Trainer */ "./src/typescript/Network/Trainer/index.ts");
/* harmony import */ var _Network_Trainer_Cost_MeanSquaredErrorCost__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Network/Trainer/Cost/MeanSquaredErrorCost */ "./src/typescript/Network/Trainer/Cost/MeanSquaredErrorCost.ts");
/* harmony import */ var _Network_Trainer_Cost_CrossEntropyCost__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Network/Trainer/Cost/CrossEntropyCost */ "./src/typescript/Network/Trainer/Cost/CrossEntropyCost.ts");
/* harmony import */ var os__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! os */ "os");
/* harmony import */ var os__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(os__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var process__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! process */ "process");
/* harmony import */ var process__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(process__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! path */ "path");
/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(path__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! module */ "module");
/* harmony import */ var module__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(module__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var _Dataset__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./Dataset */ "./src/typescript/Dataset/index.ts");
/* harmony import */ var _Dataset_Builder__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./Dataset/Builder */ "./src/typescript/Dataset/Builder/index.ts");
/* harmony import */ var _Dataset_Builder_Source__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./Dataset/Builder/Source */ "./src/typescript/Dataset/Builder/Source/index.ts");
/* harmony import */ var _Dataset_Builder_VocabularySource__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./Dataset/Builder/VocabularySource */ "./src/typescript/Dataset/Builder/VocabularySource/index.ts");
/* harmony import */ var _Dataset_Modifier__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./Dataset/Modifier */ "./src/typescript/Dataset/Modifier/index.ts");
















var NetworkBuilder = {
  NetworkBuilder: _Network_Builder__WEBPACK_IMPORTED_MODULE_1__.NetworkBuilder
};
var Layer = {
  SoftmaxLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.SoftmaxLayer,
  LogisticLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.LogisticLayer,
  PurelinLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.PurelinLayer,
  ReluLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.ReluLayer,
  TanhLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.TanhLayer,
  RNNLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.RNNLayer,
  LSTMLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.LSTMLayer,
  EmbeddingLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.EmbeddingLayer,
  ConcatenateLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.ConcatenateLayer,
  AttentionWeightedAverageLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.AttentionWeightedAverageLayer,
  LayerNormLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.LayerNormLayer,
  MultiHeadAttentionLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.MultiHeadAttentionLayer,
  GELULayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.GELULayer,
  TokenLinearLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.TokenLinearLayer,
  ResidualAddLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.ResidualAddLayer,
  LastTokenLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.LastTokenLayer,
  DenseLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.DenseLayer,
  ConvolutionLayer: _Network_Layer__WEBPACK_IMPORTED_MODULE_2__.ConvolutionLayer
};
var Optimizer = {
  OptimizerAdam: _Network_Trainer_Optimizer__WEBPACK_IMPORTED_MODULE_3__.OptimizerAdam,
  OptimizerGradientDescent: _Network_Trainer_Optimizer__WEBPACK_IMPORTED_MODULE_3__.OptimizerGradientDescent,
  OptimizerAdagrad: _Network_Trainer_Optimizer__WEBPACK_IMPORTED_MODULE_3__.OptimizerAdagrad,
  OptimizerMomentum: _Network_Trainer_Optimizer__WEBPACK_IMPORTED_MODULE_3__.OptimizerMomentum,
  OptimizerRMSProp: _Network_Trainer_Optimizer__WEBPACK_IMPORTED_MODULE_3__.OptimizerRMSProp
};
var Cost = {
  MeanSquaredErrorCost: _Network_Trainer_Cost_MeanSquaredErrorCost__WEBPACK_IMPORTED_MODULE_5__.MeanSquaredErrorCost,
  CrossEntropyCost: _Network_Trainer_Cost_CrossEntropyCost__WEBPACK_IMPORTED_MODULE_6__.CrossEntropyCost
};
var DatasetBuilder = {
  DatasetBuilder: _Dataset_Builder__WEBPACK_IMPORTED_MODULE_12__.DatasetBuilder,
  DatasetVocabularyBuilder: _Dataset_Builder__WEBPACK_IMPORTED_MODULE_12__.DatasetVocabularyBuilder
};
var Dataset = {
  Dataset: _Dataset__WEBPACK_IMPORTED_MODULE_11__.Dataset
};
var DatasetModifier = {
  MinMaxScalingDatasetModifier: _Dataset_Modifier__WEBPACK_IMPORTED_MODULE_15__.MinMaxScalingDatasetModifier,
  MissingDataDatasetModifier: _Dataset_Modifier__WEBPACK_IMPORTED_MODULE_15__.MissingDataDatasetModifier,
  ShuffleDatasetModifier: _Dataset_Modifier__WEBPACK_IMPORTED_MODULE_15__.ShuffleDatasetModifier,
  SplitDatasetModifier: _Dataset_Modifier__WEBPACK_IMPORTED_MODULE_15__.SplitDatasetModifier
};
var DatasetBuilderSource = {
  DatasetBuilderSourceCSV: _Dataset_Builder_Source__WEBPACK_IMPORTED_MODULE_13__.SourceCSV,
  DatasetVocabularyBuilderSourceTextFile: _Dataset_Builder_VocabularySource__WEBPACK_IMPORTED_MODULE_14__.TextFile
};
var _native = null;
var load = function load() {
  if (_native) return _native;
  var addonPath = path__WEBPACK_IMPORTED_MODULE_9___default().resolve(__dirname, "../build/Release/node_native_memory.node");
  var m = new (module__WEBPACK_IMPORTED_MODULE_10___default())(addonPath, null);
  m.filename = addonPath;
  process__WEBPACK_IMPORTED_MODULE_8___default().dlopen(m, addonPath, (os__WEBPACK_IMPORTED_MODULE_7___default().constants).dlopen.RTLD_NOW | (os__WEBPACK_IMPORTED_MODULE_7___default().constants).dlopen.RTLD_GLOBAL);
  _native = m.exports;
  _native.setModulePath(path__WEBPACK_IMPORTED_MODULE_9___default().resolve(__dirname, "../"));
  return _native;
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  NetworkBuilder: NetworkBuilder,
  Layer: Layer,
  Optimizer: Optimizer,
  Trainer: _Network_Trainer__WEBPACK_IMPORTED_MODULE_4__["default"],
  Cost: Cost,
  Math: _Math__WEBPACK_IMPORTED_MODULE_0__["default"],
  DatasetBuilder: DatasetBuilder,
  Dataset: Dataset,
  DatasetModifier: DatasetModifier,
  DatasetBuilderSource: DatasetBuilderSource,
  load: load
});

/***/ },

/***/ "./src/typescript/types.ts"
/*!*********************************!*\
  !*** ./src/typescript/types.ts ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LayerType: () => (/* binding */ LayerType)
/* harmony export */ });
var LayerType = /*#__PURE__*/function (LayerType) {
  LayerType["logistic"] = "logistic";
  LayerType["softmax"] = "softmax";
  LayerType["tanh"] = "tanh";
  LayerType["relu"] = "relu";
  LayerType["purelin"] = "purelin";
  LayerType["rnn"] = "rnn";
  LayerType["lstm"] = "lstm";
  LayerType["embedding"] = "embedding";
  LayerType["concatenate"] = "concatenate";
  LayerType["attention"] = "attention";
  LayerType["multihead"] = "multihead";
  LayerType["layernorm"] = "layernorm";
  LayerType["gelu"] = "gelu";
  LayerType["linear"] = "linear";
  LayerType["residual"] = "residual";
  LayerType["last"] = "last";
  LayerType["dense"] = "dense";
  LayerType["convolution"] = "convolution";
  return LayerType;
}({});

/***/ },

/***/ "csvtojson"
/*!****************************!*\
  !*** external "csvtojson" ***!
  \****************************/
(module) {

module.exports = require("csvtojson");

/***/ },

/***/ "fs"
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
(module) {

module.exports = require("fs");

/***/ },

/***/ "module"
/*!*************************!*\
  !*** external "module" ***!
  \*************************/
(module) {

module.exports = require("module");

/***/ },

/***/ "os"
/*!*********************!*\
  !*** external "os" ***!
  \*********************/
(module) {

module.exports = require("os");

/***/ },

/***/ "path"
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
(module) {

module.exports = require("path");

/***/ },

/***/ "process"
/*!**************************!*\
  !*** external "process" ***!
  \**************************/
(module) {

module.exports = require("process");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	let __webpack_exports__ = __webpack_require__("./src/typescript/main.ts");
/******/ 	module.exports = __webpack_exports__;
/******/ 	
/******/ })()
;
//# sourceMappingURL=impulse-ml.dev.js.map