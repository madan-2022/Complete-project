"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
var react_1 = require("react");
var react_native_1 = require("react-native");
var CustomText_1 = require("../CustomText/CustomText");
var DimensionConstants_1 = require("../../constants/DimensionConstants");
var react_redux_1 = require("react-redux");
var react_i18next_1 = require("react-i18next");
var Spacing_1 = require("../Spacing");
var CountDownTimer = function (props) {
    var _a, _b, _c;
    var initialTime = props === null || props === void 0 ? void 0 : props.resendTimer; // 3 minutes for testing
    var _d = react_1.useState(initialTime), time = _d[0], setTime = _d[1];
    var theme = react_redux_1.useSelector(function (state) { return state.theme.theme; });
    var t = react_i18next_1.useTranslation().t;
    var _e = react_1.useState(true), isActive = _e[0], setIsActive = _e[1];
    var dispatch = react_redux_1.useDispatch();
    react_1.useEffect(function () {
        var timer;
        if (isActive) {
            timer = setInterval(function () {
                setTime(function (prevTime) {
                    if (prevTime <= 0) {
                        clearInterval(timer);
                        setIsActive(false);
                        return 0;
                    }
                    return prevTime - 1;
                });
            }, 1000);
        }
        return function () { return clearInterval(timer); };
    }, [isActive]);
    var formatTime = function (seconds) {
        var minutes = Math.floor(seconds / 60);
        var secs = seconds % 60;
        return String(minutes).padStart(2, '0') + ":" + String(secs).padStart(2, '0');
    };
    var isDisabled = time > 0;
    var resendVerifyCode = function () { return __awaiter(void 0, void 0, void 0, function () {
        var newCnt;
        return __generator(this, function (_a) {
            if (props === null || props === void 0 ? void 0 : props.resentOTP) {
                newCnt = (props === null || props === void 0 ? void 0 : props.resentOTP) - 1;
                props === null || props === void 0 ? void 0 : props.setResendOtp(newCnt);
                props === null || props === void 0 ? void 0 : props.setResendTimer(props === null || props === void 0 ? void 0 : props.TIMER_DURATION);
                setTime(props === null || props === void 0 ? void 0 : props.TIMER_DURATION);
                setIsActive(true);
                props === null || props === void 0 ? void 0 : props.setRetryCount(0);
            }
            return [2 /*return*/];
        });
    }); };
    return (react_1["default"].createElement(react_native_1.View, { style: styles.container },
        !(props === null || props === void 0 ? void 0 : props.NoText) || props.isError ? (react_1["default"].createElement(react_1["default"].Fragment, null,
            react_1["default"].createElement(CustomText_1["default"], { h16: true, fontWeight: "900", style: { textAlign: 'center', textDecorationLine: 'underline' }, color: isDisabled
                    ? (_a = theme === null || theme === void 0 ? void 0 : theme.colors) === null || _a === void 0 ? void 0 : _a.lightGray : (_b = theme === null || theme === void 0 ? void 0 : theme.colors) === null || _b === void 0 ? void 0 : _b.primaryColor, 
                // onPress={!isDisabled ? resetTimer : undefined}
                onPress: resendVerifyCode }, (props === null || props === void 0 ? void 0 : props.isOtp) ? 'Resend OTP' : t('RegisterAccount.ResendCode')),
            react_1["default"].createElement(Spacing_1["default"], { height: DimensionConstants_1.DimensionConstants.eight }))) : (react_1["default"].createElement(react_1["default"].Fragment, null)),
        react_1["default"].createElement(CustomText_1["default"], { h16: true, fontWeight: '700', color: (_c = theme === null || theme === void 0 ? void 0 : theme.colors) === null || _c === void 0 ? void 0 : _c.timergray, h16Style: styles.timerText }, formatTime(time))));
};
var styles = react_native_1.StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    timerText: {
        marginBottom: DimensionConstants_1.DimensionConstants.twenty
    },
    textUnderLine: {
        height: 1,
        width: 86,
        alignSelf: 'center',
        marginBottom: 10
    }
});
exports["default"] = CountDownTimer;
