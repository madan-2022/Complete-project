"use strict";
exports.__esModule = true;
var react_1 = require("react");
var react_native_1 = require("react-native");
var react_native_slider_1 = require("@miblanchard/react-native-slider");
var ColorConstants_1 = require("../../constants/ColorConstants");
var EditIcon_1 = require("../../assets/icons/EditIcon");
var react_redux_1 = require("react-redux");
var CustomText_1 = require("../CustomText/CustomText");
var react_hook_form_1 = require("react-hook-form");
var CustomInput_1 = require("../CustomInput");
var DimensionConstants_1 = require("../../constants/DimensionConstants");
var Spacing_1 = require("../Spacing");
var utils_1 = require("../../utils/utils");
var CustomSliders = function (_a) {
    var name = _a.name, minimumValue = _a.minimumValue, maximumValue = _a.maximumValue, _b = _a.step, step = _b === void 0 ? 1 : _b, _c = _a.value, value = _c === void 0 ? 0 : _c, _d = _a.header, header = _d === void 0 ? '' : _d, labelType = _a.labelType, control = _a.control, _e = _a.errorMessage, errorMessage = _e === void 0 ? '' : _e, _f = _a.disabled, disabled = _f === void 0 ? false : _f;
    var theme = react_redux_1.useSelector(function (state) { return state.theme.theme; });
    var _g = react_1.useState(false), isEditable = _g[0], setIsEditable = _g[1];
    var inputRef = react_1.useRef();
    var toggleEditable = function () {
        setIsEditable(true);
        setTimeout(function () {
            var _a;
            (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus(); // Focus the input when edit mode is enabled
        }, 100);
    };
    var handleOutsideClick = function () {
        setIsEditable(false); // Disable edit mode on outside click
        react_native_1.Keyboard.dismiss();
    };
    var renderAboveThumbComponent = function (arg) { return (react_1["default"].createElement(react_native_1.View, { style: styles.container },
        react_1["default"].createElement(react_native_1.View, { style: styles.labelContainer },
            react_1["default"].createElement(CustomText_1["default"], { fontSize: 10, fontWeight: "500", color: theme.colors.sliderTextColor }, utils_1.trimNumber(Number(arg), true) + " " + labelType)),
        react_1["default"].createElement(react_native_1.View, { style: styles.triangle }))); };
    return (react_1["default"].createElement(react_hook_form_1.Controller, { name: name, control: control, render: function (_a) {
            var _b;
            var _c = _a.field, onChange = _c.onChange, value = _c.value;
            return (react_1["default"].createElement(react_native_1.TouchableWithoutFeedback, { onPress: handleOutsideClick },
                react_1["default"].createElement(react_native_1.View, { style: styles.wrapper },
                    react_1["default"].createElement(react_native_1.View, { style: styles.rowContainer },
                        header && (react_1["default"].createElement(react_native_1.View, { style: styles.headerText },
                            react_1["default"].createElement(CustomText_1["default"], { h16: true, color: theme.colors.titleTextColor, fontWeight: "600" }, header))),
                        react_1["default"].createElement(react_native_1.View, { style: styles.rightRowContainer },
                            react_1["default"].createElement(react_native_1.View, { style: styles.textinputContainer },
                                react_1["default"].createElement(CustomInput_1["default"], { name: name, control: control, valueType: CustomInput_1.INPUT_TYPE.AMOUNT, maxLength: 16, isSlider: true, customStyles: styles === null || styles === void 0 ? void 0 : styles.customInputStyle, disabled: !isEditable, minValue: minimumValue, maxValue: maximumValue }),
                                react_1["default"].createElement(CustomText_1["default"], { h14: true, fontWeight: "500", color: theme.colors.lightGray, h14Style: { marginHorizontal: react_native_1.Platform.OS == "ios" ? 10 : 0 } }, labelType)),
                            react_1["default"].createElement(react_native_1.TouchableOpacity, { onPress: toggleEditable, style: { marginRight: 1 } },
                                react_1["default"].createElement(EditIcon_1["default"], { color: theme.colors.titleTextColor })))),
                    react_1["default"].createElement(react_native_1.View, { style: [styles.mt, { paddingHorizontal: 5 }] },
                        react_1["default"].createElement(react_native_slider_1.Slider, { step: step, value: value || 10000, minimumValue: minimumValue, maximumValue: maximumValue, onValueChange: onChange, minimumTrackStyle: {
                                backgroundColor: theme.colors.sliderChangesColor
                            }, maximumTrackStyle: {
                                backgroundColor: theme.colors.lightSliderColor
                            }, thumbTintColor: ColorConstants_1.ColorConstants.lightYellow, thumbStyle: styles.thumb, trackStyle: styles.track, renderAboveThumbComponent: function () {
                                return renderAboveThumbComponent(value);
                            } })),
                    react_1["default"].createElement(react_native_1.View, { style: styles.rowContainer },
                        react_1["default"].createElement(CustomText_1["default"], { h16: true, fontWeight: "500", color: theme.colors.ToggleWithoutSelected },
                            utils_1.trimNumber(minimumValue, true),
                            "  ",
                            labelType),
                        react_1["default"].createElement(CustomText_1["default"], { h16: true, fontWeight: "500", color: theme.colors.ToggleWithoutSelected },
                            utils_1.trimNumber(maximumValue, true),
                            " ",
                            labelType)),
                    react_1["default"].createElement(Spacing_1["default"], { height: DimensionConstants_1.DimensionConstants === null || DimensionConstants_1.DimensionConstants === void 0 ? void 0 : DimensionConstants_1.DimensionConstants.five }),
                    react_1["default"].createElement(CustomText_1["default"], { h12: true, fontWeight: "500", style: { color: (_b = theme === null || theme === void 0 ? void 0 : theme.colors) === null || _b === void 0 ? void 0 : _b.red, height: 16 } }, errorMessage && errorMessage),
                    react_1["default"].createElement(Spacing_1["default"], { height: DimensionConstants_1.DimensionConstants === null || DimensionConstants_1.DimensionConstants === void 0 ? void 0 : DimensionConstants_1.DimensionConstants.five }))));
        } }));
};
exports["default"] = CustomSliders;
var styles = react_native_1.StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        bottom: -5,
        alignSelf: 'center',
        paddingHorizontal: 10
    },
    labelContainer: {
        backgroundColor: ColorConstants_1.ColorConstants.lightYellow,
        marginEnd: 10,
        paddingHorizontal: 5,
        paddingVertical: 5,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center'
    },
    triangle: {
        borderLeftWidth: 5,
        borderRightWidth: 5,
        borderTopWidth: 5,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: ColorConstants_1.ColorConstants.lightYellow
    },
    mt: { marginTop: 30 },
    wrapper: { justifyContent: 'center', flex: 1 },
    rightRowContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 5,
        marginTop: 11
    },
    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    textinputContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: ColorConstants_1.ColorConstants.borderColor,
        paddingHorizontal: 5
    },
    thumb: {
        borderColor: '#FECB26',
        borderWidth: 3,
        width: 22,
        height: 22,
        borderRadius: 15
    },
    track: { height: 12, width: '95%', borderRadius: 20, alignSelf: 'center' },
    headerText: { width: '50%' },
    customInputStyle: {
        minHeight: 15,
        alignItems: "center",
        // top: 0.5,
        marginTop: 4,
        paddingVertical: 0,
        height: 18,
        backgroundColor: "white"
    }
});
