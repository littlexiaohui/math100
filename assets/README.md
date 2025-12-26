# Math100 - 小学生数学训练器

## 📖 项目介绍

Math100是一款专注于小学生100以内整数运算的训练工具，支持加减乘除四种运算，帮助学生高效提升数学计算能力。

## ✨ 核心功能

- 🎯 三种练习模式：15题、25题、35题
- ➕ 四种运算类型：加法、减法、乘法、除法
- 🚫 防重复机制：同轮练习绝不重复题目
- ⏱️ 实时计时：精确记录答题时间
- 💯 智能计分：100分制评分系统
- 📊 数据持久化：本地存储学习记录
- 📱 响应式设计：完美适配桌面和移动端
- 🎨 现代UI：扁平化设计，简洁美观

## 📁 项目结构

```
math100/
│
├── index.html              # 主页面
├── css/
│   ├── reset.css          # CSS重置样式
│   ├── main.css           # 主样式文件
│   └── responsive.css     # 响应式样式
│
├── js/
│   ├── core/              # 核心业务逻辑
│   │   ├── questionGenerator.js    # 题目生成器
│   │   ├── timer.js                # 计时器
│   │   ├── answerValidator.js      # 答案验证器
│   │   ├── dataManager.js          # 数据管理器
│   │   ├── wrongQuestionManager.js # 错题管理器
│   │   └── scoreCalculator.js      # 成绩统计器
│   │
│   ├── ui/                # UI页面逻辑
│   │   ├── homePage.js            # 首页逻辑
│   │   ├── exercisePage.js        # 答题页逻辑
│   │   └── resultPage.js          # 结果页逻辑
│   │
│   └── main.js            # 应用入口
│
└── assets/
    ├── README.md          # 项目说明
    └── favicon.ico        # 网站图标
```

## 🏗️ 架构设计

### 核心模块

#### 1. QuestionGenerator（题目生成器）
- 负责生成符合规则的数学题目
- 支持四种运算类型
- 内置防重复机制

#### 2. Timer（计时器）
- 精确计时功能
- 支持回调函数
- 格式化时间显示

#### 3. AnswerValidator（答案验证器）
- 验证用户答案
- 计算得分和正确率
- 提供验证结果反馈

#### 4. DataManager（数据管理器）
- localStorage数据读写
- 练习记录保存
- 错题库管理

#### 5. WrongQuestionManager（错题管理器）
- 错题收集和统计
- 智能权重计算
- 为V2版本准备错题重练功能

#### 6. ScoreCalculator（成绩统计器）
- 成绩计算和分析
- 成绩等级评定
- 改进建议生成

### UI模块

#### 1. HomePage（首页）
- 练习模式选择
- 最佳成绩显示
- 页面状态管理

#### 2. ExercisePage（答题页）
- 题目展示
- 答案输入
- 实时反馈

#### 3. ResultPage（结果页）
- 成绩展示
- 错题分析
- 操作按钮

## 🚀 快速开始

### 环境要求
- 现代浏览器（Chrome、Firefox、Safari、Edge）
- 无需服务器，直接打开HTML文件即可使用

### 安装使用

1. **直接使用**
   ```bash
   # 下载项目后，直接在浏览器中打开 index.html
   open index.html
   ```

2. **本地服务器（推荐）**
   ```bash
   # 使用Python启动本地服务器
   python -m http.server 8000

   # 访问 http://localhost:8000
   ```

### 开发调试

在开发环境中，打开浏览器控制台可使用调试工具：

```javascript
// 查看应用信息
window.mathTrainer.getAppInfo()

// 查看数据管理器
window.debug.dataManager

// 查看错题管理器
window.debug.wrongQuestionManager
```

## 🎨 技术特性

### 前端技术栈
- **HTML5** - 语义化标签
- **CSS3** - 现代样式，渐变、动画
- **Vanilla JavaScript** - 原生JS，无框架依赖
- **LocalStorage** - 本地数据持久化

### 设计模式
- **模块化设计** - 每个功能独立模块
- **事件驱动** - 通过自定义事件通信
- **面向对象** - ES6 Class语法
- **单一职责** - 每个模块职责单一

### 性能优化
- 懒加载机制
- 防抖处理
- 缓存策略
- 响应式图片
- CSS动画优化

## 📊 数据结构

### 练习记录
```typescript
interface ExerciseRecord {
  id: string;
  date: string;
  questionCount: number;
  startTime: number;
  endTime: number;
  totalScore: number;
  correctCount: number;
  wrongCount: number;
  questions: Question[];
  totalTime: number;
}
```

### 题目对象
```typescript
interface Question {
  id: string;
  type: 'addition' | 'subtraction' | 'multiplication' | 'division';
  operand1: number;
  operand2: number;
  operation: string;
  answer: number;
  text: string;
  isCorrect?: boolean;
  userAnswer?: number;
}
```

### 错题对象
```typescript
interface WrongQuestion {
  question: Question;
  wrongCount: number;
  lastWrongDate: string;
  difficulty: number;
}
```

## 🔮 未来规划

### V2.0 计划功能
- 📅 历史成绩日历视图
- 📈 学习趋势图表
- 🎯 错题重练模式
- 🏆 成就徽章系统
- ⚙️ 个性化设置

### V3.0 计划功能
- 👥 社交分享功能
- 📊 学习报告导出
- 🎨 多主题切换
- 🌍 国际化支持
- 📱 PWA支持

## 📝 开发规范

### 代码风格
- 使用ES6+语法
- 驼峰命名法
- JSDoc注释
- 语义化命名

### Git提交规范
```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 代码重构
test: 测试相关
chore: 构建或辅助工具变动
```

## 📜 许可证

MIT License

## 👥 贡献

欢迎提交Issue和Pull Request！

## 📧 联系方式

如有问题，请提交Issue。

---

**让数学学习更简单，让练习更高效！** 🎉
