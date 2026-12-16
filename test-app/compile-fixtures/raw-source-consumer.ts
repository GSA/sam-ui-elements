import { CommonModule } from "@angular/common";
import { NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { A11yModule } from "@angular/cdk/a11y";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { SamHeaderNextComponent } from "@gsa-sam/sam-ui-elements/src/ui-kit/components/header-next/header.component";
import { SamExtension } from "@gsa-sam/sam-ui-elements/src/ui-kit/form-templates/international-phone/sam-extension/extension.component";
import { SamInternationalPrefix } from "@gsa-sam/sam-ui-elements/src/ui-kit/form-templates/international-phone/sam-international-prefix/international-prefix.component";

// Compile the published raw source, including generated host listeners. Unknown
// wrapper elements are irrelevant to this focused consumer compilation fixture.
@NgModule({
  declarations: [SamHeaderNextComponent, SamExtension, SamInternationalPrefix],
  imports: [CommonModule, FormsModule, A11yModule, FontAwesomeModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class RawSourceConsumerModule {}
