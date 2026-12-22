import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

/**
 * Extract relevant technology tags from common dependency manifests and build files.
 * Returns an array of tag strings suitable for daily.dev search.
 */
export async function extractStack(repoRoot = process.cwd()) {
  const tags = new Set();

  // ---- Node.js / package.json ----
  const pkgPath = path.join(repoRoot, 'package.json');
  if (existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(await readFile(pkgPath, 'utf8'));
      const deps = { ...pkg.dependencies, ...pkg.devDependencies };
      for (const name of Object.keys(deps || {})) {
        const n = name.toLowerCase();
        if (n.includes('react')) tags.add('react');
        if (n.includes('vue')) tags.add('vue');
        if (n.includes('angular')) tags.add('angular');
        if (n.includes('next')) tags.add('nextjs');
        if (n.includes('express')) tags.add('express');
        if (n.includes('fastify')) tags.add('fastify');
        if (n.includes('nestjs') || n.includes('@nestjs')) tags.add('nestjs');
        if (n.includes('typescript') || n === 'typescript') tags.add('typescript');
        if (n.includes('prisma')) tags.add('prisma');
        if (n.includes('tailwind')) tags.add('tailwindcss');
        if (n.includes('svelte')) tags.add('svelte');
      }
      tags.add('nodejs');
      tags.add('javascript');
    } catch {}
  }

  // ---- Go ----
  if (existsSync(path.join(repoRoot, 'go.mod'))) {
    tags.add('golang');
    tags.add('go');
  }

  // ---- Rust ----
  if (existsSync(path.join(repoRoot, 'Cargo.toml'))) {
    tags.add('rust');
  }

  // ---- Python ----
  if (existsSync(path.join(repoRoot, 'requirements.txt')) ||
      existsSync(path.join(repoRoot, 'pyproject.toml')) ||
      existsSync(path.join(repoRoot, 'Pipfile'))) {
    tags.add('python');
  }

  // ---- Java / Maven / Quarkus / Spring ----
  const pomPath = path.join(repoRoot, 'pom.xml');
  if (existsSync(pomPath)) {
    tags.add('java');
    tags.add('maven');
    try {
      const pom = await readFile(pomPath, 'utf8');
      const lower = pom.toLowerCase();
      if (lower.includes('quarkus')) tags.add('quarkus');
      if (lower.includes('spring-boot') || lower.includes('springframework')) tags.add('spring');
      if (lower.includes('micronaut')) tags.add('micronaut');
      if (lower.includes('jakarta')) tags.add('jakarta');
    } catch {}
  }

  // ---- Gradle ----
  const gradleFiles = ['build.gradle', 'build.gradle.kts', 'settings.gradle', 'settings.gradle.kts'];
  for (const f of gradleFiles) {
    const p = path.join(repoRoot, f);
    if (existsSync(p)) {
      tags.add('java');
      tags.add('gradle');
      try {
        const content = await readFile(p, 'utf8');
        const lower = content.toLowerCase();
        if (lower.includes('quarkus')) tags.add('quarkus');
        if (lower.includes('spring')) tags.add('spring');
        if (lower.includes('kotlin')) tags.add('kotlin');
      } catch {}
      break;
    }
  }

  // ---- Kotlin ----
  if (existsSync(path.join(repoRoot, 'build.gradle.kts')) || existsSync(path.join(repoRoot, 'settings.gradle.kts'))) {
    tags.add('kotlin');
  }

  return Array.from(tags);
}
