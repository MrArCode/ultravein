import { bindShortWords } from './bind-short-words';

describe('bindShortWords', () => {
  it('bindShortWords_WhenOneLetterWordsFollowEachOther_BindsAllOfThem', () => {
    // arrange
    const text: string = 'Ćwiczenia i w sali, i w domu';

    // act
    const bound: string = bindShortWords(text);

    // assert
    expect(bound).toBe('Ćwiczenia i\u00a0w\u00a0sali, i\u00a0w\u00a0domu');
  });

  it('bindShortWords_WhenTextStartsWithShortWord_BindsIt', () => {
    // arrange
    const text: string = 'W małej grupie';

    // act
    const bound: string = bindShortWords(text);

    // assert
    expect(bound).toBe('W\u00a0małej grupie');
  });

  it('bindShortWords_WhenNumberHasUnit_KeepsThemTogether', () => {
    // arrange
    const text: string = 'warsztaty dla 6–18 osób za 1500 zł';

    // act
    const bound: string = bindShortWords(text);

    // assert
    expect(bound).toBe('warsztaty dla 6\u2060–\u206018\u00a0osób za 1500\u00a0zł');
  });

  it('bindShortWords_WhenHoursFormRange_KeepsThemTogether', () => {
    // arrange
    const text: string = 'piątek, 9:00–14:00';

    // act
    const bound: string = bindShortWords(text);

    // assert
    expect(bound).toBe('piątek, 9:00\u2060–\u206014:00');
  });

  it('bindShortWords_WhenRangeBelongsToCitation_LeavesItForCopying', () => {
    // arrange
    const text: string = 'Pielęgniarstwo 2023;17(4):159–165.';

    // act
    const bound: string = bindShortWords(text);

    // assert
    expect(bound).toBe(text);
  });

  it('bindShortWords_WhenDayPrecedesMonth_KeepsThemTogether', () => {
    // arrange
    const text: string = 'ważny do 30 czerwca 2027 r.';

    // act
    const bound: string = bindShortWords(text);

    // assert
    expect(bound).toBe('ważny do 30\u00a0czerwca 2027 r.');
  });

  it('bindShortWords_WhenLetterEndsLongerWord_LeavesSpaceUnchanged', () => {
    // arrange
    const text: string = 'Kaniulacja naczyń pod kontrolą USG';

    // act
    const bound: string = bindShortWords(text);

    // assert
    expect(bound).toBe(text);
  });
});
