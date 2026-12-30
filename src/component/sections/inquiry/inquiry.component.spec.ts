import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { InquiryComponent } from './inquiry.component';
import { INQUIRY_ENDPOINT } from '../../../services/inquiry.service';
import de from '../../../app/locales/de.json';

describe('Inquiry', () => {
  const endpoint = '/api/inquiries';
  const data = { name: 'Nora', email: 'nora@example.invalid', quantity: 2, message: 'MiniDV' };
  function setup(online = true) {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: INQUIRY_ENDPOINT, useValue: online ? endpoint : null },
      ],
    });
    const fixture = TestBed.createComponent(InquiryComponent);
    for (const [key, value] of Object.entries({
      prefix: 'test',
      copy: de,
      language: 'de',
      media: ['minidv', 'vhs'],
      options: ['download', 'usb', 'undecided'],
    })) {
      fixture.componentRef.setInput(key, value);
    }
    fixture.detectChanges();
    const instance = fixture.componentInstance;
    instance.form.patchValue(data);
    return { instance, fixture, http: TestBed.inject(HttpTestingController) };
  }
  afterEach(() => TestBed.inject(HttpTestingController).verify());
  for (const invalid of [
    { name: '   ' },
    { email: 'invalid' },
    { quantity: 0 },
    { quantity: 1.5 },
    { quantity: 1000 },
  ]) {
    it('rejects ' + JSON.stringify(invalid), () => {
      const { instance, http } = setup();
      instance.form.patchValue(invalid);
      instance.submit();
      expect(instance.form.invalid).toBeTrue();
      http.expectNone(endpoint);
    });
  }
  it('blocks duplicate requests and clears the form only after acceptance', () => {
    const { instance, http } = setup();
    instance.submit();
    instance.submit();
    const req = http.expectOne(endpoint);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      ...data,
      medium: 'minidv',
      delivery: 'undecided',
      language: 'de',
    });
    expect(instance.pending()).toBeTrue();
    expect(instance.result()).toBeNull();
    req.flush({ accepted: true });
    expect(instance.result()).toBe('done');
    expect(instance.pending()).toBeFalse();
    expect(instance.form.getRawValue().email).toBe('');
  });
  it('allows retry after an error and keeps all fields', () => {
    const { instance, http } = setup();
    instance.submit();
    http.expectOne(endpoint).flush({}, { status: 500, statusText: 'Unavailable' });
    expect(instance.result()).toBe('error');
    expect(instance.form.enabled).toBeTrue();
    expect(instance.fields.email.value).toBe(data.email);
    instance.submit();
    http.expectOne(endpoint).flush({ accepted: true });
    expect(instance.result()).toBe('done');
  });
  it('does not claim delivery on an unexpected response', () => {
    const { instance, http } = setup();
    instance.submit();
    http.expectOne(endpoint).flush({ accepted: false });
    expect(instance.result()).toBe('error');
  });
  it('downloads a draft locally without a backend', () => {
    const { instance, http } = setup(false);
    const click = spyOn(HTMLAnchorElement.prototype, 'click');
    instance.submit();
    http.expectNone(endpoint);
    expect(click).toHaveBeenCalledTimes(1);
    expect(instance.result()).toBe('saved');
    expect(instance.fields.email.value).toBe(data.email);
  });
});
