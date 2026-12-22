import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

/**
 * Extract relevant technology tags from common dependency manifests.
 * Returns an array of tag strings suitable for daily.dev search.
 */
export async function extractStack(repoRoot = process.cwd()) {
  const tags = new Set();

  // package.json (Node.js)
  const pkgPath = path.join(repoRoot, 'package.json');
  if (existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(await readFile(pkgPath, 'utf8'));
      const deps = {
        ...pkg.dependencies,
        ...pkg.devDependencies,
      };
      for (const name of Object.keys(deps || {})) {
        // Simple heuristics — expand as needed
        if (name.includes('react')) tags.add('react');
        if (name.includes('vue')) tags.add('vue');
        if (name.includes('angular')) tags.add('angular');
        if (name.includes('next')) tags.add('nextjs');
        if (name.includes('express')) tags.add('express');
        if (name.includes('fastify')) tags.add('fastify');
        if (name.includes('nestjs') || name.includes('@nestjs')) tags.add('nestjs');
        if (name.includes('typescript') || name === 'typescript') tags.add('typescript');
        if (name.includes('prisma')) tags.add('prisma');
        if (name.includes('tailwind')) tags.add('tailwindcss');
      }
      if (pkg.dependencies?.react || pkg.devDependencies?.react) tags.add('react');
    } catch {}
  }

  // go.mod
  const goMod = path.join(repoRoot, 'go.mod');
  if (existsSync(goMod)) {
    tags.add('golang');
    tags.add('go');
  }

  // Cargo.toml
  const cargo = path.join(repoRoot, 'Cargo.toml');
  if (existsSync(cargo)) {
    tags.add('rust');
  }

  // Python
  if (existsSync(path.join(repoRoot, 'requirements.txt')) || existsSync(path.join(repoRoot, 'pyproject.toml'))) {
    tags.add('python');
  }

  // Java / Kotlin
  if (existsSync(path.join(repoRoot, 'pom.xml')) || existsSync(path.join(repoRoot, 'build.gradle')) || existsSync(path.join(repoRoot, 'build.gradle.kts'))) {
    tags.add('java');
  }

  return Array.from(tags);
}
