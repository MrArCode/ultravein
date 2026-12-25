import { Component, signal, WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { providePolishTypography } from './provide-polish-typography';

@Component({ template: '<p>Kursy w Warszawie</p><strong>{{ text() }}</strong>' })
class SampleText {
  readonly text: WritableSignal<string> = signal('i online');
}

describe('providePolishTypography', () => {
  it('render_WhenTextIsStaticOrBound_BindsShortWordsInBoth', async () => {
    // arrange
    TestBed.configureTestingModule({ providers: [providePolishTypography()] });
    const fixture: ComponentFixture<SampleText> = TestBed.createComponent(SampleText);
    const element: HTMLElement = fixture.nativeElement as HTMLElement;

    // act
    fixture.componentInstance.text.set('z domu');
    await fixture.whenStable();

    // assert
    expect(element.querySelector('p')?.textContent).toBe('Kursy w\u00a0Warszawie');
    expect(element.querySelector('strong')?.textContent).toBe('z\u00a0domu');
  });
});
