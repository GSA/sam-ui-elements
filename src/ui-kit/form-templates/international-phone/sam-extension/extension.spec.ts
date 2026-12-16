import { constructWithInjector } from "../../../../testing/construct-with-injector";
import { SamExtension } from "./extension.component";
import { ChangeDetectorRef } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, FormControl, ReactiveFormsModule } from "@angular/forms";
import { TestBed } from "@angular/core/testing";

import { SamFormService } from "../../../form-service";
import { SamWrapperModule } from "../../../wrappers";
import { SamFormControlsModule } from "../../../form-controls";

describe("Sam extension", () => {
  let component: SamExtension;

  describe("Standalone tests", () => {
    beforeEach(() => {
      component = constructWithInjector(
        [
          { provide: SamFormService, useValue: null },
          { provide: ChangeDetectorRef, useValue: null },
        ],
        () => new SamExtension()
      );
      component.name = "extension";
      component.label = "Extension";
    });

    it("writes string values and resets null to the empty default without notifying changes", () => {
      const onChange = vi.fn();
      component.registerOnChange(onChange);

      component.writeValue("1234");
      expect(component.value).toBe("1234");
      expect(component.inputValue).toBe("1234");

      component.writeValue(null);
      expect(component.value).toBe("");
      expect(component.inputValue).toBe("");
      expect(onChange).not.toHaveBeenCalled();
    });

    it("reports string input changes and the empty default through the value accessor", () => {
      const onChange = vi.fn();
      component.registerOnChange(onChange);
      component.ngOnInit();
      expect(onChange).toHaveBeenLastCalledWith("");

      component.inputChange({
        currentTarget: { value: "1234" },
      } as unknown as Event);
      expect(component.value).toBe("1234");
      expect(component.inputValue).toBe("1234");
      expect(onChange).toHaveBeenLastCalledWith("1234");

      component.inputChange({
        currentTarget: { value: "" },
      } as unknown as Event);
      expect(component.value).toBe("");
      expect(component.inputValue).toBe("");
      expect(onChange).toHaveBeenLastCalledWith("");
    });

    it("should validate country code less than 999", () => {
      const value = 5;
      const control = new FormControl();
      control.setValue(value);

      const errs = component.validate(control);

      expect(errs).toBe(null);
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
        declarations: [SamExtension],
        providers: [SamFormService, ChangeDetectorRef],
      });

      fixture = TestBed.createComponent(SamExtension);
      component = fixture.componentInstance;
      component.name = "extension";
      component.label = "Extension";
    });

    it("should set internal value when input changes", () => {
      const mock = {
        currentTarget: {
          value: "5",
        },
      } as unknown as Event;

      component.inputChange(mock);

      fixture.detectChanges();

      fixture.whenStable().then(() => {
        const val = fixture.debugElement.querySelector(".sam-extension").value;
        expect(val).toBe(5);
      });
    });

    it("Should be empty when chanrecter entered", () => {
      const mock = {
        currentTarget: {
          value: "5",
        },
        preventDefault: function () {},
        stopPropagation: function () {},
      } as unknown as KeyboardEvent;

      component.onKeyInput(mock);

      fixture.detectChanges();

      fixture.whenStable().then(() => {
        const val = fixture.debugElement.querySelector(".sam-extension").value;
        expect(val).toBe(5);
      });
    });

    it("Should be empty when chanrecter entered", () => {
      const mock1 = {
        key: "g",
        preventDefault: function () {},
        stopPropagation: function () {},
      } as unknown as KeyboardEvent;

      component.onKeyInput(mock1);

      fixture.detectChanges();

      fixture.whenStable().then(() => {
        console.log(component.inputValue, "test");
        const val = fixture.debugElement.querySelector(".sam-extension").value;
        expect(val).toBe("");
      });
    });
  });
});
