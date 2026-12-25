import { Component, inject } from '@angular/core';
import { PageMetaService } from '../../core/page-meta-service';
import { CourseFormats } from './course-formats/course-formats';
import { Hero } from './hero/hero';
import { HospitalTraining } from './hospital-training/hospital-training';
import { Instructors } from './instructors/instructors';
import { TeachingApproach } from './teaching-approach/teaching-approach';
import { TrustBar } from './trust-bar/trust-bar';
import { UpcomingCourses } from './upcoming-courses/upcoming-courses';

@Component({
  selector: 'uv-home',
  imports: [
    CourseFormats,
    Hero,
    HospitalTraining,
    Instructors,
    TeachingApproach,
    TrustBar,
    UpcomingCourses,
  ],
  templateUrl: './home.html',
  styles: ':host { display: block; }',
})
export class Home {
  constructor() {
    inject(PageMetaService).setDescription(
      'Praktyczne szkolenia z dostępu naczyniowego i terapii infuzyjnej dla pielęgniarek, lekarzy i ratowników medycznych: kaniulacja pod kontrolą USG, cewniki pośrednie, dostępy centralne i porty naczyniowe.',
    );
  }
}
