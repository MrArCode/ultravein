import { Component } from '@angular/core';
import { TrainingPlaces } from '../../../../shared/ui/training-places/training-places';
import { HospitalCta } from '../hospital-cta/hospital-cta';
import { WorkshopMap } from '../workshop-map/workshop-map';

/** Home page section inviting hospitals, with the map of earlier trainings as a proof. */
@Component({
  selector: 'uv-hospital-training',
  imports: [HospitalCta, TrainingPlaces, WorkshopMap],
  templateUrl: './hospital-training.html',
  styleUrl: './hospital-training.scss',
})
export class HospitalTraining {}
