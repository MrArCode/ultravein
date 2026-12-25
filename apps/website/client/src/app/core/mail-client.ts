import { Injectable } from '@angular/core';

/** Opens the visitor's e-mail program; a class of its own, so tests can read the prepared message. */
@Injectable({ providedIn: 'root' })
export class MailClient {
  open(mailto: string): void {
    window.location.href = mailto;
  }
}
