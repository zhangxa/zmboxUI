/*
 * @Descripttion : 观察者模式（又名订阅者模式）
 * @Author       : QianFox Team
 * @Date         : 2022-04-18 13:21:55
 * @LastEditors  : QianFox Team
 * @LastEditTime : 2024-02-23 18:45:12
 */

import { scrollspy } from '../scrollspy';

function Observer() {
    this.customers = {};
}

Observer.prototype._init = function () {
    this._domMutation();
};

/**
 * @description: 为订阅对象订阅消息类型
 * @param {*} customer     观察行为
 * @param {*} fn           观察行业发生之后，回调函数
 * @return {*}
 * @Date: 2022-04-18 13:59:48
 */
Observer.prototype._subscribe = function (customer, fn) {
    // 观察对象是否存在，不存在则创建一个数据
    if (!this.customers[customer]) {
        this.customers[customer] = [];
    }
    // 观察者是否存在，不存在添加，存在则替换
    let index = this.customers[customer].indexOf(fn);
    if (index === -1) {
        this.customers[customer].push(fn);
    } else {
        this.customers[customer][index] = fn;
    }
};

/**
 * @description: 为订阅对象取消消息订阅
 * @param {*} customer
 * @param {*} fn
 * @return {*}
 * @Date: 2022-04-18 14:35:48
 */
Observer.prototype._unsubscribe = function (customer, fn) {
    if (!this.customers[customer]) return;
    if (!fn) {
        this.customers[customer] = null;
    } else {
        this.customers[customer] = this.customers[customer].filter(item => item !== fn);
    }
};

/**
 * @description: 订阅消息发布接口
 * @param {*} customer
 * @return {*}
 * @Date: 2022-04-18 14:35:40
 */
Observer.prototype._publiced = function (customer, data) {
    if (!this.customers[customer]) return;
    this.customers[customer].forEach(item => {
        item(data);
    });
};

Observer.prototype._domMutation = function () {
    // 创建一个新的MutationObserver实例
    const observer = new MutationObserver(() => {
        // 节点树发生了变化，在这里执行你的代码
        scrollspy.init();
    });

    // 配置观察器
    observer.observe(document.body, {
        childList: true,
        subtree: true,
    });
};

let observer = new Observer();

export { observer };
