import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const IMAGE_PATH: RegExp = /images\/[\w./-]+\.(?:webp|svg|png|jpg)/g;

function listFiles(folder: string): string[] {
  return readdirSync(folder, { recursive: true, encoding: 'utf8' }).map((file: string) =>
    join(folder, file).replaceAll('\\', '/'),
  );
}

/** A wrong image path breaks neither the build nor the other tests, only the page. */
describe('images', () => {
  const used: ReadonlySet<string> = new Set(
    listFiles('src')
      .filter((file: string) => /\.(ts|html|scss)$/.test(file) && !file.endsWith('.spec.ts'))
      .flatMap((file: string) => readFileSync(file, 'utf8').match(IMAGE_PATH) ?? []),
  );

  it('images_WhenUsedInTheCode_ExistInThePublicFolder', () => {
    // arrange
    const portraits: string[] = [...used]
      .filter((path: string) => path.startsWith('images/team/'))
      .flatMap((path: string) => {
        const small: string = path.replace('/team/', '/team/small/');
        return [small, small.replace('.webp', '-3x.webp')];
      });

    // act
    const missing: string[] = [...used, ...portraits].filter(
      (path: string) => !existsSync(join('public', path)),
    );

    // assert
    expect(used.size).toBeGreaterThan(20);
    expect(missing).toEqual([]);
  });

  it('images_WhenPublished_AreUsedSomewhere', () => {
    // arrange
    const published: string[] = listFiles('public/images')
      .filter((file: string) => /\.\w+$/.test(file) && !file.includes('/team/small/'))
      .map((file: string) => file.replace('public/', ''));

    // act
    const unused: string[] = published.filter((path: string) => !used.has(path));

    // assert
    expect(unused).toEqual([]);
  });
});
