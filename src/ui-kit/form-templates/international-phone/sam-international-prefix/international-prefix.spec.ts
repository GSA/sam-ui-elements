import { constructWithInjector } from "../../../../testing/construct-with-injector";
import { ChangeDetectorRef } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, FormControl, ReactiveFormsModule } from "@angular/forms";
import { TestBed } from "@angular/core/testing";

import { SamInternationalPrefix } from "./international-prefix.component";
import { SamFormService } from "../../../form-service";
import { SamWrapperModule } from "../../../wrappers";
import { SamFormControlsModule } from "../../../form-controls";

describe("Sam International Prefix", () => {
  let component: SamInternationalPrefix;

  describe("Standalone tests", () => {
    beforeEach(() => {
      component = constructWithInjector(
        [
          { provide: SamFormService, useValue: null },
          { provide: ChangeDetectorRef, useValue: null },
        ],
        () => new SamInternationalPrefix()
      );
      component.name = "tel";
      component.label = "Phone";
    });

    it("writes string values and resets null to the country-code default without notifying changes", () => {
      const onChange = vi.fn();
      component.registerOnChange(onChange);

      component.writeValue("44");
      expect(component.value).toBe("44");
      expect(component.inputValue).toBe("44");

      component.writeValue(null);
      expect(component.value).toBe("1");
      expect(component.inputValue).toBe("1");
      expect(onChange).not.toHaveBeenCalled();
    });

    it("reports string input changes and the country-code default through the value accessor", () => {
      const onChange = vi.fn();
      component.registerOnChange(onChange);
      component.ngOnInit();
      expect(onChange).toHaveBeenLastCalledWith("1");

      component.inputChange({
        currentTarget: { value: "44" },
      } as unknown as Event);
      expect(component.value).toBe("44");
      expect(component.inputValue).toBe("44");
      expect(onChange).toHaveBeenLastCalledWith("44");

      component.inputChange({
        currentTarget: { value: "" },
      } as unknown as Event);
      expect(component.value).toBe("1");
      expect(component.inputValue).toBe("1");
      expect(onChange).toHaveBeenLastCalledWith("1");
    });

    it("should validate country code less than 999", () => {
      const value = 5;
      const control = new FormControl();
      control.setValue(value);

      const errs = component.validate(control);

      expect(errs).toBe(null);
    });

    it("should invalidate country code > 999", () => {
      const value = 1000;
      const errMsg = "Country codes must be 3 digits or fewer";
      const control = new FormControl();
      control.setValue(value);

      const errs = component.validate(control);

      expect(errs.countryCode.message).toBe(errMsg);
    });
  });

  describe("Rendered tests", () => {
    let fixture;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [
          CommonModule,
          FormsModule,
          FormsModule,
          ReactiveFormsModule,
          SamWrapperModule,
          SamFormControlsModule,
        ],
        declarations: [SamInternationalPrefix],
        providers: [SamFormService, ChangeDetectorRef],
      });

      fixture = TestBed.createComponent(SamInternationalPrefix);
      component = fixture.componentInstance;
      component.name = "tel";
      component.label = "Phone";
    });

    it("should set internal value when input changes", () => {
      const mock = {
        currentTarget: {
          value: "5",
        },
      } as unknown as Event;

      // Trigger ngOnInit (which seeds the default value) before simulating input.
      fixture.detectChanges();

      component.inputChange(mock);

      expect(component.value).toBe("5");
      expect(component.inputValue).toBe("5");
    });

    it("should not prevent a digit key from being entered", () => {
      const mock = {
        key: 5,
        preventDefault: vi.fn(),
        stopPropagation: function () {},
      } as unknown as KeyboardEvent;

      component.onKeyInput(mock);

      expect(mock.preventDefault).not.toHaveBeenCalled();
    });

    it("should prevent a non-digit key from being entered", () => {
      const mock = {
        key: "g",
        preventDefault: vi.fn(),
        stopPropagation: function () {},
      } as unknown as KeyboardEvent;

      component.onKeyInput(mock);

      expect(mock.preventDefault).toHaveBeenCalled();
    });
  });
});
