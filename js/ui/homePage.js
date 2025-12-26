/**
 * 首页UI逻辑
 * 负责首页的交互和数据显示
 */

class HomePage {
    constructor(dataManager) {
        this.dataManager = dataManager;
        this.selectedMode = null;
        this.init();
    }

    /**
     * 初始化首页
     */
    init() {
        this.bindEvents();
        this.updateBestScores();
    }

    /**
     * 绑定事件
     */
    bindEvents() {
        // 模式选择
        document.querySelectorAll('.mode-item').forEach(item => {
            item.addEventListener('click', (e) => this.handleModeSelect(e));
        });

        // 开始按钮
        const startBtn = document.getElementById('startBtn');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.handleStart());
        }
    }

    /**
     * 处理模式选择
     * @param {Event} e - 点击事件
     */
    handleModeSelect(e) {
        const modeItem = e.currentTarget;
        const mode = modeItem.dataset.mode;

        // 取消之前的选择
        document.querySelectorAll('.mode-item').forEach(item => {
            item.classList.remove('selected');
        });

        // 选择当前模式
        modeItem.classList.add('selected');
        this.selectedMode = parseInt(mode);

        // 启用开始按钮
        const startBtn = document.getElementById('startBtn');
        startBtn.disabled = false;
        startBtn.textContent = '🚀 开始练习';
    }

    /**
     * 处理开始练习
     */
    handleStart() {
        if (!this.selectedMode) {
            alert('请先选择一个练习模式！');
            return;
        }

        // 触发自定义事件
        const event = new CustomEvent('startExercise', {
            detail: { questionCount: this.selectedMode }
        });
        document.dispatchEvent(event);
    }

    /**
     * 更新最佳成绩显示
     */
    updateBestScores() {
        console.log('更新最佳成绩显示');
        const modes = [15, 25, 35];
        modes.forEach(mode => {
            const bestScore = this.dataManager.getTodayBestScore(mode);
            console.log(`模式${mode}的最佳成绩:`, bestScore);
            const elementId = `bestScore${mode}`;
            const element = document.getElementById(elementId);

            if (element) {
                if (bestScore) {
                    element.textContent = `${bestScore.totalScore}分`;
                    element.style.display = 'block';
                } else {
                    element.style.display = 'none';
                }
            }
        });
    }

    /**
     * 重置页面状态
     */
    reset() {
        this.selectedMode = null;
        document.querySelectorAll('.mode-item').forEach(item => {
            item.classList.remove('selected');
        });

        const startBtn = document.getElementById('startBtn');
        startBtn.disabled = true;
        startBtn.textContent = '🚀 开始练习';

        this.updateBestScores();
    }

    /**
     * 显示首页
     */
    show() {
        document.getElementById('homePage').classList.remove('hidden');
        document.getElementById('exercisePage').classList.add('hidden');
        document.getElementById('resultPage').classList.add('hidden');
        this.updateBestScores();
    }

    /**
     * 隐藏首页
     */
    hide() {
        document.getElementById('homePage').classList.add('hidden');
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HomePage;
}
