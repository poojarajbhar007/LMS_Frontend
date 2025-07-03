import { Component, OnInit } from '@angular/core';
import { Authentication } from '../../shared/services/authentication/authentication';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  userName: string = '';
  userEmail: string = '';
  userRole: string = '';

  constructor(private auth: Authentication) {}

  ngOnInit(): void {
    this.userName = this.auth.getLoggedInUserName();
    this.userEmail = this.auth.getLoggedInUserEmail();
    this.userRole = this.auth.getLoggedInUserRole();
  }
}
