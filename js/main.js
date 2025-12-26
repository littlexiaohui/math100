/**
 * 主入口文件
 * 负责初始化应用和协调各模块
 */

class MathTrainerApp {
    constructor() {
        // 初始化核心模块
        this.questionGenerator = new QuestionGenerator();
        this.timer = new Timer();
        this.answerValidator = new AnswerValidator();
        this.dataManager = new DataManager();
        this.wrongQuestionManager = new WrongQuestionManager(this.dataManager);
        this.scoreCalculator = new ScoreCalculator();

        // 初始化UI模块
        this.homePage = new HomePage(this.dataManager);
        this.exercisePage = new ExercisePage(
            this.questionGenerator,
            this.timer,
            this.answerValidator
        );
        this.resultPage = new ResultPage(this.scoreCalculator);

        this.init();
    }

    /**
     * 初始化应用
     */
    init() {
        this.bindEvents();
        this.showHomePage();
    }

    /**
     * 绑定全局事件
     */
    bindEvents() {
        // 开始练习事件
        document.addEventListener('startExercise', (e) => {
            this.handleStartExercise(e.detail.questionCount);
        });

        // 完成练习事件
        document.addEventListener('finishExercise', (e) => {
            this.handleFinishExercise(e.detail);
        });

        // 重新开始事件
        document.addEventListener('restartExercise', () => {
            this.handleRestartExercise();
        });

        // 返回首页事件
        document.addEventListener('backToHome', () => {
            this.handleBackToHome();
        });
    }

    /**
     * 处理开始练习
     * @param {number} questionCount - 题目数量
     */
    handleStartExercise(questionCount) {
        // 重置所有状态
        this.resetAllPages();

        // 隐藏首页，显示答题页
        this.homePage.hide();

        // 开始练习
        this.exercisePage.start(questionCount);
    }

    /**
     * 处理完成练习
     * @param {Object} exerciseData - 练习数据
     */
    handleFinishExercise(exerciseData) {
        console.log('handleFinishExercise 被调用', exerciseData);
        // 隐藏答题页，显示结果页
        this.exercisePage.hide();

        // 保存练习记录
        this.saveExerciseRecord(exerciseData);

        // 记录错题
        this.recordWrongQuestions(exerciseData);

        // 显示结果
        this.resultPage.showResult(exerciseData);
    }

    /**
     * 记录错题
     * @param {Object} exerciseData - 练习数据
     */
    recordWrongQuestions(exerciseData) {
        const wrongQuestions = exerciseData.questions.filter(q => !q.isCorrect);
        wrongQuestions.forEach(q => {
            this.wrongQuestionManager.recordWrongQuestion(q, q.userAnswer);
        });
    }

    /**
     * 保存练习记录
     * @param {Object} exerciseData - 练习数据
     */
    saveExerciseRecord(exerciseData) {
        const record = {
            id: this.generateId(),
            date: new Date().toISOString().split('T')[0],
            questionCount: exerciseData.questionCount,
            startTime: Date.now() - exerciseData.totalTime * 1000,
            endTime: Date.now(),
            totalScore: this.scoreCalculator.calculateTotalScore(
                exerciseData.questionCount,
                exerciseData.correctCount
            ),
            correctCount: exerciseData.correctCount,
            wrongCount: exerciseData.wrongCount,
            questions: exerciseData.questions,
            totalTime: exerciseData.totalTime
        };

        this.dataManager.saveExerciseRecord(record);
    }

    /**
     * 处理重新开始
     */
    handleRestartExercise() {
        // 重置所有状态
        this.resetAllPages();

        // 返回首页
        this.showHomePage();
    }

    /**
     * 处理返回首页
     */
    handleBackToHome() {
        // 重置所有状态
        this.resetAllPages();

        // 显示首页
        this.showHomePage();
    }

    /**
     * 显示首页
     */
    showHomePage() {
        this.homePage.show();
    }

    /**
     * 重置所有页面状态
     */
    resetAllPages() {
        this.homePage.reset();
        this.exercisePage.reset();
        this.resultPage.reset();
    }

    /**
     * 生成唯一ID
     * @returns {string} 唯一ID
     */
    generateId() {
        return 'rec_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    /**
     * 获取应用信息
     * @returns {Object} 应用信息
     */
    getAppInfo() {
        return {
            name: 'Math100 - 小学生数学训练器',
            version: '1.0.0',
            storageInfo: this.dataManager.getStorageInfo(),
            wrongQuestionStats: this.wrongQuestionManager.getWrongQuestionStats()
        };
    }

    /**
     * 调试模式
     */
    enableDebugMode() {
        console.log('=== Math100 Debug Info ===');
        console.log('App Info:', this.getAppInfo());
        console.log('Exercise Records:', this.dataManager.getExerciseRecords());
        console.log('Wrong Questions:', this.dataManager.getWrongQuestions());
        console.log('============================');
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    // 创建应用实例
    window.mathTrainer = new MathTrainerApp();

    // 启用调试模式（开发环境）
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.mathTrainer.enableDebugMode();

        // 将实例暴露到全局，方便调试
        window.debug = {
            app: window.mathTrainer,
            dataManager: window.mathTrainer.dataManager,
            wrongQuestionManager: window.mathTrainer.wrongQuestionManager
        };
    }
});

// 导出模块（如果需要）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MathTrainerApp;
}
