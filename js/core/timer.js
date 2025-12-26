/**
 * 计时器模块
 * 负责精确计时和进度管理
 */

class Timer {
    constructor() {
        this.startTime = null;
        this.intervalId = null;
        this.callbacks = {
            onTick: null,
            onFinish: null
        };
    }

    /**
     * 启动计时器
     * @param {Function} onTick - 每秒回调函数
     * @param {Function} onFinish - 完成回调函数
     */
    start(onTick = null, onFinish = null) {
        this.startTime = Date.now();
        this.callbacks.onTick = onTick;
        this.callbacks.onFinish = onFinish;

        // 每秒更新一次
        this.intervalId = setInterval(() => {
            const elapsed = this.getElapsedTime();
            if (this.callbacks.onTick) {
                this.callbacks.onTick(elapsed);
            }
        }, 1000);

        // 立即调用一次
        if (this.callbacks.onTick) {
            this.callbacks.onTick(0);
        }
    }

    /**
     * 停止计时器
     */
    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }

        if (this.callbacks.onFinish) {
            const totalTime = this.getElapsedTime();
            this.callbacks.onFinish(totalTime);
        }
    }

    /**
     * 获取已过时间（秒）
     * @returns {number} 已过时间（秒）
     */
    getElapsedTime() {
        if (!this.startTime) return 0;
        return Math.floor((Date.now() - this.startTime) / 1000);
    }

    /**
     * 格式化时间为 MM:SS
     * @param {number} seconds - 秒数
     * @returns {string} 格式化后的时间字符串
     */
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    /**
     * 重置计时器
     */
    reset() {
        this.stop();
        this.startTime = null;
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Timer;
}
