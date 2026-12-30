import { inject, Injectable, InjectionToken } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, throwError, timeout } from 'rxjs';
import { Inquiry } from '../component/content';

export const INQUIRY_ENDPOINT = new InjectionToken<string | null>('Inquiry endpoint', {
  providedIn: 'root',
  factory: () => null,
});

@Injectable({ providedIn: 'root' })
export class InquiryService {
  private readonly endpoint = inject(INQUIRY_ENDPOINT);
  private readonly http = inject(HttpClient);
  readonly enabled = !!this.endpoint;
  send(request: Inquiry) {
    if (!this.endpoint) return throwError(() => new Error('Delivery disabled'));
    return this.http.post<{ accepted: boolean }>(this.endpoint, request).pipe(
      timeout(15000),
      map((response) => {
        if (response?.accepted !== true) throw new Error('Unconfirmed inquiry');
      }),
    );
  }
}
