import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router) {}

  generateCode(): string {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  signup(mobile: string, password: string): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const exists = users.find((u: any) => u.mobile === mobile);
    if (exists) return false;
    users.push({ mobile, password, verified: true });
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  signin(mobile: string, password: string): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.mobile === mobile && u.password === password && u.verified);
    if (user) {
      localStorage.setItem('token', 'mock-token');
      return true;
    }
    return false;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/SignIn']);
  }

  // به‌روزرسانی رمز عبور
  updatePassword(mobile: string, newPassword: string): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u: any) => u.mobile === mobile);
    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem('users', JSON.stringify(users));
      return true;
    }
    return false;
  }
  
}
