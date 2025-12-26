/**
 * 数据管理器
 * 负责本地存储的读写操作
 */

class DataManager {
    constructor() {
        this.storage = window.localStorage;
        this.keys = {
            EXERCISE_RECORDS: 'math100_exercise_records',
            WRONG_QUESTIONS: 'math100_wrong_questions',
            USER_SETTINGS: 'math100_user_settings'
        };
    }

    /**
     * 保存练习记录
     * @param {Object} record - 练习记录
     */
    saveExerciseRecord(record) {
        try {
            const records = this.getExerciseRecords();
            records.push(record);
            this.storage.setItem(this.keys.EXERCISE_RECORDS, JSON.stringify(records));
        } catch (error) {
            console.error('保存练习记录失败:', error);
        }
    }

    /**
     * 获取所有练习记录
     * @returns {Array} 练习记录数组
     */
    getExerciseRecords() {
        try {
            const data = this.storage.getItem(this.keys.EXERCISE_RECORDS);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('获取练习记录失败:', error);
            return [];
        }
    }

    /**
     * 获取今日最佳成绩
     * @param {number} questionCount - 题目数量
     * @returns {Object|null} 最佳成绩记录
     */
    getTodayBestScore(questionCount) {
        try {
            const records = this.getExerciseRecords();
            const today = new Date().toISOString().split('T')[0];

            const todayRecords = records.filter(record =>
                record.date === today && record.questionCount === questionCount
            );

            if (todayRecords.length === 0) return null;

            // 返回最高分记录
            return todayRecords.reduce((best, current) =>
                current.totalScore > best.totalScore ? current : best
            );
        } catch (error) {
            console.error('获取今日最佳成绩失败:', error);
            return null;
        }
    }

    /**
     * 保存错题
     * @param {Object} wrongQuestion - 错题对象
     */
    saveWrongQuestion(wrongQuestion) {
        try {
            const wrongQuestions = this.getWrongQuestions();
            const existingIndex = wrongQuestions.findIndex(q =>
                q.question.id === wrongQuestion.question.id
            );

            if (existingIndex >= 0) {
                // 更新已存在的错题
                wrongQuestions[existingIndex].wrongCount++;
                wrongQuestions[existingIndex].lastWrongDate = new Date().toISOString();
            } else {
                // 添加新错题
                wrongQuestions.push({
                    ...wrongQuestion,
                    wrongCount: 1,
                    lastWrongDate: new Date().toISOString(),
                    difficulty: 1
                });
            }

            this.storage.setItem(this.keys.WRONG_QUESTIONS, JSON.stringify(wrongQuestions));
        } catch (error) {
            console.error('保存错题失败:', error);
        }
    }

    /**
     * 获取所有错题
     * @returns {Array} 错题数组
     */
    getWrongQuestions() {
        try {
            const data = this.storage.getItem(this.keys.WRONG_QUESTIONS);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('获取错题失败:', error);
            return [];
        }
    }

    /**
     * 删除错题
     * @param {string} questionId - 题目ID
     */
    deleteWrongQuestion(questionId) {
        try {
            const wrongQuestions = this.getWrongQuestions();
            const filtered = wrongQuestions.filter(q => q.question.id !== questionId);
            this.storage.setItem(this.keys.WRONG_QUESTIONS, JSON.stringify(filtered));
        } catch (error) {
            console.error('删除错题失败:', error);
        }
    }

    /**
     * 清空所有数据
     */
    clearAllData() {
        try {
            Object.values(this.keys).forEach(key => {
                this.storage.removeItem(key);
            });
        } catch (error) {
            console.error('清空数据失败:', error);
        }
    }

    /**
     * 获取存储使用情况
     * @returns {Object} 存储信息
     */
    getStorageInfo() {
        try {
            let totalSize = 0;
            const details = {};

            Object.entries(this.keys).forEach(([name, key]) => {
                const data = this.storage.getItem(key);
                const size = data ? new Blob([data]).size : 0;
                totalSize += size;
                details[name] = {
                    size: size,
                    sizeKB: (size / 1024).toFixed(2)
                };
            });

            return {
                totalSize,
                totalSizeKB: (totalSize / 1024).toFixed(2),
                details
            };
        } catch (error) {
            console.error('获取存储信息失败:', error);
            return null;
        }
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DataManager;
}
