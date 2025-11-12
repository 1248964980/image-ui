module.exports = {
    root: true, // 标识当前配置为项目根配置，不再向上查找
    // 重点：排除打包产物、依赖等不需要检查的目录
    ignorePatterns: [
      'dist/**/*', // 排除 dist 下所有文件（解决 UMD 报错）
      'node_modules/**/*', // 排除依赖目录
      '*.config.js' // 排除配置文件（如 vue.config.js）
    ],
    // 解析器：适配 ES6+、ES Module、Vue 语法
    parser: 'vue-eslint-parser', // 专门解析 Vue 单文件组件的解析器（替代 @babel/eslint-parser，更适配 Vue）
    parserOptions: {
      parser: '@babel/eslint-parser', // 内部用 babel 解析 <script> 中的 JS 代码
      sourceType: 'module', // 支持 ES Module（import/export）
      ecmaVersion: 'latest', // 支持最新 ES 语法
      requireConfigFile: false // 无需额外的 Babel 配置文件
    },
    // 运行环境：告诉 ESLint 代码运行在哪些环境（避免全局变量未定义报错）
    env: {
      browser: true, // 浏览器环境（window 全局变量）
      node: true, // Node.js 环境（require 等）
      es2021: true, // 支持 ES2021 语法
      amd: true // 支持 AMD 环境（define 全局变量，解决 UMD 中的 define 报错）
    },
    // 启用 Vue 插件和官方规则
    plugins: ['vue'],
    extends: [
      'eslint:recommended', // ESLint 官方推荐规则
      'plugin:vue/recommended' // Vue 官方推荐规则（解决 .vue 文件解析问题）
    ],
    // 自定义规则：关闭容易阻塞打包的严格规则
    rules: {
      // 关闭「未使用变量」错误（避免工具生成的变量报错）
      'no-unused-vars': 'off',
      // 关闭「多余分号」错误（避免 UMD 产物中的分号报错）
      'no-extra-semi': 'off',
      // 关闭「常量条件」错误（避免 UMD 中的环境判断逻辑报错）
      'no-constant-condition': 'off',
      // 可选：将其他严格规则改为警告（不阻塞打包）
      'vue/no-parsing-error': 'warn'
    }
  };