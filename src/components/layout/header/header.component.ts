import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  currentTime = '';
  userName = 'BESCOM';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.updateTime();
      setInterval(() => this.updateTime(), 1000);
    }
  }

  updateTime() {
    this.currentTime = new Date().toLocaleTimeString();
  }

  logout() {
    localStorage.removeItem('token');
    location.href = '/';
  }
}
