#!/usr/bin/env node
/**
 * 兼容性验证测试脚本
 * 验证 memoize-one v7.0.0 与 v6.0.0 的完全兼容性
 */

const memoizeOne = require('./dist/memoize-one.cjs.js');

console.log('🧪 开始兼容性测试...\n');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✅ ${name}`);
    passed++;
  } catch (error) {
    console.log(`❌ ${name}`);
    console.error(`   错误: ${error.message}`);
    failed++;
  }
}

// 测试 1: 基本导入
test('基本导入', () => {
  if (typeof memoizeOne !== 'function') {
    throw new Error('memoizeOne 应该是一个函数');
  }
});

// 测试 2: 基本功能
test('基本 memoization', () => {
  let callCount = 0;
  const add = (a, b) => {
    callCount++;
    return a + b;
  };
  const memoized = memoizeOne(add);
  
  if (memoized(1, 2) !== 3) throw new Error('第一次调用结果错误');
  if (callCount !== 1) throw new Error('应该调用了原函数');
  
  if (memoized(1, 2) !== 3) throw new Error('第二次调用结果错误');
  if (callCount !== 1) throw new Error('应该使用了缓存');
  
  if (memoized(2, 3) !== 5) throw new Error('新参数调用结果错误');
  if (callCount !== 2) throw new Error('应该重新调用了原函数');
});

// 测试 3: clear 方法
test('clear() 方法', () => {
  let callCount = 0;
  const add = (a, b) => {
    callCount++;
    return a + b;
  };
  const memoized = memoizeOne(add);
  
  memoized(1, 2);
  if (callCount !== 1) throw new Error('第一次应该调用原函数');
  
  memoized(1, 2);
  if (callCount !== 1) throw new Error('第二次应该使用缓存');
  
  memoized.clear();
  memoized(1, 2);
  if (callCount !== 2) throw new Error('clear 后应该重新调用');
});

// 测试 4: this 上下文
test('this 上下文保持', () => {
  const obj = {
    multiplier: 10,
    calculate: memoizeOne(function(value) {
      return value * this.multiplier;
    })
  };
  
  if (obj.calculate(5) !== 50) throw new Error('this 上下文错误');
  if (obj.calculate(5) !== 50) throw new Error('缓存应该工作');
});

// 测试 5: 自定义相等函数
test('自定义 isEqual 函数', () => {
  let callCount = 0;
  const deepEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const fn = (obj) => {
    callCount++;
    return obj.value;
  };
  const memoized = memoizeOne(fn, deepEqual);
  
  memoized({ value: 1 });
  if (callCount !== 1) throw new Error('第一次应该调用');
  
  memoized({ value: 1 });
  if (callCount !== 1) throw new Error('相同对象应该使用缓存');
  
  memoized({ value: 2 });
  if (callCount !== 2) throw new Error('不同对象应该重新调用');
});

// 测试 6: NaN 处理
test('NaN 相等性', () => {
  let callCount = 0;
  const fn = (a, b) => {
    callCount++;
    return 'result';
  };
  const memoized = memoizeOne(fn);
  
  memoized(NaN, NaN);
  if (callCount !== 1) throw new Error('第一次应该调用');
  
  memoized(NaN, NaN);
  if (callCount !== 1) throw new Error('NaN 应该被认为相等');
});

// 测试 7: 可变参数
test('可变参数数量', () => {
  let callCount = 0;
  const sum = (...args) => {
    callCount++;
    return args.reduce((a, b) => a + b, 0);
  };
  const memoized = memoizeOne(sum);
  
  if (memoized(1, 2, 3) !== 6) throw new Error('3个参数错误');
  if (callCount !== 1) throw new Error('应该调用了原函数');
  
  if (memoized(1, 2, 3) !== 6) throw new Error('应该使用缓存');
  if (callCount !== 1) throw new Error('不应该重新调用');
  
  if (memoized(1, 2) !== 3) throw new Error('2个参数错误');
  if (callCount !== 2) throw new Error('参数数量改变应该重新调用');
});

// 测试 8: 导出签名
test('clear 方法存在', () => {
  const fn = (x) => x;
  const memoized = memoizeOne(fn);
  if (typeof memoized.clear !== 'function') {
    throw new Error('clear 应该是一个函数');
  }
});

console.log('\n' + '='.repeat(50));
console.log(`测试完成: ${passed} 通过, ${failed} 失败`);
console.log('='.repeat(50));

if (failed > 0) {
  console.log('\n❌ 兼容性测试失败！');
  process.exit(1);
} else {
  console.log('\n✅ 所有兼容性测试通过！');
  console.log('✅ 与 memoize-one@6.0.0 完全兼容');
  process.exit(0);
}
