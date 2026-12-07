import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Project } from '../_models/Project';
import { ProjectsService } from '../_services/projects.service';
import { ProjectCardComponent } from '../project-card/project-card.component';

@Component({
  selector: 'app-projets',
  imports: [ProjectCardComponent],
  templateUrl: './projets.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./projets.component.css']
})
export class ProjetsComponent {
  projects = {} as Project[];

  constructor(private projectService: ProjectsService) {
  }

  ngOnInit(): void {
    this.projects = this.projectService.GetProjects();
  }
}
