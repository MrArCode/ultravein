import { Component, inject } from '@angular/core';
import { COMPANY_STRUCTURED_DATA } from '../../core/company-structured-data';
import { PageMetaService } from '../../core/page-meta-service';
import { CourseFormats } from './course-formats/course-formats';
import { Hero } from './hero/hero';
import { HospitalTraining } from './hospital-training/hospital-training';
import { Instructors } from './instructors/instructors';
import { TeachingApproach } from './teaching-approach/teaching-approach';
import { TrustBar } from './trust-bar/trust-bar';
import { TrustedBy } from './trusted-by/trusted-by';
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
    TrustedBy,
    UpcomingCourses,
  ],
  templateUrl: './home.html',
  styles: ':host { display: block; }',
})
export class Home {
  constructor() {
    inject(PageMetaService).setDescription(
      'Praktyczne kursy dla pielęgniarek, ratowników i lekarzy: kaniulacja pod kontrolą USG, cewniki pośrednie, dostępy centralne i porty naczyniowe.',
      COMPANY_STRUCTURED_DATA,
    );
  }
}
