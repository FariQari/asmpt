import { Component } from '@angular/core';
import { WidgetComponent } from 'asmtp-design-system';

@Component({
  selector: 'app-root',
  imports: [WidgetComponent],
  template: `
    <h1>ASMTP Design System</h1>
    <asmtp-widget title="Widget">Platzhalter für das Figma-Design</asmtp-widget>
  `,
  styles: ':host { display:block; max-width:48rem; margin:4rem auto; font-family:system-ui; }'
})
export class App {}
