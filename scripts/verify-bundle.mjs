#!/usr/bin/env node
/**
 * bundle、清单与构建同步性门禁校验。
 *
 * 用法：node scripts/verify-bundle.mjs
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildClientSource } from './build-client.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const failures = []
const expect = (condition, message) => {
  if (!condition) failures.push(message)
}

const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))

expect(pkg.name === 'dsh-sapphire-skin', 'package.json: name 必须是 dsh-sapphire-skin')
expect(!pkg.dependencies, 'package.json: 不得声明 dependencies（运行期零第三方依赖）')
expect(!pkg.scripts?.prepare && !pkg.scripts?.prepack, 'package.json: 不得依赖 prepare / prepack 构建脚本')
expect(pkg.dsh?.client?.platform === 'web', 'package.json: dsh.client.platform 必须是 web')
expect(Array.isArray(pkg.dsh?.client?.inject) && pkg.dsh.client.inject.length > 0, 'package.json: dsh.client.inject 不能为空')

const patchPath = resolve(root, pkg.dsh?.bundle?.patch ?? '')
expect(existsSync(patchPath), 'package.json: dsh.bundle.patch 指向的文件不存在')

const clientPath = resolve(root, pkg.exports?.['./client'] ?? '')
expect(existsSync(clientPath), 'package.json: exports["./client"] 指向的文件不存在')

const hostPath = resolve(root, pkg.main ?? '')
expect(existsSync(hostPath), 'package.json: main 指向的宿主半入口不存在')

if (existsSync(patchPath)) {
  const patch = readFileSync(patchPath, 'utf8')
  const idLine = patch.split(/\r?\n/).find((line) => /^\s*-?\s*id:/.test(line))
  expect(Boolean(idLine), 'cordis.patch.yml: 缺少 id 行')
  expect(
    Boolean(idLine) && /id:\s*dsh-sapphire-skin\s*$/.test(idLine),
    'cordis.patch.yml: id 必须是 dsh-sapphire-skin，且该行行尾不能有注释'
  )
}

if (existsSync(clientPath)) {
  const client = readFileSync(clientPath, 'utf8').replace(/\r\n/g, '\n')
  const expected = buildClientSource()
  expect(client === expected, 'lib/client.js: 与 src/client/* 构建产物不一致，请运行 npm run build')
  expect(client.includes('window.__ModuleLoader__.load('), 'lib/client.js: 必须用 window.__ModuleLoader__.load 注册')
  expect(
    client.includes("id:'dsh-sapphire-skin'") || client.includes("id: 'dsh-sapphire-skin'"),
    "lib/client.js: 注册 id 必须是 'dsh-sapphire-skin'"
  )
  expect(
    client.includes("const VERSION='" + pkg.version + "'") || client.includes("const VERSION = '" + pkg.version + "'"),
    'lib/client.js: VERSION 必须与 package.json 一致'
  )
  expect(client.includes('module.exports'), 'lib/client.js: 必须通过 module.exports 导出')
  expect(!/^\s*import\s/m.test(client), 'lib/client.js: bundle 内不得出现 import 语句')
  expect(!/^\s*export\s/m.test(client), 'lib/client.js: bundle 内不得出现 export 语句')
  expect(!/['"]node:/.test(client), 'lib/client.js: 不得引用 node: 内置模块')
  expect(!client.includes('!important'), 'lib/client.js: 不得使用 !important')
  expect(!client.includes(':has('), 'lib/client.js: 不得使用 :has() 选择器')
  expect(!/subtree\s*:\s*true/.test(client), 'lib/client.js: 不得开启全树高频 MutationObserver')
  expect(statSync(clientPath).size <= 120 * 1024, 'lib/client.js: 超出 120 KB 体积预算')
}

if (existsSync(hostPath)) {
  const host = readFileSync(hostPath, 'utf8')
  expect(/export\s*\{[^}]*\bapply\b/.test(host), 'lib/index.js: 必须导出 apply')
  expect(host.includes("name = 'dsh-sapphire-skin'"), 'lib/index.js: name 必须是 dsh-sapphire-skin')
}

if (failures.length > 0) {
  console.error('bundle check failed:')
  for (const failure of failures) console.error(' - ' + failure)
  process.exit(1)
}

console.log('bundle ok (' + (statSync(clientPath).size / 1024).toFixed(1) + ' KB)')
