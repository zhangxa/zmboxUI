/*
 * @Descripttion : select 组件
 * @Versions     : 0.1
 * @Author       : foxui team
 * @Date         : 2022-02-18 20:46:07
 * @LastEditors  : Please set LastEditors
 * @LastEditTime : 2023-02-28 17:05:48
 */

import { Popper } from './popper';
import { dialog } from './dialog';
import { observer } from './common/observer';

function Select() {
    Popper.call(this);
    this.HANDLE = '.foxui-select-handle:not(.is-disabled)';
    this.MENU = '.foxui-select-menu';
    this.ITEM = '.foxui-select-item:not(.multiple)';
    this.CLEAR_HANDLE = '.foxui-select-handle:not(.is-disabled)';
    this.CLEAR = '.foxui-select-handle .foxui-icon-cuowu-o'; // 当前组件清空 icon
    // 当前组件使用
    this.MULTIPLE = '.foxui-select-item.multiple';
    this.ACTIVE = '.foxui-select-item.multiple.is-active';
    this.SETTABLE_HANDLE = '.foxui-select-settable .foxui-select-handle input';
    this.SET_HANDLE = '.foxui-select-settable .foxui-select-set';
    this.SETTABLE_CONTAINER = '.foxui-select-settable';
}

Object.setPrototypeOf(Select.prototype, Popper.prototype);

Select.prototype._init = function () {
    this._bindToggle();
    this._bindConfirm();
    this._bindMultiple();
    this._bindSettable();
    this._bindClearInput();
    this._bindSet();
};

/**
 * @description: 绑定多选
 * @return {*}
 * @Date: 2022-06-10 11:31:31
 */
Select.prototype._bindMultiple = function () {
    let that = this;
    $(document).on('click', this.MULTIPLE, function () {
        let $menu = $(this).closest(that.MENU),
            $input = $menu.siblings(that.HANDLE).find('input');

        let isActive = $(this).is('.is-active');
        if (isActive) {
            $(this).removeClass('is-active');
        } else {
            $(this).addClass('is-active');
        }

        let idArr = [],
            valueArr = [];
        $menu.find(that.ACTIVE).each(function () {
            idArr.push($(this).attr('data-id'));
            valueArr.push($(this).text());
        });
        $input.val(valueArr.join(',')).attr('data-ids', idArr.join(','));

        return false;
    });
};

/**
 * @description: 绑定输入弹框显示或隐藏
 * @return {*}
 * @Date: 2022-06-10 11:30:58
 */
Select.prototype._bindSettable = function () {
    let that = this;
    $(document).on('input', this.SETTABLE_HANDLE, function () {
        let $this = $(this);
        let $menu = $this.closest(that.HANDLE).siblings(that.MENU);
        let len = $this.val().length;

        if (len > 0) {
            $menu.css('display', 'none');
        } else {
            $menu.css('display', 'block');
        }

        // 多选项 移除 is-active 类
        $menu.find(that.ACTIVE).removeClass('is-active');
        // 单选项 删除 id
        $this.attr('data-id') && $this.attr('data-id', '');
        // 多选项 删除 ids
        $this.attr('data-ids') && $this.attr('data-ids', '');
    });
};

/**
 * @description: 绑定点击设置
 * @return {*}
 * @Date: 2022-06-10 11:30:39
 */
Select.prototype._bindSet = function () {
    let that = this;
    $(document).on('click', this.SET_HANDLE, function (event) {
        event.stopPropagation();
        // 关闭所有的 menus
        that._clearMenus();

        // 获取选项数据
        let $this = $(this),
            $container = $this.closest(that.SETTABLE_CONTAINER),
            $items = $container.find(that.ITEM),
            title = $container.attr('data-title'),
            selectList = [], // 保存选项id、文字
            textList = []; // 获取选项文字

        $items.each(function () {
            let $item = $(this),
                id = $item.attr('data-id'),
                text = $item.text();
            selectList.push({ id, text });
            textList.push(text);
        });

        // 弹出框
        dialog({
            title: `添加${title ? ' ' + title + ' ' : ''}预置值`,
            content: `${that._setHtml(textList.join('\n'))}`,
            cancelText: '取消',
            confirmText: '确定',
            width: '550px',
            buttonSize: 'small',
            buttonAlign: 'center',
            longButton: true,
            border: true,
            confirm: function (callback) {
                let value = $('body > .foxui-dialog__wrapper .foxui-select-settable-form textarea').val(),
                    valueList = value.split('\n'),
                    dataList = [];

                valueList.forEach((item, index) => {
                    dataList[index] = {
                        id: selectList && selectList[index] && selectList[index].id ? selectList[index].id : '',
                        text: item,
                    };
                });
                // 发布消息
                observer._publiced('select', { dataList, id: $container.attr('id') ? $container.attr('id') : '' });
                // 关闭对话框
                callback();
            },
        });
    });
};

/**
 * @description: 设置弹出框 HTML
 * @param {*} value
 * @return {*}
 * @Date: 2022-06-10 11:30:26
 */
Select.prototype._setHtml = function (value) {
    return [
        '<div class="foxui-select-settable-form">',
        '<div class="foxui-textarea">',
        `<textarea autocomplete="off" rows="4" placeholder="">${value || ''}</textarea>`,
        '</div>',
        '<p>每一行是一个选项，添加一个新的选项，先按回车换行填写</p>',
        '</div>',
    ].join('');
};

/**
 * @description: 添加订阅者
 * @param {*} callback
 * @return {*}
 * @Date: 2022-06-10 11:34:40
 */
Select.prototype.$on = function (callback) {
    observer._subscribe('select', callback);
};

/**
 * @description: 取消订阅
 * @param {*} callback
 * @return {*}
 * @Date: 2022-06-10 11:35:09
 */
Select.prototype.$off = function (callback) {
    observer._unsubscribe('select', callback);
};

let select = new Select();

export { select };
