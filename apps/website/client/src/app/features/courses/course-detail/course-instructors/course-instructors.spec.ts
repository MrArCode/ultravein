import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CourseInstructors } from './course-instructors';

describe('CourseInstructors', () => {
  async function render(names: readonly string[]): Promise<HTMLElement> {
    const fixture: ComponentFixture<CourseInstructors> = TestBed.createComponent(CourseInstructors);
    fixture.componentRef.setInput('names', names);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenInstructorIsInTheTeam_ShowsQualificationInsteadOfFunction', async () => {
    // arrange
    const names: string[] = ['Artur Szymczak'];

    // act
    const element: HTMLElement = await render(names);

    // assert
    expect(element.textContent).toContain('Ratownik medyczny');
    expect(element.textContent).not.toContain('Prezes');
    expect(element.querySelector('img')).not.toBeNull();
  });

  it('render_WhenInstructorIsNotInTheTeam_ShowsOnlyTheName', async () => {
    // arrange
    const names: string[] = ['Jan Testowy'];

    // act
    const element: HTMLElement = await render(names);

    // assert
    expect(element.querySelector('.instructor__name')?.textContent).toBe('Jan Testowy');
    expect(element.querySelector('.instructor__headline')).toBeNull();
    expect(element.querySelector('img')).toBeNull();
  });
});
