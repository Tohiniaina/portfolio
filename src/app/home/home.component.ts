import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  readonly cvFilePath = 'assets/Léo_Randriantahina_CV.pdf';

  scrollToProjects(): void {
    document.getElementById('projets')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
