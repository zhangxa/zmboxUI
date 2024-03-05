/*
 * @Descripttion : 日 选择器
 * @Versions     : 0.1
 * @Author       : foxui team
 * @Date         : 2022-03-05 21:28:14
 * @LastEditors  : Please set LastEditors
 * @LastEditTime : 2023-02-28 16:57:01
 */

import { Picker } from './picker';

function Pickerdate() {
    Picker.call(this);
    this.FILL_INPUT_HANDLE = '.foxui-date-picker .foxui-date-table .available';
    this.JUMP_YEAR_HANDLE = '.foxui-date-picker .foxui-picker-body__month .foxui-picker-header .year, .foxui-date-picker .foxui-picker-body__date .foxui-picker-header .year';
    this.JUMP_MONTH_HANDLE = '.foxui-date-picker .foxui-picker-body__year .foxui-picker-content .available, .foxui-date-picker .foxui-picker-body__date .foxui-picker-header .month';
    this.JUMP_DATE_HANDLE = '.foxui-date-picker .foxui-picker-body__month .foxui-picker-content .available';
    // 当前组件使用
    this.HANDLE = '.foxui-date-picker .foxui-picker-handle:not(.is-disabled)';
}

Object.setPrototypeOf(Pickerdate.prototype, Picker.prototype);

Pickerdate.prototype._init = function () {
    this._bindToggle();
    this._bindFillInput();
    this._bindJumpYear();
    this._bindJumpMonth();
    this._bindJumpDate();
};

Pickerdate.prototype._topHtml = function () {
    return '';
};

Pickerdate.prototype._bodyHtml = function (handle) {
    let inputValue = $(handle).find('input').val(),
        dateArr = [];
    if (inputValue) {
        dateArr = inputValue.split('-');
    }

    let bodyYearHtml = this._bodyYearHtml({ inputValue, year: dateArr[0] }, true);
    let bodyMonthHtml = this._bodyMonthHtml({ inputValue, year: dateArr[0], month: dateArr[1] }, true);
    let bodyDateHtml = this._bodyDateHtml({ inputValue, year: dateArr[0], month: dateArr[1], date: dateArr[2] });

    return bodyYearHtml + bodyMonthHtml + bodyDateHtml;
};

Pickerdate.prototype._bottomHtml = function () {
    return '';
};

let pickerdate = new Pickerdate();

export { pickerdate };
