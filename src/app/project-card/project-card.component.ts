import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Project } from '../_models/Project';

@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./project-card.component.css']
})
export class ProjectCardComponent {
  @Input() project = {} as Project;

  get stack(): string[] {
    return [this.project.frontEnd, this.project.backEnd, this.project.database].filter(Boolean);
  }
}
