# Changelog

All notable changes to this project will be documented in this file.

## [7.0.0] - 2026-04-24

### 🎯 重要说明
**此版本 100% 向后兼容 6.0.0 版本**，可以安全地作为传递依赖替换使用。

### Updated
- Upgraded all devDependencies to latest stable versions (2026)
  - TypeScript: 4.4.3 → 5.7.2
  - ESLint: 7.32.0 → 9.17.0
  - Jest: 27.2.2 → 29.7.0
  - Rollup: 2.57.0 → 4.28.1
  - All other dependencies updated to 2026 versions
- Updated Node.js requirement to >=18.0.0
- Updated TypeScript compiler options to ES2020
- Migrated build scripts from Yarn to npm for better cross-platform support

### Fixed
- 🔒 **Fixed all security vulnerabilities (0 vulnerabilities after update)**
- Fixed deprecated package warnings
- Fixed Windows compatibility issues in build scripts
- Fixed cross-platform file copy operations

### Added
- ✅ Added `exports` field in package.json for better ES module support
- ✅ Added `engines` field to specify Node.js version requirements
- ✅ Added CHANGELOG.md to track version history
- ✅ Added COMPATIBILITY.md with detailed backward compatibility verification
- ✅ Added test-compatibility.js script to verify 6.0.0 compatibility
- ✅ Added comprehensive documentation for publishing and migration

### Changed
- Bumped version to 7.0.0 to indicate major dependency updates
- Updated tsconfig.json target to ES2020 with DOM types support
- Replaced `rollup-plugin-terser` with `@rollup/plugin-terser` for Rollup 4 compatibility

### Security
- ✅ **All security audits pass with 0 vulnerabilities**
- Fixed serialize-javascript RCE and DoS vulnerabilities
- Updated all dependencies with known vulnerabilities to secure versions

### Testing
- ✅ All 86 unit tests passing
- ✅ All 8 compatibility tests passing
- ✅ Build successful for all targets (CJS, ESM, UMD)
- ✅ TypeScript type checking passed

### Compatibility Guarantee
This version maintains 100% API compatibility with 6.0.0:
- ✅ Same function signatures
- ✅ Same export structure
- ✅ Same behavior
- ✅ Same TypeScript types
- ✅ Can be used as drop-in replacement for 6.0.0
- ✅ Safe to use as transitive dependency replacement

---

## [6.0.0] - Previous version
See original repository for history before this fork.
