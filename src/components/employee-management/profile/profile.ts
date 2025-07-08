import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  @Input() open: boolean = false;
  @Output() close = new EventEmitter<void>();
  user: any = null;

  ngOnInit() {
    const cookie = document.cookie.split('; ').find(row => row.startsWith('loggedInUser='));
    if (cookie) {
      try {
        this.user = JSON.parse(decodeURIComponent(cookie.split('=')[1]));
      } catch {}
    }
  }

  onClose() {
    this.close.emit();
  }
}
