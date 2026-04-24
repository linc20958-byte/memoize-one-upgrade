#!/usr/bin/env node
/**
 * 发布前检查脚本
 * 确保所有准备工作都已完成
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔍 开始发布前检查...\n');
console.log('='.repeat(60));

let allPassed = true;
const checks = [];

function check(name, fn) {
  try {
    const result = fn();
    checks.push({ name, passed: true, message: result });
    console.log(`✅ ${name}`);
    if (result) console.log(`   ${result}`);
  } catch (error) {
    checks.push({ name, passed: false, message: error.message });
    console.log(`❌ ${name}`);
    console.log(`   错误: ${error.message}`);
    allPassed = false;
  }
}

// 1. 检查 package.json 配置
check('package.json 配置检查', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  if (pkg.name !== 'memoize-one-upgrade') {
    throw new Error(`包名应该是 memoize-one-upgrade，当前是 ${pkg.name}`);
  }
  
  if (!pkg.repository || !pkg.repository.url.includes('linc20958-byte/memoize-one-upgrade')) {
    throw new Error('repository URL 未正确配置');
  }
  
  if (!pkg.contributors || !pkg.contributors.some(c => c.name === 'jiulinzi')) {
    throw new Error('contributors 中缺少 jiulinzi');
  }
  
  return `包名: ${pkg.name}, 版本: ${pkg.version}`;
});

// 2. 检查必要文件是否存在
check('必要文件检查', () => {
  const requiredFiles = [
    'dist/memoize-one.cjs.js',
    'dist/memoize-one.esm.js',
    'dist/memoize-one.d.ts',
    'README.md',
    'LICENSE',
    'CHANGELOG.md'
  ];
  
  const missing = requiredFiles.filter(file => !fs.existsSync(file));
  
  if (missing.length > 0) {
    throw new Error(`缺少文件: ${missing.join(', ')}\n   请运行: npm run build`);
  }
  
  return `所有必要文件都存在`;
});

// 3. 运行测试
check('单元测试', () => {
  try {
    const output = execSync('npm test', { encoding: 'utf8', stdio: 'pipe' });
    const match = output.match(/Tests:\s+(\d+)\s+passed/);
    if (match) {
      return `${match[1]} 个测试通过`;
    }
    return '测试通过';
  } catch (error) {
    throw new Error('测试失败，请修复后再发布');
  }
});

// 4. 兼容性测试
check('兼容性测试', () => {
  try {
    const output = execSync('node test-compatibility.js', { encoding: 'utf8', stdio: 'pipe' });
    if (output.includes('✅ 与 memoize-one@6.0.0 完全兼容')) {
      return '与 v6.0.0 完全兼容';
    }
    throw new Error('兼容性测试未通过');
  } catch (error) {
    if (error.message.includes('兼容性测试未通过')) throw error;
    throw new Error(`兼容性测试失败: ${error.message}`);
  }
});

// 5. 安全审计
check('npm 安全审计', () => {
  try {
    execSync('npm audit', { stdio: 'pipe' });
    return '0 个安全漏洞';
  } catch (error) {
    const output = error.stdout ? error.stdout.toString() : '';
    if (output.includes('found 0 vulnerabilities')) {
      return '0 个安全漏洞';
    }
    throw new Error('存在安全漏洞，请先修复');
  }
});

// 6. 检查 npm 登录状态
check('npm 登录检查', () => {
  try {
    const user = execSync('npm whoami', { encoding: 'utf8', stdio: 'pipe' }).trim();
    if (user !== 'jiulinzi') {
      throw new Error(`当前登录用户是 ${user}，应该是 jiulinzi\n   请运行: npm login`);
    }
    return `已登录为: ${user}`;
  } catch (error) {
    throw new Error('未登录 npm，请运行: npm login');
  }
});

// 7. 检查 Git 状态
check('Git 状态检查', () => {
  try {
    const status = execSync('git status --porcelain', { encoding: 'utf8' });
    if (status.trim()) {
      console.log('\n   ⚠️  有未提交的更改:');
      console.log(status.split('\n').map(line => `   ${line}`).join('\n'));
      return '建议先提交所有更改';
    }
    return 'Git 工作区干净';
  } catch (error) {
    return '跳过 Git 检查（不是 Git 仓库）';
  }
});

console.log('='.repeat(60));
console.log('\n📊 检查结果汇总:\n');

const passed = checks.filter(c => c.passed).length;
const failed = checks.filter(c => !c.passed).length;

console.log(`✅ 通过: ${passed}`);
console.log(`❌ 失败: ${failed}`);

if (allPassed) {
  console.log('\n🎉 所有检查都通过了！');
  console.log('\n📦 准备发布:');
  console.log('   运行以下命令来发布包:');
  console.log('   \x1b[32mnpm publish\x1b[0m');
  console.log('\n📝 发布后的步骤:');
  console.log('   1. 访问: https://www.npmjs.com/package/memoize-one-upgrade');
  console.log('   2. 创建 Git tag: git tag v7.0.0 && git push origin v7.0.0');
  console.log('   3. 在 GitHub 上创建 Release');
  console.log('   4. 用 README_NPM.md 替换 README.md（可选）');
  process.exit(0);
} else {
  console.log('\n❌ 有检查项未通过，请修复后再发布！');
  process.exit(1);
}
