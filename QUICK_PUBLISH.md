# 🚀 快速发布指南

## ✅ 已完成的准备工作

所有配置都已更新完成：

| 项目 | 状态 |
|------|------|
| package.json 配置 | ✅ 已更新为你的仓库信息 |
| npm 包名 | ✅ `memoize-one-upgrade` |
| GitHub 仓库 | ✅ `https://github.com/linc20958-byte/memoize-one-upgrade` |
| npm 账号 | ✅ `jiulinzi` (已登录) |
| 构建产物 | ✅ 所有文件已生成 |
| 测试 | ✅ 86/86 单元测试 + 8/8 兼容性测试通过 |
| 安全检查 | ✅ 0 个漏洞 |

---

## 📦 立即发布（3 步）

### 第 1 步：提交代码到 GitHub

```bash
# 添加所有文件
git add .

# 提交
git commit -m "chore: prepare for npm publish - update to v7.0.0

- Update all dependencies to 2026 versions
- Fix security vulnerabilities (0 vulnerabilities)
- 100% backward compatible with memoize-one@6.0.0
- Update repository information
- Add comprehensive documentation"

# 推送到 GitHub
git push origin main
```

### 第 2 步：最终检查

```bash
# 运行发布前检查（这会自动运行所有测试）
npm run pre-publish-check
```

应该看到：
```
🎉 所有检查都通过了！
```

### 第 3 步：发布到 npm

```bash
# 发布！
npm publish
```

发布成功后，你会看到：
```
+ memoize-one-upgrade@7.0.0
```

---

## 🎉 发布成功后的操作

### 1. 验证发布

访问 npm 包页面：
```
https://www.npmjs.com/package/memoize-one-upgrade
```

或命令行查看：
```bash
npm view memoize-one-upgrade
```

### 2. 创建 GitHub Release

```bash
# 创建并推送 tag
git tag -a v7.0.0 -m "Release v7.0.0 - Modern dependencies with security fixes"
git push origin v7.0.0
```

然后在 GitHub 上：
1. 访问：https://github.com/linc20958-byte/memoize-one-upgrade/releases/new
2. 选择 tag: `v7.0.0`
3. Release 标题：`v7.0.0 - Modern Dependencies & Security Fixes`
4. 描述可以使用：

```markdown
🎉 First release of memoize-one-upgrade!

## ✨ What's New

- 🔒 **Zero security vulnerabilities** (fixed 2 high-severity issues from v6.0.0)
- 🚀 **Updated to 2026 dependencies**:
  - TypeScript 5.7.2
  - ESLint 9.17.0
  - Jest 29.7.0
  - Rollup 4.28.1
- ✅ **100% backward compatible** with memoize-one@6.0.0
- 📦 Modern package.json with exports field
- 🧪 Enhanced test coverage (86 unit tests + 8 compatibility tests)
- 📚 Comprehensive documentation

## 🔄 Migration

This is a drop-in replacement for memoize-one@6.0.0. **No code changes required!**

### Direct installation
\`\`\`bash
npm install memoize-one-upgrade
\`\`\`

### Replace transitive dependencies
\`\`\`json
{
  "overrides": {
    "memoize-one": "npm:memoize-one-upgrade@^7.0.0"
  }
}
\`\`\`

## 📚 Documentation

- [README](./README.md)
- [Compatibility Guide](./COMPATIBILITY.md)
- [Changelog](./CHANGELOG.md)

## 🙏 Credits

This is an updated fork of [memoize-one](https://github.com/alexreardon/memoize-one) by Alex Reardon.
```

### 3. 更新 README（可选）

如果你想在 GitHub 上显示更好的 README：

```bash
# 用针对 npm 优化的 README 替换原来的
cp README_NPM.md README.md
git add README.md
git commit -m "docs: update README with npm package information"
git push
```

---

## 📱 如何在你的项目中使用

### 场景 1: 替换传递依赖中的 memoize-one

在你的主项目 `package.json` 中添加：

```json
{
  "name": "your-project",
  "overrides": {
    "memoize-one": "npm:memoize-one-upgrade@^7.0.0"
  }
}
```

然后：
```bash
npm install
npm audit  # 应该显示 0 vulnerabilities
```

### 场景 2: 直接使用

```bash
npm install memoize-one-upgrade
```

```javascript
// API 完全相同，不需要改代码
import memoizeOne from 'memoize-one-upgrade';

const add = (a, b) => a + b;
const memoized = memoizeOne(add);
```

---

## 🔍 验证更新效果

在你的项目中：

```bash
# 查看依赖树
npm list memoize-one

# 应该显示所有地方都使用了 memoize-one-upgrade

# 安全检查
npm audit
# 应该显示：found 0 vulnerabilities

# 运行你的测试
npm test
# 应该全部通过（因为 API 完全兼容）
```

---

## 📞 问题排查

### 如果包名已被占用

修改 `package.json` 中的 `name` 为其他名称：
- `@jiulinzi/memoize-one`
- `memoize-one-maintained`
- `memoize-one-2026`

### 如果发布失败

1. 确认 npm 登录：
   ```bash
   npm whoami
   # 应该显示：jiulinzi
   ```

2. 如果未登录：
   ```bash
   npm logout
   npm login
   ```

3. 检查网络连接和 npm registry

---

## ✨ 就是这么简单！

你现在准备好发布了。只需要运行：

```bash
git add . && git commit -m "chore: prepare for npm publish" && git push
npm publish
```

🎊 恭喜！你的包将会在 npm 上可用！

---

## 📊 发布后统计

发布后，你可以在这里看到统计信息：
- **npm 页面**: https://www.npmjs.com/package/memoize-one-upgrade
- **下载统计**: https://npm-stat.com/charts.html?package=memoize-one-upgrade
- **Bundlephobia**: https://bundlephobia.com/package/memoize-one-upgrade@7.0.0
