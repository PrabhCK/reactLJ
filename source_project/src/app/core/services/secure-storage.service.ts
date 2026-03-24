import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js'

@Injectable({
  providedIn: 'root'
})
export class SecureStorageService {

  private secretKey = 'your-secure-key'; // Move to environment.ts

  setItem(key: string, data: any, expireMinutes = 30): void {
    const expiry = new Date().getTime() + expireMinutes * 60000;
    const item = { value: data, expiry };
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(item), this.secretKey).toString();
    localStorage.setItem(key, encrypted);
  }

  getItem(key: string): any {
    const encrypted = localStorage.getItem(key);
    if (!encrypted) return null;

    try {
      const bytes = CryptoJS.AES.decrypt(encrypted, this.secretKey);
      const decrypted = bytes.toString(CryptoJS.enc.Utf8);
      const item = JSON.parse(decrypted);

      // Expiry check
      if (new Date().getTime() > item.expiry) {
        localStorage.removeItem(key);
        return null;
      }

      return item.value;
    } catch {
      return null;
    }
  }

  removeItem(key: string): void {
    localStorage.removeItem(key);
  }

  clear(): void {
    localStorage.clear();
  }
}
