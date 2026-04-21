#!/usr/bin/env node
/**
 * OpenSpec 项目初始化辅助脚本
 * 用法: node openspec_init.js <project-path> [--tools <list>] [--profile core|custom]
 *
 * 在指定项目目录中创建 OpenSpec 规范驱动开发的基础目录结构。
 * 不会替代 `openspec init` CLI，而是在 OpenSpec 未安装时提供基础脚手架。
 */

const fs = require('fs');
const path = require('path');

function usage() {
  console.log('Usage: node openspec_init.js <project-path> [--tools <list>] [--profile core|custom]');
  console.log('');
  console.log('Options:');
  console.log('  --tools <list>    AI tools (comma-separated). Default: claude');
  console.log('  --profile <name>  Workflow profile. Default: core');
  process.exit(1);
}

function initOpenSpec(projectPath, tools, profile) {
  const openspecDir = path.join(projectPath, 'openspec');
  const dirs = ['specs', 'changes'];

  dirs.forEach(dir => {
    const fullPath = path.join(openspecDir, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log('Created: ' + path.relative(projectPath, fullPath));
    }
  });

  // Create config.yaml
  const configPath = path.join(openspecDir, 'config.yaml');
  if (!fs.existsSync(configPath)) {
    const config = [
      '# OpenSpec Project Configuration',
      'version: "1.0"',
      '',
      '# Workflow profile: core (default) or custom',
      'profile: ' + profile,
      '',
      '# Enabled workflows for this project',
      'workflows:',
      '  - propose',
      '  - explore',
      '  - apply',
      '  - archive',
    ].join('\n');
    fs.writeFileSync(configPath, config, 'utf8');
    console.log('Created: openspec/config.yaml');
  }

  // Create .gitkeep files
  const gitkeeps = [
    path.join(openspecDir, 'specs', '.gitkeep'),
    path.join(openspecDir, 'changes', '.gitkeep')
  ];
  gitkeeps.forEach(gk => {
    if (!fs.existsSync(gk)) {
      fs.writeFileSync(gk, '', 'utf8');
    }
  });

  console.log('');
  console.log('OpenSpec initialized in: ' + projectPath);
  console.log('Next: run /opsx:propose <your-idea> in your AI assistant');
}

// Parse args
const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  usage();
}

const projectPath = args[0];
let tools = 'claude';
let profile = 'core';

for (let i = 1; i < args.length; i++) {
  if (args[i] === '--tools' && args[i + 1]) {
    tools = args[++i];
  } else if (args[i] === '--profile' && args[i + 1]) {
    profile = args[++i];
  }
}

if (!fs.existsSync(projectPath)) {
  console.error('Error: ' + projectPath + ' does not exist');
  process.exit(1);
}

initOpenSpec(path.resolve(projectPath), tools, profile);
