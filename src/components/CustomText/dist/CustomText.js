"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
exports.__esModule = true;
var react_1 = require("react");
var react_native_1 = require("react-native");
var ColorConstants_1 = require("../../constants/ColorConstants");
var DimensionConstants_1 = require("../../constants/DimensionConstants");
var i18next_1 = require("i18next");
var fontFamilies = {
    karbon: {
        hairline: 'Karbon-Hairline',
        thin: 'Karbon-Thin',
        light: 'Karbon-Light',
        regular: 'Karbon-Regular',
        medium: 'Karbon-Medium',
        semibold: 'Karbon-Semibold',
        bold: 'Karbon-Bold'
    },
    luma: {
        light: 'Luma-Light',
        regular: 'Luma-Regular',
        semibold: 'Luma-SemiBold',
        thin: 'Luma-Thin'
    }
};
var CustomText = function (_a) {
    var h1 = _a.h1, h2 = _a.h2, h3 = _a.h3, h4 = _a.h4, h8 = _a.h8, h12 = _a.h12, h14 = _a.h14, h15 = _a.h15, h16 = _a.h16, h18 = _a.h18, h20 = _a.h20, h22 = _a.h22, h24 = _a.h24, h26 = _a.h26, h27 = _a.h27, h28 = _a.h28, h30 = _a.h30, h1Style = _a.h1Style, h2Style = _a.h2Style, h3Style = _a.h3Style, h4Style = _a.h4Style, h8Style = _a.h8Style, h12Style = _a.h12Style, h14Style = _a.h14Style, h15Style = _a.h15Style, h16Style = _a.h16Style, h18Style = _a.h18Style, h20Style = _a.h20Style, h22Style = _a.h22Style, h24Style = _a.h24Style, h26Style = _a.h26Style, h27Style = _a.h27Style, h28Style = _a.h28Style, h30Style = _a.h30Style, style = _a.style, fontWeight = _a.fontWeight, color = _a.color, fontFamily = _a.fontFamily, fontSize = _a.fontSize, children = _a.children, rest = __rest(_a, ["h1", "h2", "h3", "h4", "h8", "h12", "h14", "h15", "h16", "h18", "h20", "h22", "h24", "h26", "h27", "h28", "h30", "h1Style", "h2Style", "h3Style", "h4Style", "h8Style", "h12Style", "h14Style", "h15Style", "h16Style", "h18Style", "h20Style", "h22Style", "h24Style", "h26Style", "h27Style", "h28Style", "h30Style", "style", "fontWeight", "color", "fontFamily", "fontSize", "children"]);
    var isArabic = i18next_1["default"].language === 'ar'; // Detect the language using i18next
    var selectedFontFamilies = isArabic
        ? fontFamilies.luma
        : fontFamilies.karbon;
    var defaultStyles = react_native_1.StyleSheet.create({
        h1: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.thirtyTwo,
            fontFamily: selectedFontFamilies.bold
        },
        h2: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twentyEight,
            fontFamily: selectedFontFamilies.regular
        },
        h3: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twentyFour,
            fontFamily: selectedFontFamilies.bold
        },
        h4: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twenty,
            fontFamily: selectedFontFamilies.regular
        },
        h8: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.eight,
            fontFamily: selectedFontFamilies.semibold
        },
        h12: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twelve,
            fontFamily: selectedFontFamilies.regular
        },
        h14: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.fourteen,
            fontFamily: selectedFontFamilies.bold
        },
        h15: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.fifteen,
            fontFamily: selectedFontFamilies.regular
        },
        h16: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.sixteen,
            fontFamily: selectedFontFamilies.regular
        },
        h18: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.eighteen,
            fontFamily: selectedFontFamilies.regular
        },
        h20: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twenty,
            fontFamily: selectedFontFamilies.regular
        },
        h22: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twentyTwo,
            fontFamily: selectedFontFamilies.regular
        },
        h24: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twentyFour,
            fontFamily: selectedFontFamilies.regular
        },
        h26: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twentySix,
            fontFamily: selectedFontFamilies.regular
        },
        h27: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twentySeven,
            fontFamily: selectedFontFamilies.regular
        },
        h28: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.twentySeven,
            fontFamily: selectedFontFamilies.regular
        },
        h30: {
            color: ColorConstants_1.ColorConstants.white,
            fontSize: DimensionConstants_1.DimensionConstants.thirty,
            fontFamily: selectedFontFamilies.regular
        }
    });
    var textStyle = {};
    // Apply default styles based on heading props
    if (h1)
        textStyle = __assign(__assign({}, defaultStyles.h1), h1Style);
    else if (h2)
        textStyle = __assign(__assign({}, defaultStyles.h2), h2Style);
    else if (h3)
        textStyle = __assign(__assign({}, defaultStyles.h3), h3Style);
    else if (h4)
        textStyle = __assign(__assign({}, defaultStyles.h4), h4Style);
    else if (h8)
        textStyle = __assign(__assign({}, defaultStyles.h8), h8Style);
    else if (h12)
        textStyle = __assign(__assign({}, defaultStyles.h12), h12Style);
    else if (h14)
        textStyle = __assign(__assign({}, defaultStyles.h14), h14Style);
    else if (h15)
        textStyle = __assign(__assign({}, defaultStyles.h15), h15Style);
    else if (h16)
        textStyle = __assign(__assign({}, defaultStyles.h16), h16Style);
    else if (h18)
        textStyle = __assign(__assign({}, defaultStyles.h18), h18Style);
    else if (h20)
        textStyle = __assign(__assign({}, defaultStyles.h20), h20Style);
    else if (h22)
        textStyle = __assign(__assign({}, defaultStyles.h22), h22Style);
    else if (h24)
        textStyle = __assign(__assign({}, defaultStyles.h24), h24Style);
    else if (h26)
        textStyle = __assign(__assign({}, defaultStyles.h26), h26Style);
    else if (h27)
        textStyle = __assign(__assign({}, defaultStyles.h27), h27Style);
    else if (h28)
        textStyle = __assign(__assign({}, defaultStyles.h28), h28Style);
    else if (h30)
        textStyle = __assign(__assign({}, defaultStyles.h30), h30Style);
    // Map fontWeight to a corresponding fontFamily if no custom fontFamily is provided
    if (fontFamily) {
        textStyle.fontFamily = fontFamily;
    }
    else if (fontWeight) {
        switch (fontWeight) {
            case '100':
            case 'ultralight':
                textStyle.fontFamily = selectedFontFamilies.hairline;
                break;
            case '200':
            case 'thin':
                textStyle.fontFamily = selectedFontFamilies.thin;
                break;
            case '300':
            case 'light':
                textStyle.fontFamily = selectedFontFamilies.light;
                break;
            case '400':
            case 'normal':
                textStyle.fontFamily = selectedFontFamilies.regular;
                break;
            case '500':
            case 'medium':
                textStyle.fontFamily = selectedFontFamilies.medium;
                break;
            case '600':
            case 'semibold':
                textStyle.fontFamily = selectedFontFamilies.semibold;
                break;
            case '700':
            case 'bold':
                textStyle.fontFamily = selectedFontFamilies.bold;
                break;
            case '800':
            case 'heavy':
                // Map 800 to bold as you don't have a heavier font
                textStyle.fontFamily = selectedFontFamilies.bold;
                break;
            case '900':
                // Assuming 'bold' can be used as a fallback for very heavy weights
                textStyle.fontFamily = selectedFontFamilies.bold;
                break;
            default:
                textStyle.fontFamily = selectedFontFamilies.regular;
                break;
        }
    }
    // Apply other styles
    if (color)
        textStyle.color = color;
    if (fontSize)
        textStyle.fontSize = fontSize;
    var combinedStyle = react_native_1.StyleSheet.flatten([textStyle, style]);
    return (react_1["default"].createElement(react_native_1.Text, __assign({ style: combinedStyle }, rest), children));
};
exports["default"] = CustomText;
