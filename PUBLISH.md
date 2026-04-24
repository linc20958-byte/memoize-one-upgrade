# 📦 发布前检查清单

## ✅ 所有检查项目

### 1. ✅ 构建成功
- [x] 所有构建目标生成成功
  - dist/memoize-one.cjs.js (CommonJS)
  - dist/memoize-one.esm.js (ES Module)
  - dist/memoize-one.js (UMD 开发版)
  - dist/memoize-one.min.js (UMD 生产版)
  - dist/memoize-one.d.ts (TypeScript 定义)
  - dist/memoize-one.cjs.js.flow (Flow 定义)

### 2. ✅ 测试通过
- [x] 单元测试: 86/86 通过
- [x] 兼容性测试: 8/8 通过
- [x] TypeScript 类型检查通过

### 3. ✅ 安全审计
- [x] npm audit: 0 漏洞
- [x] 所有依赖更新到安全版本

### 4. ✅ 向后兼容性
- [x] API 签名完全相同
- [x] 导出格式完全相同
- [x] 行为逻辑完全相同
- [x] 类型定义完全相同
- [x] 作为传递依赖完全兼容

### 5. ✅ package.json 配置
- [x] 版本号: 7.0.0
- [x] engines 字段: >=18.0.0
- [x] exports 字段已添加
- [x] main/module/types 入口正确
- [x] files 字段包含必要文件

### 6. ✅ 文档
- [x] CHANGELOG.md - 详细的变更记录
- [x] COMPATIBILITY.md - 完整的兼容性说明
- [x] UPDATE_SUMMARY.md - 更新总结
- [x] test-compatibility.js - 兼容性测试脚本

## 📋 发布步骤

### 选项 1: 发布到 npm (官方包)

如果你是包的维护者或想替换官方包：

```bash
# 1. 确保已登录 npm
npm login

# 2. 运行最终测试
npm test
npm run test:compatibility

# 3. 发布
npm publish
```

### 选项 2: 发布到你自己的 scope

如果你想发布到自己的命名空间：

```bash
# 1. 修改 package.json 中的 name
# 改为: "@your-username/memoize-one"

# 2. 登录 npm
npm login

# 3. 发布
npm publish --access public
```

### 选项 3: 使用 npm overrides (推荐用于传递依赖)

在你的主项目中使用 overrides 强制使用更新版本：

**package.json**:
```json
{
  "overrides": {
    "memoize-one": "file:../path/to/memoize-one"
  }
}
```

或者发布后：
```json
{
  "overrides": {
    "memoize-one": "7.0.0"
  }
}
```

### 选项 4: 使用 Git 依赖

如果推送到 GitHub：

```json
{
  "dependencies": {
    "memoize-one": "github:your-username/memoize-one#v7.0.0"
  }
}
```

或在 overrides 中：
```json
{
  "overrides": {
    "memoize-one": "github:your-username/memoize-one#v7.0.0"
  }
}
```

## 🔍 验证发布

发布后，在一个测试项目中验证：

```bash
# 创建测试项目
mkdir test-project
cd test-project
npm init -y

# 安装你的包
npm install memoize-one@7.0.0
# 或
npm install @your-username/memoize-one

# 测试导入
node -e "const m = require('memoize-one'); console.log(typeof m)"
# 应输出: function

# 测试 ES 模块
node --input-type=module -e "import m from 'memoize-one'; console.log(typeof m)"
# 应输出: function
```

## 📊 版本策略建议

### 场景 1: 作为传递依赖替换
**问题**: 某个库依赖 `memoize-one@6.0.0`，但该版本有安全问题

**解决方案**:
1. 发布到你自己的 scope: `@your-org/memoize-one@1.0.0`
2. 在主项目使用 npm overrides:
   ```json
   {
     "overrides": {
       "memoize-one": "npm:@your-org/memoize-one@^1.0.0"
     }
   }
   ```

### 场景 2: Fork 并维护
如果你想长期维护这个 fork:
1. 保持版本号同步: `7.0.0` → `8.0.0` → ...
2. 定期合并上游更新（如果有）
3. 在 README 中说明你的 fork 的用途

### 场景 3: 临时修复
如果只是临时需要:
1. 使用 Git 依赖指向特定提交
2. 使用 npm overrides
3. 等待官方包更新后切换回去

## ⚠️ 注意事项

1. **repository URL**: 如果你 fork 了项目，考虑更新 `repository.url`
2. **author**: 考虑添加你的信息作为 contributor
3. **version**: 确定好版本策略后再发布
4. **keywords**: 如果发布到自己的 scope，可以添加标识关键词

## 🎯 推荐方案（针对你的场景）

根据你的描述，这是作为传递依赖使用的，推荐：

### 方案 A: npm overrides (最简单)
在你的主项目 package.json 中：
```json
{
  "name": "your-main-project",
  "overrides": {
    "memoize-one": "file:../memoize-one"
  }
}
```

然后运行 `npm install`，所有依赖树中的 `memoize-one` 都会被替换。

### 方案 B: 发布到私有 scope
1. 发布: `@your-company/memoize-one@7.0.0`
2. 使用 overrides:
   ```json
   {
     "overrides": {
       "memoize-one": "npm:@your-company/memoize-one@^7.0.0"
     }
   }
   ```

## ✅ 最终确认

在发布前，确认以下命令都成功：

```bash
# 构建
npm run build

# 测试
npm test
npm run test:compatibility

# 安全检查
npm audit

# 检查打包内容
npm pack --dry-run
```

所有都通过？那就可以发布了！ 🚀
