# memoize-one-upgrade

[![npm version](https://badge.fury.io/js/memoize-one-upgrade.svg)](https://www.npmjs.com/package/memoize-one-upgrade)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
![Security: 0 vulnerabilities](https://img.shields.io/badge/security-0%20vulnerabilities-brightgreen)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](https://nodejs.org/)

> 🔄 **Updated and actively maintained** version of [memoize-one](https://github.com/alexreardon/memoize-one) with latest dependencies (2026) and zero security vulnerabilities.

> ⚠️ **100% backward compatible with memoize-one@6.0.0** - Drop-in replacement!

---

## 🆕 Why This Fork?

The original `memoize-one@6.0.0` (last updated in 2021) has:
- ❌ 2 high-severity security vulnerabilities
- ❌ Outdated dependencies (TypeScript 4.4, ESLint 7, Jest 27, etc.)
- ❌ Cannot pass modern security audits

This updated version provides:
- ✅ **0 security vulnerabilities** (all fixed)
- ✅ **Latest dependencies** (TypeScript 5.7, ESLint 9, Jest 29, Rollup 4)
- ✅ **100% API compatible** with the original
- ✅ **Actively maintained** with 2026 standards
- ✅ **All 86 original tests passing** + 8 new compatibility tests

---

## 📦 Installation

```bash
npm install memoize-one-upgrade
```

Or use as a drop-in replacement for memoize-one:

```json
{
  "overrides": {
    "memoize-one": "npm:memoize-one-upgrade@^7.0.0"
  }
}
```

---

## 🚀 Usage

**API is exactly the same as memoize-one@6.0.0** - no code changes needed!

```javascript
import memoizeOne from 'memoize-one-upgrade';
// or: const memoizeOne = require('memoize-one-upgrade');

const add = (a, b) => a + b;
const memoizedAdd = memoizeOne(add);

memoizedAdd(1, 2); // Calculates: 3
memoizedAdd(1, 2); // Returns cached: 3
memoizedAdd(2, 3); // Calculates: 5
memoizedAdd(2, 3); // Returns cached: 5
memoizedAdd(1, 2); // Calculates again (new args): 3

// Clear cache
memoizedAdd.clear();
```

For complete usage documentation, see the [original memoize-one docs](https://github.com/alexreardon/memoize-one#readme).

---

## 🔄 Migration from memoize-one

### If you use memoize-one directly:

```bash
# Replace
npm uninstall memoize-one
npm install memoize-one-upgrade
```

```javascript
// Update imports (API is identical)
// Before:
import memoizeOne from 'memoize-one';

// After:
import memoizeOne from 'memoize-one-upgrade';
```

### If memoize-one is a transitive dependency:

Add to your `package.json`:

```json
{
  "overrides": {
    "memoize-one": "npm:memoize-one-upgrade@^7.0.0"
  }
}
```

Then run `npm install`. All instances of `memoize-one` in your dependency tree will be replaced.

---

## 🔒 Security

```bash
npm audit
# ✅ found 0 vulnerabilities
```

This version fixes:
- 🔒 serialize-javascript RCE vulnerability (CVE-2020-7660)
- 🔒 serialize-javascript DoS vulnerability

---

## 📊 Version Comparison

| Feature | memoize-one@6.0.0 | memoize-one-upgrade@7.0.0 |
|---------|-------------------|---------------------------|
| Security Vulnerabilities | 2 high | **0** ✅ |
| TypeScript | 4.4.3 (2021) | **5.7.2 (2026)** ✅ |
| ESLint | 7.32.0 | **9.17.0** ✅ |
| Jest | 27.2.2 | **29.7.0** ✅ |
| Rollup | 2.57.0 | **4.28.1** ✅ |
| Node.js | 16+ | **18+** ✅ |
| API Compatibility | - | **100%** ✅ |
| Test Coverage | 86 tests | **86 + 8** ✅ |
| Last Updated | 2021 | **2026** ✅ |

---

## 🧪 Testing

```bash
# All tests
npm test
# ✅ Test Suites: 3 passed, 3 total
# ✅ Tests: 86 passed, 86 total

# Compatibility tests (verifies API compatibility with v6.0.0)
npm run test:compatibility
# ✅ 8/8 compatibility tests passed
```

---

## 📚 Documentation

- [COMPATIBILITY.md](./COMPATIBILITY.md) - Detailed backward compatibility verification
- [CHANGELOG.md](./CHANGELOG.md) - Version history and changes
- [FINAL_REPORT.md](./FINAL_REPORT.md) - Complete modernization report
- [Original memoize-one README](https://github.com/alexreardon/memoize-one#readme) - API documentation

---

## 🤝 Credits

This is an updated fork of [memoize-one](https://github.com/alexreardon/memoize-one) by [Alex Reardon](https://github.com/alexreardon).

All core functionality and API design credit goes to the original author. This fork only updates dependencies and fixes security vulnerabilities while maintaining 100% backward compatibility.

---

## 📄 License

MIT © [Alex Reardon](https://github.com/alexreardon)

Maintained by [jiulinzi](https://github.com/linc20958-byte)

---

## 🔗 Links

- **npm**: https://www.npmjs.com/package/memoize-one-upgrade
- **GitHub**: https://github.com/linc20958-byte/memoize-one-upgrade
- **Original Package**: https://github.com/alexreardon/memoize-one
- **Issues**: https://github.com/linc20958-byte/memoize-one-upgrade/issues

---

## ⭐ Show Your Support

If this package helped you pass security audits or modernize your dependencies, please consider giving it a star on GitHub!

**[⭐ Star on GitHub](https://github.com/linc20958-byte/memoize-one-upgrade)**
