import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'asmtp-widget',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<h2>{{ title() }}</h2><ng-content />',
  styles: ':host { display:block; padding:1rem; border:1px solid #ccd5de; border-radius:8px; }'
})
export class WidgetComponent {
  readonly title = input.required<string>();
}
