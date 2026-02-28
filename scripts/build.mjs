import { build } from 'esbuild';

import { globSync } from 'glob';

void (await Promise.allSettled(
    globSync('src/**/*.ts', { cwd: '.', nodir: true, posix: true }).map((entryPoint) => {
        return build({
            bundle: false,
            entryPoints: [entryPoint],
            globalName: 'pkg',
            logLevel: 'warning',
            metafile: true,
            platform: 'node',
            sourcemap: 'linked',
            sourcesContent: false,
            treeShaking: true,
            tsconfig: './etc/tsconfig.build.json',
            packages: 'external',
            format: 'esm',
            outfile: entryPoint.replace(/^src\//i, './dist/esm/').replace(/\.ts$/i, '.js'),
            logOverride: {
                'unsupported-dynamic-import': 'silent',
            },
        });
    }),
));
