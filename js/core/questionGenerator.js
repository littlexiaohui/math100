/**
 * 题目生成器
 * 负责生成符合规则的数学题目，支持防重复机制
 */

class QuestionGenerator {
    constructor() {
        this.usedQuestions = new Set();
    }

    /**
     * 生成指定数量的题目列表
     * @param {number} count - 题目数量
     * @returns {Array} 题目数组
     */
    generateQuestionList(count) {
        const questions = [];
        const operations = ['+', '-', '×', '÷'];

        while (questions.length < count) {
            const operation = operations[Math.floor(Math.random() * operations.length)];
            let question = null;

            if (operation === '+') {
                question = this.generateAdditionQuestion();
            } else if (operation === '-') {
                question = this.generateSubtractionQuestion();
            } else if (operation === '×') {
                question = this.generateMultiplicationQuestion();
            } else if (operation === '÷') {
                question = this.generateDivisionQuestion();
            }

            if (question) {
                const key = this.getQuestionKey(question);
                if (!this.usedQuestions.has(key)) {
                    this.usedQuestions.add(key);
                    questions.push(question);
                }
            }
        }

        return questions;
    }

    /**
     * 生成加法题目
     * @returns {Object} 题目对象
     */
    generateAdditionQuestion() {
        const operand1 = Math.floor(Math.random() * 100);
        const operand2 = Math.floor(Math.random() * (100 - operand1));
        return {
            id: this.generateId(),
            type: 'addition',
            operand1,
            operand2,
            operation: '+',
            answer: operand1 + operand2,
            text: `${operand1} + ${operand2} = ?`
        };
    }

    /**
     * 生成减法题目
     * @returns {Object} 题目对象
     */
    generateSubtractionQuestion() {
        const operand1 = Math.floor(Math.random() * 100);
        const operand2 = Math.floor(Math.random() * (operand1 + 1));
        return {
            id: this.generateId(),
            type: 'subtraction',
            operand1,
            operand2,
            operation: '-',
            answer: operand1 - operand2,
            text: `${operand1} - ${operand2} = ?`
        };
    }

    /**
     * 生成乘法题目（九九乘法表范围内）
     * @returns {Object} 题目对象
     */
    generateMultiplicationQuestion() {
        const operand1 = Math.floor(Math.random() * 9) + 1;
        const operand2 = Math.floor(Math.random() * 9) + 1;
        return {
            id: this.generateId(),
            type: 'multiplication',
            operand1,
            operand2,
            operation: '×',
            answer: operand1 * operand2,
            text: `${operand1} × ${operand2} = ?`
        };
    }

    /**
     * 生成除法题目（确保可整除）
     * @returns {Object} 题目对象
     */
    generateDivisionQuestion() {
        const operand1 = Math.floor(Math.random() * 9) + 1;
        const operand2 = Math.floor(Math.random() * 9) + 1;
        const answer = operand1 * operand2;
        return {
            id: this.generateId(),
            type: 'division',
            operand1: answer,
            operand2: operand1,
            operation: '÷',
            answer: operand2,
            text: `${answer} ÷ ${operand1} = ?`
        };
    }

    /**
     * 生成题目唯一标识
     * @param {Object} question - 题目对象
     * @returns {string} 唯一标识
     */
    getQuestionKey(question) {
        return `${question.operand1}${question.operation}${question.operand2}`;
    }

    /**
     * 生成唯一ID
     * @returns {string} 唯一ID
     */
    generateId() {
        return 'q_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    /**
     * 重置已用题目记录
     */
    reset() {
        this.usedQuestions.clear();
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuestionGenerator;
}
