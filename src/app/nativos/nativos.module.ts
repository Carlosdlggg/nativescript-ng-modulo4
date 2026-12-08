import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { NativosRoutingModule } from './nativos-routing.module'
import { NativosComponent } from './nativos.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativosRoutingModule],
  declarations: [NativosComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class NativosModule {}
