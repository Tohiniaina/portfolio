import { Component, HostListener, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  menuOpen = false;
  activeSection = '';

  private readonly sectionIds = [
    'abouts',
    'domaines',
    'skills',
    'experience',
    'formation',
    'certifications',
    'projets',
    'contact'
  ];

  ngOnInit(): void {
    this.updateActiveSection();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateActiveSection();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.menuOpen = false;
  }

  scrollToElement(target: string): void {
    const ele = document.getElementById(target);
    ele?.scrollIntoView({behavior: 'smooth', block: 'start', inline: 'nearest'});
    this.menuOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  private updateActiveSection(): void {
    const headerOffset = 140;
    let current = '';

    for (const id of this.sectionIds) {
      const element = document.getElementById(id);
      if (element && element.getBoundingClientRect().top <= headerOffset) {
        current = id;
      }
    }

    this.activeSection = current;
  }
}