import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Also finds names with spaces and Polish letters, and a wrong slash in front of the folder.
const IMAGE_PATH: RegExp = /(?:(?<=['"`(])\/)?images\/[^'"`()\s][^'"`()\n]*?\.\w+/g;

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
    const phoneBanners: string[] = [...used]
      .filter((path: string) => path.startsWith('images/hero/'))
      .map((path: string) => path.replace('.webp', '-1200.webp'));
    const portraits: string[] = [...used]
      .filter((path: string) => path.startsWith('images/team/'))
      .flatMap((path: string) => {
        const small: string = path.replace('/team/', '/team/small/');
        return [small, small.replace('.webp', '-3x.webp')];
      });

    const thumbnails: string[] = [...used]
      .filter((path: string) => path.startsWith('images/training/'))
      .map((path: string) => path.replace('/training/', '/training/small/'));

    // act
    const missing: string[] = [...used, ...phoneBanners, ...portraits, ...thumbnails].filter(
      (path: string) => !existsSync(join('public', path)),
    );

    // assert
    expect(used.size).toBeGreaterThan(15);
    expect(missing).toEqual([]);
  });

  it('images_WhenPublished_AreUsedSomewhere', () => {
    // arrange
    const published: string[] = listFiles('public/images')
      .filter((file: string) => /\.\w+$/.test(file) && !/\/small\/|-1200\.webp$/.test(file))
      .map((file: string) => file.replace('public/', ''));

    // act
    const unused: string[] = published.filter((path: string) => !used.has(path));

    // assert
    expect(unused).toEqual([]);
  });
});
