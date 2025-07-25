import {
  CdkConnectedOverlay,
  CdkOverlayOrigin,
  ErrorStateMatcher,
  MAT_FORM_FIELD,
  MAT_OPTGROUP,
  MAT_OPTION_PARENT_COMPONENT,
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle,
  MatFormField,
  MatFormFieldControl,
  MatFormFieldModule,
  MatInput,
  MatInputModule,
  MatNativeDateModule,
  MatOption,
  MatOptionModule,
  MatSuffix,
  OverlayModule,
  _ErrorStateTracker,
  _countGroupLabelsBeforeOption,
  _getOptionScrollPosition,
  createRepositionScrollStrategy
} from "./chunk-NCGT6334.js";
import {
  EmployeeManagement
} from "./chunk-J2LNJMHD.js";
import {
  FetchResource
} from "./chunk-2JOZNPQF.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControl,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgSelectOption,
  PatternValidator,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-RWDM7C2F.js";
import {
  Router
} from "./chunk-WDAE2IRA.js";
import {
  CdkScrollableModule,
  ViewportRuler,
  _animationsDisabled
} from "./chunk-U5KJXHGB.js";
import {
  A,
  ActiveDescendantKeyManager,
  DOWN_ARROW,
  Directionality,
  ENTER,
  ESCAPE,
  LEFT_ARROW,
  LiveAnnouncer,
  MatCommonModule,
  RIGHT_ARROW,
  SPACE,
  UP_ARROW,
  _IdGenerator,
  addAriaReferencedId,
  hasModifierKey,
  removeAriaReferencedId
} from "./chunk-W64DYMAF.js";
import {
  ToastrService
} from "./chunk-R7FDHPG3.js";
import {
  CommonModule,
  NgClass,
  NgIf
} from "./chunk-IMHD6IOX.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  Directive,
  ElementRef,
  EventEmitter,
  HostAttributeToken,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  Output,
  Renderer2,
  Subject,
  ViewChild,
  ViewEncapsulation,
  __spreadValues,
  booleanAttribute,
  defer,
  filter,
  inject,
  map,
  merge,
  numberAttribute,
  setClassMetadata,
  signal,
  startWith,
  switchMap,
  take,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuery
} from "./chunk-AWFGLTNQ.js";

// node_modules/@angular/cdk/fesm2022/selection-model-BCgC8uEN.mjs
var SelectionModel = class {
  _multiple;
  _emitChanges;
  compareWith;
  /** Currently-selected values. */
  _selection = /* @__PURE__ */ new Set();
  /** Keeps track of the deselected options that haven't been emitted by the change event. */
  _deselectedToEmit = [];
  /** Keeps track of the selected options that haven't been emitted by the change event. */
  _selectedToEmit = [];
  /** Cache for the array value of the selected items. */
  _selected;
  /** Selected values. */
  get selected() {
    if (!this._selected) {
      this._selected = Array.from(this._selection.values());
    }
    return this._selected;
  }
  /** Event emitted when the value has changed. */
  changed = new Subject();
  constructor(_multiple = false, initiallySelectedValues, _emitChanges = true, compareWith) {
    this._multiple = _multiple;
    this._emitChanges = _emitChanges;
    this.compareWith = compareWith;
    if (initiallySelectedValues && initiallySelectedValues.length) {
      if (_multiple) {
        initiallySelectedValues.forEach((value) => this._markSelected(value));
      } else {
        this._markSelected(initiallySelectedValues[0]);
      }
      this._selectedToEmit.length = 0;
    }
  }
  /**
   * Selects a value or an array of values.
   * @param values The values to select
   * @return Whether the selection changed as a result of this call
   */
  select(...values) {
    this._verifyValueAssignment(values);
    values.forEach((value) => this._markSelected(value));
    const changed = this._hasQueuedChanges();
    this._emitChangeEvent();
    return changed;
  }
  /**
   * Deselects a value or an array of values.
   * @param values The values to deselect
   * @return Whether the selection changed as a result of this call
   */
  deselect(...values) {
    this._verifyValueAssignment(values);
    values.forEach((value) => this._unmarkSelected(value));
    const changed = this._hasQueuedChanges();
    this._emitChangeEvent();
    return changed;
  }
  /**
   * Sets the selected values
   * @param values The new selected values
   * @return Whether the selection changed as a result of this call
   */
  setSelection(...values) {
    this._verifyValueAssignment(values);
    const oldValues = this.selected;
    const newSelectedSet = new Set(values.map((value) => this._getConcreteValue(value)));
    values.forEach((value) => this._markSelected(value));
    oldValues.filter((value) => !newSelectedSet.has(this._getConcreteValue(value, newSelectedSet))).forEach((value) => this._unmarkSelected(value));
    const changed = this._hasQueuedChanges();
    this._emitChangeEvent();
    return changed;
  }
  /**
   * Toggles a value between selected and deselected.
   * @param value The value to toggle
   * @return Whether the selection changed as a result of this call
   */
  toggle(value) {
    return this.isSelected(value) ? this.deselect(value) : this.select(value);
  }
  /**
   * Clears all of the selected values.
   * @param flushEvent Whether to flush the changes in an event.
   *   If false, the changes to the selection will be flushed along with the next event.
   * @return Whether the selection changed as a result of this call
   */
  clear(flushEvent = true) {
    this._unmarkAll();
    const changed = this._hasQueuedChanges();
    if (flushEvent) {
      this._emitChangeEvent();
    }
    return changed;
  }
  /**
   * Determines whether a value is selected.
   */
  isSelected(value) {
    return this._selection.has(this._getConcreteValue(value));
  }
  /**
   * Determines whether the model does not have a value.
   */
  isEmpty() {
    return this._selection.size === 0;
  }
  /**
   * Determines whether the model has a value.
   */
  hasValue() {
    return !this.isEmpty();
  }
  /**
   * Sorts the selected values based on a predicate function.
   */
  sort(predicate) {
    if (this._multiple && this.selected) {
      this._selected.sort(predicate);
    }
  }
  /**
   * Gets whether multiple values can be selected.
   */
  isMultipleSelection() {
    return this._multiple;
  }
  /** Emits a change event and clears the records of selected and deselected values. */
  _emitChangeEvent() {
    this._selected = null;
    if (this._selectedToEmit.length || this._deselectedToEmit.length) {
      this.changed.next({
        source: this,
        added: this._selectedToEmit,
        removed: this._deselectedToEmit
      });
      this._deselectedToEmit = [];
      this._selectedToEmit = [];
    }
  }
  /** Selects a value. */
  _markSelected(value) {
    value = this._getConcreteValue(value);
    if (!this.isSelected(value)) {
      if (!this._multiple) {
        this._unmarkAll();
      }
      if (!this.isSelected(value)) {
        this._selection.add(value);
      }
      if (this._emitChanges) {
        this._selectedToEmit.push(value);
      }
    }
  }
  /** Deselects a value. */
  _unmarkSelected(value) {
    value = this._getConcreteValue(value);
    if (this.isSelected(value)) {
      this._selection.delete(value);
      if (this._emitChanges) {
        this._deselectedToEmit.push(value);
      }
    }
  }
  /** Clears out the selected values. */
  _unmarkAll() {
    if (!this.isEmpty()) {
      this._selection.forEach((value) => this._unmarkSelected(value));
    }
  }
  /**
   * Verifies the value assignment and throws an error if the specified value array is
   * including multiple values while the selection model is not supporting multiple values.
   */
  _verifyValueAssignment(values) {
    if (values.length > 1 && !this._multiple && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw getMultipleValuesInSingleSelectionError();
    }
  }
  /** Whether there are queued up change to be emitted. */
  _hasQueuedChanges() {
    return !!(this._deselectedToEmit.length || this._selectedToEmit.length);
  }
  /** Returns a value that is comparable to inputValue by applying compareWith function, returns the same inputValue otherwise. */
  _getConcreteValue(inputValue, selection) {
    if (!this.compareWith) {
      return inputValue;
    } else {
      selection = selection ?? this._selection;
      for (let selectedValue of selection) {
        if (this.compareWith(inputValue, selectedValue)) {
          return selectedValue;
        }
      }
      return inputValue;
    }
  }
};
function getMultipleValuesInSingleSelectionError() {
  return Error("Cannot pass multiple values into SelectionModel with single-value mode.");
}

// node_modules/@angular/material/fesm2022/module-B0CLRw5e.mjs
var _c0 = ["trigger"];
var _c1 = ["panel"];
var _c2 = [[["mat-select-trigger"]], "*"];
var _c3 = ["mat-select-trigger", "*"];
function MatSelect_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.placeholder);
  }
}
function MatSelect_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275projection(0);
  }
}
function MatSelect_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.triggerValue);
  }
}
function MatSelect_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 5);
    \u0275\u0275conditionalCreate(1, MatSelect_Conditional_5_Conditional_1_Template, 1, 0)(2, MatSelect_Conditional_5_Conditional_2_Template, 2, 1, "span", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.customTrigger ? 1 : 2);
  }
}
function MatSelect_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12, 1);
    \u0275\u0275listener("keydown", function MatSelect_ng_template_10_Template_div_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1._handleKeydown($event));
    });
    \u0275\u0275projection(2, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(\u0275\u0275interpolate1("mat-mdc-select-panel mdc-menu-surface mdc-menu-surface--open ", ctx_r1._getPanelTheme()));
    \u0275\u0275classProp("mat-select-panel-animations-enabled", !ctx_r1._animationsDisabled);
    \u0275\u0275property("ngClass", ctx_r1.panelClass);
    \u0275\u0275attribute("id", ctx_r1.id + "-panel")("aria-multiselectable", ctx_r1.multiple)("aria-label", ctx_r1.ariaLabel || null)("aria-labelledby", ctx_r1._getPanelAriaLabelledby());
  }
}
function getMatSelectDynamicMultipleError() {
  return Error("Cannot change `multiple` mode of select after initialization.");
}
function getMatSelectNonArrayValueError() {
  return Error("Value must be an array in multiple-selection mode.");
}
function getMatSelectNonFunctionValueError() {
  return Error("`compareWith` must be a function.");
}
var MAT_SELECT_SCROLL_STRATEGY = new InjectionToken("mat-select-scroll-strategy", {
  providedIn: "root",
  factory: () => {
    const injector = inject(Injector);
    return () => createRepositionScrollStrategy(injector);
  }
});
function MAT_SELECT_SCROLL_STRATEGY_PROVIDER_FACTORY(_overlay) {
  const injector = inject(Injector);
  return () => createRepositionScrollStrategy(injector);
}
var MAT_SELECT_CONFIG = new InjectionToken("MAT_SELECT_CONFIG");
var MAT_SELECT_SCROLL_STRATEGY_PROVIDER = {
  provide: MAT_SELECT_SCROLL_STRATEGY,
  deps: [],
  useFactory: MAT_SELECT_SCROLL_STRATEGY_PROVIDER_FACTORY
};
var MAT_SELECT_TRIGGER = new InjectionToken("MatSelectTrigger");
var MatSelectChange = class {
  source;
  value;
  constructor(source, value) {
    this.source = source;
    this.value = value;
  }
};
var MatSelect = class _MatSelect {
  _viewportRuler = inject(ViewportRuler);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _elementRef = inject(ElementRef);
  _dir = inject(Directionality, {
    optional: true
  });
  _idGenerator = inject(_IdGenerator);
  _renderer = inject(Renderer2);
  _parentFormField = inject(MAT_FORM_FIELD, {
    optional: true
  });
  ngControl = inject(NgControl, {
    self: true,
    optional: true
  });
  _liveAnnouncer = inject(LiveAnnouncer);
  _defaultOptions = inject(MAT_SELECT_CONFIG, {
    optional: true
  });
  _animationsDisabled = _animationsDisabled();
  _initialized = new Subject();
  _cleanupDetach;
  /** All of the defined select options. */
  options;
  // TODO(crisbeto): this is only necessary for the non-MDC select, but it's technically a
  // public API so we have to keep it. It should be deprecated and removed eventually.
  /** All of the defined groups of options. */
  optionGroups;
  /** User-supplied override of the trigger element. */
  customTrigger;
  /**
   * This position config ensures that the top "start" corner of the overlay
   * is aligned with with the top "start" of the origin by default (overlapping
   * the trigger completely). If the panel cannot fit below the trigger, it
   * will fall back to a position above the trigger.
   */
  _positions = [{
    originX: "start",
    originY: "bottom",
    overlayX: "start",
    overlayY: "top"
  }, {
    originX: "end",
    originY: "bottom",
    overlayX: "end",
    overlayY: "top"
  }, {
    originX: "start",
    originY: "top",
    overlayX: "start",
    overlayY: "bottom",
    panelClass: "mat-mdc-select-panel-above"
  }, {
    originX: "end",
    originY: "top",
    overlayX: "end",
    overlayY: "bottom",
    panelClass: "mat-mdc-select-panel-above"
  }];
  /** Scrolls a particular option into the view. */
  _scrollOptionIntoView(index) {
    const option = this.options.toArray()[index];
    if (option) {
      const panel = this.panel.nativeElement;
      const labelCount = _countGroupLabelsBeforeOption(index, this.options, this.optionGroups);
      const element = option._getHostElement();
      if (index === 0 && labelCount === 1) {
        panel.scrollTop = 0;
      } else {
        panel.scrollTop = _getOptionScrollPosition(element.offsetTop, element.offsetHeight, panel.scrollTop, panel.offsetHeight);
      }
    }
  }
  /** Called when the panel has been opened and the overlay has settled on its final position. */
  _positioningSettled() {
    this._scrollOptionIntoView(this._keyManager.activeItemIndex || 0);
  }
  /** Creates a change event object that should be emitted by the select. */
  _getChangeEvent(value) {
    return new MatSelectChange(this, value);
  }
  /** Factory function used to create a scroll strategy for this select. */
  _scrollStrategyFactory = inject(MAT_SELECT_SCROLL_STRATEGY);
  /** Whether or not the overlay panel is open. */
  _panelOpen = false;
  /** Comparison function to specify which option is displayed. Defaults to object equality. */
  _compareWith = (o1, o2) => o1 === o2;
  /** Unique id for this input. */
  _uid = this._idGenerator.getId("mat-select-");
  /** Current `aria-labelledby` value for the select trigger. */
  _triggerAriaLabelledBy = null;
  /**
   * Keeps track of the previous form control assigned to the select.
   * Used to detect if it has changed.
   */
  _previousControl;
  /** Emits whenever the component is destroyed. */
  _destroy = new Subject();
  /** Tracks the error state of the select. */
  _errorStateTracker;
  /**
   * Emits whenever the component state changes and should cause the parent
   * form-field to update. Implemented as part of `MatFormFieldControl`.
   * @docs-private
   */
  stateChanges = new Subject();
  /**
   * Disable the automatic labeling to avoid issues like #27241.
   * @docs-private
   */
  disableAutomaticLabeling = true;
  /**
   * Implemented as part of MatFormFieldControl.
   * @docs-private
   */
  userAriaDescribedBy;
  /** Deals with the selection logic. */
  _selectionModel;
  /** Manages keyboard events for options in the panel. */
  _keyManager;
  /** Ideal origin for the overlay panel. */
  _preferredOverlayOrigin;
  /** Width of the overlay panel. */
  _overlayWidth;
  /** `View -> model callback called when value changes` */
  _onChange = () => {
  };
  /** `View -> model callback called when select has been touched` */
  _onTouched = () => {
  };
  /** ID for the DOM node containing the select's value. */
  _valueId = this._idGenerator.getId("mat-select-value-");
  /** Strategy that will be used to handle scrolling while the select panel is open. */
  _scrollStrategy;
  _overlayPanelClass = this._defaultOptions?.overlayPanelClass || "";
  /** Whether the select is focused. */
  get focused() {
    return this._focused || this._panelOpen;
  }
  _focused = false;
  /** A name for this control that can be used by `mat-form-field`. */
  controlType = "mat-select";
  /** Trigger that opens the select. */
  trigger;
  /** Panel containing the select options. */
  panel;
  /** Overlay pane containing the options. */
  _overlayDir;
  /** Classes to be passed to the select panel. Supports the same syntax as `ngClass`. */
  panelClass;
  /** Whether the select is disabled. */
  disabled = false;
  /** Whether ripples in the select are disabled. */
  get disableRipple() {
    return this._disableRipple();
  }
  set disableRipple(value) {
    this._disableRipple.set(value);
  }
  _disableRipple = signal(false);
  /** Tab index of the select. */
  tabIndex = 0;
  /** Whether checkmark indicator for single-selection options is hidden. */
  get hideSingleSelectionIndicator() {
    return this._hideSingleSelectionIndicator;
  }
  set hideSingleSelectionIndicator(value) {
    this._hideSingleSelectionIndicator = value;
    this._syncParentProperties();
  }
  _hideSingleSelectionIndicator = this._defaultOptions?.hideSingleSelectionIndicator ?? false;
  /** Placeholder to be shown if no value has been selected. */
  get placeholder() {
    return this._placeholder;
  }
  set placeholder(value) {
    this._placeholder = value;
    this.stateChanges.next();
  }
  _placeholder;
  /** Whether the component is required. */
  get required() {
    return this._required ?? this.ngControl?.control?.hasValidator(Validators.required) ?? false;
  }
  set required(value) {
    this._required = value;
    this.stateChanges.next();
  }
  _required;
  /** Whether the user should be allowed to select multiple options. */
  get multiple() {
    return this._multiple;
  }
  set multiple(value) {
    if (this._selectionModel && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw getMatSelectDynamicMultipleError();
    }
    this._multiple = value;
  }
  _multiple = false;
  /** Whether to center the active option over the trigger. */
  disableOptionCentering = this._defaultOptions?.disableOptionCentering ?? false;
  /**
   * Function to compare the option values with the selected values. The first argument
   * is a value from an option. The second is a value from the selection. A boolean
   * should be returned.
   */
  get compareWith() {
    return this._compareWith;
  }
  set compareWith(fn) {
    if (typeof fn !== "function" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throw getMatSelectNonFunctionValueError();
    }
    this._compareWith = fn;
    if (this._selectionModel) {
      this._initializeSelection();
    }
  }
  /** Value of the select control. */
  get value() {
    return this._value;
  }
  set value(newValue) {
    const hasAssigned = this._assignValue(newValue);
    if (hasAssigned) {
      this._onChange(newValue);
    }
  }
  _value;
  /** Aria label of the select. */
  ariaLabel = "";
  /** Input that can be used to specify the `aria-labelledby` attribute. */
  ariaLabelledby;
  /** Object used to control when error messages are shown. */
  get errorStateMatcher() {
    return this._errorStateTracker.matcher;
  }
  set errorStateMatcher(value) {
    this._errorStateTracker.matcher = value;
  }
  /** Time to wait in milliseconds after the last keystroke before moving focus to an item. */
  typeaheadDebounceInterval;
  /**
   * Function used to sort the values in a select in multiple mode.
   * Follows the same logic as `Array.prototype.sort`.
   */
  sortComparator;
  /** Unique id of the element. */
  get id() {
    return this._id;
  }
  set id(value) {
    this._id = value || this._uid;
    this.stateChanges.next();
  }
  _id;
  /** Whether the select is in an error state. */
  get errorState() {
    return this._errorStateTracker.errorState;
  }
  set errorState(value) {
    this._errorStateTracker.errorState = value;
  }
  /**
   * Width of the panel. If set to `auto`, the panel will match the trigger width.
   * If set to null or an empty string, the panel will grow to match the longest option's text.
   */
  panelWidth = this._defaultOptions && typeof this._defaultOptions.panelWidth !== "undefined" ? this._defaultOptions.panelWidth : "auto";
  /**
   * By default selecting an option with a `null` or `undefined` value will reset the select's
   * value. Enable this option if the reset behavior doesn't match your requirements and instead
   * the nullable options should become selected. The value of this input can be controlled app-wide
   * using the `MAT_SELECT_CONFIG` injection token.
   */
  canSelectNullableOptions = this._defaultOptions?.canSelectNullableOptions ?? false;
  /** Combined stream of all of the child options' change events. */
  optionSelectionChanges = defer(() => {
    const options = this.options;
    if (options) {
      return options.changes.pipe(startWith(options), switchMap(() => merge(...options.map((option) => option.onSelectionChange))));
    }
    return this._initialized.pipe(switchMap(() => this.optionSelectionChanges));
  });
  /** Event emitted when the select panel has been toggled. */
  openedChange = new EventEmitter();
  /** Event emitted when the select has been opened. */
  _openedStream = this.openedChange.pipe(filter((o) => o), map(() => {
  }));
  /** Event emitted when the select has been closed. */
  _closedStream = this.openedChange.pipe(filter((o) => !o), map(() => {
  }));
  /** Event emitted when the selected value has been changed by the user. */
  selectionChange = new EventEmitter();
  /**
   * Event that emits whenever the raw value of the select changes. This is here primarily
   * to facilitate the two-way binding for the `value` input.
   * @docs-private
   */
  valueChange = new EventEmitter();
  constructor() {
    const defaultErrorStateMatcher = inject(ErrorStateMatcher);
    const parentForm = inject(NgForm, {
      optional: true
    });
    const parentFormGroup = inject(FormGroupDirective, {
      optional: true
    });
    const tabIndex = inject(new HostAttributeToken("tabindex"), {
      optional: true
    });
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
    if (this._defaultOptions?.typeaheadDebounceInterval != null) {
      this.typeaheadDebounceInterval = this._defaultOptions.typeaheadDebounceInterval;
    }
    this._errorStateTracker = new _ErrorStateTracker(defaultErrorStateMatcher, this.ngControl, parentFormGroup, parentForm, this.stateChanges);
    this._scrollStrategy = this._scrollStrategyFactory();
    this.tabIndex = tabIndex == null ? 0 : parseInt(tabIndex) || 0;
    this.id = this.id;
  }
  ngOnInit() {
    this._selectionModel = new SelectionModel(this.multiple);
    this.stateChanges.next();
    this._viewportRuler.change().pipe(takeUntil(this._destroy)).subscribe(() => {
      if (this.panelOpen) {
        this._overlayWidth = this._getOverlayWidth(this._preferredOverlayOrigin);
        this._changeDetectorRef.detectChanges();
      }
    });
  }
  ngAfterContentInit() {
    this._initialized.next();
    this._initialized.complete();
    this._initKeyManager();
    this._selectionModel.changed.pipe(takeUntil(this._destroy)).subscribe((event) => {
      event.added.forEach((option) => option.select());
      event.removed.forEach((option) => option.deselect());
    });
    this.options.changes.pipe(startWith(null), takeUntil(this._destroy)).subscribe(() => {
      this._resetOptions();
      this._initializeSelection();
    });
  }
  ngDoCheck() {
    const newAriaLabelledby = this._getTriggerAriaLabelledby();
    const ngControl = this.ngControl;
    if (newAriaLabelledby !== this._triggerAriaLabelledBy) {
      const element = this._elementRef.nativeElement;
      this._triggerAriaLabelledBy = newAriaLabelledby;
      if (newAriaLabelledby) {
        element.setAttribute("aria-labelledby", newAriaLabelledby);
      } else {
        element.removeAttribute("aria-labelledby");
      }
    }
    if (ngControl) {
      if (this._previousControl !== ngControl.control) {
        if (this._previousControl !== void 0 && ngControl.disabled !== null && ngControl.disabled !== this.disabled) {
          this.disabled = ngControl.disabled;
        }
        this._previousControl = ngControl.control;
      }
      this.updateErrorState();
    }
  }
  ngOnChanges(changes) {
    if (changes["disabled"] || changes["userAriaDescribedBy"]) {
      this.stateChanges.next();
    }
    if (changes["typeaheadDebounceInterval"] && this._keyManager) {
      this._keyManager.withTypeAhead(this.typeaheadDebounceInterval);
    }
  }
  ngOnDestroy() {
    this._cleanupDetach?.();
    this._keyManager?.destroy();
    this._destroy.next();
    this._destroy.complete();
    this.stateChanges.complete();
    this._clearFromModal();
  }
  /** Toggles the overlay panel open or closed. */
  toggle() {
    this.panelOpen ? this.close() : this.open();
  }
  /** Opens the overlay panel. */
  open() {
    if (!this._canOpen()) {
      return;
    }
    if (this._parentFormField) {
      this._preferredOverlayOrigin = this._parentFormField.getConnectedOverlayOrigin();
    }
    this._cleanupDetach?.();
    this._overlayWidth = this._getOverlayWidth(this._preferredOverlayOrigin);
    this._applyModalPanelOwnership();
    this._panelOpen = true;
    this._overlayDir.positionChange.pipe(take(1)).subscribe(() => {
      this._changeDetectorRef.detectChanges();
      this._positioningSettled();
    });
    this._overlayDir.attachOverlay();
    this._keyManager.withHorizontalOrientation(null);
    this._highlightCorrectOption();
    this._changeDetectorRef.markForCheck();
    this.stateChanges.next();
    Promise.resolve().then(() => this.openedChange.emit(true));
  }
  /**
   * Track which modal we have modified the `aria-owns` attribute of. When the combobox trigger is
   * inside an aria-modal, we apply aria-owns to the parent modal with the `id` of the options
   * panel. Track the modal we have changed so we can undo the changes on destroy.
   */
  _trackedModal = null;
  /**
   * If the autocomplete trigger is inside of an `aria-modal` element, connect
   * that modal to the options panel with `aria-owns`.
   *
   * For some browser + screen reader combinations, when navigation is inside
   * of an `aria-modal` element, the screen reader treats everything outside
   * of that modal as hidden or invisible.
   *
   * This causes a problem when the combobox trigger is _inside_ of a modal, because the
   * options panel is rendered _outside_ of that modal, preventing screen reader navigation
   * from reaching the panel.
   *
   * We can work around this issue by applying `aria-owns` to the modal with the `id` of
   * the options panel. This effectively communicates to assistive technology that the
   * options panel is part of the same interaction as the modal.
   *
   * At time of this writing, this issue is present in VoiceOver.
   * See https://github.com/angular/components/issues/20694
   */
  _applyModalPanelOwnership() {
    const modal = this._elementRef.nativeElement.closest('body > .cdk-overlay-container [aria-modal="true"]');
    if (!modal) {
      return;
    }
    const panelId = `${this.id}-panel`;
    if (this._trackedModal) {
      removeAriaReferencedId(this._trackedModal, "aria-owns", panelId);
    }
    addAriaReferencedId(modal, "aria-owns", panelId);
    this._trackedModal = modal;
  }
  /** Clears the reference to the listbox overlay element from the modal it was added to. */
  _clearFromModal() {
    if (!this._trackedModal) {
      return;
    }
    const panelId = `${this.id}-panel`;
    removeAriaReferencedId(this._trackedModal, "aria-owns", panelId);
    this._trackedModal = null;
  }
  /** Closes the overlay panel and focuses the host element. */
  close() {
    if (this._panelOpen) {
      this._panelOpen = false;
      this._exitAndDetach();
      this._keyManager.withHorizontalOrientation(this._isRtl() ? "rtl" : "ltr");
      this._changeDetectorRef.markForCheck();
      this._onTouched();
      this.stateChanges.next();
      Promise.resolve().then(() => this.openedChange.emit(false));
    }
  }
  /** Triggers the exit animation and detaches the overlay at the end. */
  _exitAndDetach() {
    if (this._animationsDisabled || !this.panel) {
      this._detachOverlay();
      return;
    }
    this._cleanupDetach?.();
    this._cleanupDetach = () => {
      cleanupEvent();
      clearTimeout(exitFallbackTimer);
      this._cleanupDetach = void 0;
    };
    const panel = this.panel.nativeElement;
    const cleanupEvent = this._renderer.listen(panel, "animationend", (event) => {
      if (event.animationName === "_mat-select-exit") {
        this._cleanupDetach?.();
        this._detachOverlay();
      }
    });
    const exitFallbackTimer = setTimeout(() => {
      this._cleanupDetach?.();
      this._detachOverlay();
    }, 200);
    panel.classList.add("mat-select-panel-exit");
  }
  /** Detaches the current overlay directive. */
  _detachOverlay() {
    this._overlayDir.detachOverlay();
    this._changeDetectorRef.markForCheck();
  }
  /**
   * Sets the select's value. Part of the ControlValueAccessor interface
   * required to integrate with Angular's core forms API.
   *
   * @param value New value to be written to the model.
   */
  writeValue(value) {
    this._assignValue(value);
  }
  /**
   * Saves a callback function to be invoked when the select's value
   * changes from user input. Part of the ControlValueAccessor interface
   * required to integrate with Angular's core forms API.
   *
   * @param fn Callback to be triggered when the value changes.
   */
  registerOnChange(fn) {
    this._onChange = fn;
  }
  /**
   * Saves a callback function to be invoked when the select is blurred
   * by the user. Part of the ControlValueAccessor interface required
   * to integrate with Angular's core forms API.
   *
   * @param fn Callback to be triggered when the component has been touched.
   */
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  /**
   * Disables the select. Part of the ControlValueAccessor interface required
   * to integrate with Angular's core forms API.
   *
   * @param isDisabled Sets whether the component is disabled.
   */
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this._changeDetectorRef.markForCheck();
    this.stateChanges.next();
  }
  /** Whether or not the overlay panel is open. */
  get panelOpen() {
    return this._panelOpen;
  }
  /** The currently selected option. */
  get selected() {
    return this.multiple ? this._selectionModel?.selected || [] : this._selectionModel?.selected[0];
  }
  /** The value displayed in the trigger. */
  get triggerValue() {
    if (this.empty) {
      return "";
    }
    if (this._multiple) {
      const selectedOptions = this._selectionModel.selected.map((option) => option.viewValue);
      if (this._isRtl()) {
        selectedOptions.reverse();
      }
      return selectedOptions.join(", ");
    }
    return this._selectionModel.selected[0].viewValue;
  }
  /** Refreshes the error state of the select. */
  updateErrorState() {
    this._errorStateTracker.updateErrorState();
  }
  /** Whether the element is in RTL mode. */
  _isRtl() {
    return this._dir ? this._dir.value === "rtl" : false;
  }
  /** Handles all keydown events on the select. */
  _handleKeydown(event) {
    if (!this.disabled) {
      this.panelOpen ? this._handleOpenKeydown(event) : this._handleClosedKeydown(event);
    }
  }
  /** Handles keyboard events while the select is closed. */
  _handleClosedKeydown(event) {
    const keyCode = event.keyCode;
    const isArrowKey = keyCode === DOWN_ARROW || keyCode === UP_ARROW || keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW;
    const isOpenKey = keyCode === ENTER || keyCode === SPACE;
    const manager = this._keyManager;
    if (!manager.isTyping() && isOpenKey && !hasModifierKey(event) || (this.multiple || event.altKey) && isArrowKey) {
      event.preventDefault();
      this.open();
    } else if (!this.multiple) {
      const previouslySelectedOption = this.selected;
      manager.onKeydown(event);
      const selectedOption = this.selected;
      if (selectedOption && previouslySelectedOption !== selectedOption) {
        this._liveAnnouncer.announce(selectedOption.viewValue, 1e4);
      }
    }
  }
  /** Handles keyboard events when the selected is open. */
  _handleOpenKeydown(event) {
    const manager = this._keyManager;
    const keyCode = event.keyCode;
    const isArrowKey = keyCode === DOWN_ARROW || keyCode === UP_ARROW;
    const isTyping = manager.isTyping();
    if (isArrowKey && event.altKey) {
      event.preventDefault();
      this.close();
    } else if (!isTyping && (keyCode === ENTER || keyCode === SPACE) && manager.activeItem && !hasModifierKey(event)) {
      event.preventDefault();
      manager.activeItem._selectViaInteraction();
    } else if (!isTyping && this._multiple && keyCode === A && event.ctrlKey) {
      event.preventDefault();
      const hasDeselectedOptions = this.options.some((opt) => !opt.disabled && !opt.selected);
      this.options.forEach((option) => {
        if (!option.disabled) {
          hasDeselectedOptions ? option.select() : option.deselect();
        }
      });
    } else {
      const previouslyFocusedIndex = manager.activeItemIndex;
      manager.onKeydown(event);
      if (this._multiple && isArrowKey && event.shiftKey && manager.activeItem && manager.activeItemIndex !== previouslyFocusedIndex) {
        manager.activeItem._selectViaInteraction();
      }
    }
  }
  /** Handles keyboard events coming from the overlay. */
  _handleOverlayKeydown(event) {
    if (event.keyCode === ESCAPE && !hasModifierKey(event)) {
      event.preventDefault();
      this.close();
    }
  }
  _onFocus() {
    if (!this.disabled) {
      this._focused = true;
      this.stateChanges.next();
    }
  }
  /**
   * Calls the touched callback only if the panel is closed. Otherwise, the trigger will
   * "blur" to the panel when it opens, causing a false positive.
   */
  _onBlur() {
    this._focused = false;
    this._keyManager?.cancelTypeahead();
    if (!this.disabled && !this.panelOpen) {
      this._onTouched();
      this._changeDetectorRef.markForCheck();
      this.stateChanges.next();
    }
  }
  /** Returns the theme to be used on the panel. */
  _getPanelTheme() {
    return this._parentFormField ? `mat-${this._parentFormField.color}` : "";
  }
  /** Whether the select has a value. */
  get empty() {
    return !this._selectionModel || this._selectionModel.isEmpty();
  }
  _initializeSelection() {
    Promise.resolve().then(() => {
      if (this.ngControl) {
        this._value = this.ngControl.value;
      }
      this._setSelectionByValue(this._value);
      this.stateChanges.next();
    });
  }
  /**
   * Sets the selected option based on a value. If no option can be
   * found with the designated value, the select trigger is cleared.
   */
  _setSelectionByValue(value) {
    this.options.forEach((option) => option.setInactiveStyles());
    this._selectionModel.clear();
    if (this.multiple && value) {
      if (!Array.isArray(value) && (typeof ngDevMode === "undefined" || ngDevMode)) {
        throw getMatSelectNonArrayValueError();
      }
      value.forEach((currentValue) => this._selectOptionByValue(currentValue));
      this._sortValues();
    } else {
      const correspondingOption = this._selectOptionByValue(value);
      if (correspondingOption) {
        this._keyManager.updateActiveItem(correspondingOption);
      } else if (!this.panelOpen) {
        this._keyManager.updateActiveItem(-1);
      }
    }
    this._changeDetectorRef.markForCheck();
  }
  /**
   * Finds and selects and option based on its value.
   * @returns Option that has the corresponding value.
   */
  _selectOptionByValue(value) {
    const correspondingOption = this.options.find((option) => {
      if (this._selectionModel.isSelected(option)) {
        return false;
      }
      try {
        return (option.value != null || this.canSelectNullableOptions) && this._compareWith(option.value, value);
      } catch (error) {
        if (typeof ngDevMode === "undefined" || ngDevMode) {
          console.warn(error);
        }
        return false;
      }
    });
    if (correspondingOption) {
      this._selectionModel.select(correspondingOption);
    }
    return correspondingOption;
  }
  /** Assigns a specific value to the select. Returns whether the value has changed. */
  _assignValue(newValue) {
    if (newValue !== this._value || this._multiple && Array.isArray(newValue)) {
      if (this.options) {
        this._setSelectionByValue(newValue);
      }
      this._value = newValue;
      return true;
    }
    return false;
  }
  // `skipPredicate` determines if key manager should avoid putting a given option in the tab
  // order. Allow disabled list items to receive focus via keyboard to align with WAI ARIA
  // recommendation.
  //
  // Normally WAI ARIA's instructions are to exclude disabled items from the tab order, but it
  // makes a few exceptions for compound widgets.
  //
  // From [Developing a Keyboard Interface](
  // https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/):
  //   "For the following composite widget elements, keep them focusable when disabled: Options in a
  //   Listbox..."
  //
  // The user can focus disabled options using the keyboard, but the user cannot click disabled
  // options.
  _skipPredicate = (option) => {
    if (this.panelOpen) {
      return false;
    }
    return option.disabled;
  };
  /** Gets how wide the overlay panel should be. */
  _getOverlayWidth(preferredOrigin) {
    if (this.panelWidth === "auto") {
      const refToMeasure = preferredOrigin instanceof CdkOverlayOrigin ? preferredOrigin.elementRef : preferredOrigin || this._elementRef;
      return refToMeasure.nativeElement.getBoundingClientRect().width;
    }
    return this.panelWidth === null ? "" : this.panelWidth;
  }
  /** Syncs the parent state with the individual options. */
  _syncParentProperties() {
    if (this.options) {
      for (const option of this.options) {
        option._changeDetectorRef.markForCheck();
      }
    }
  }
  /** Sets up a key manager to listen to keyboard events on the overlay panel. */
  _initKeyManager() {
    this._keyManager = new ActiveDescendantKeyManager(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl() ? "rtl" : "ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate);
    this._keyManager.tabOut.subscribe(() => {
      if (this.panelOpen) {
        if (!this.multiple && this._keyManager.activeItem) {
          this._keyManager.activeItem._selectViaInteraction();
        }
        this.focus();
        this.close();
      }
    });
    this._keyManager.change.subscribe(() => {
      if (this._panelOpen && this.panel) {
        this._scrollOptionIntoView(this._keyManager.activeItemIndex || 0);
      } else if (!this._panelOpen && !this.multiple && this._keyManager.activeItem) {
        this._keyManager.activeItem._selectViaInteraction();
      }
    });
  }
  /** Drops current option subscriptions and IDs and resets from scratch. */
  _resetOptions() {
    const changedOrDestroyed = merge(this.options.changes, this._destroy);
    this.optionSelectionChanges.pipe(takeUntil(changedOrDestroyed)).subscribe((event) => {
      this._onSelect(event.source, event.isUserInput);
      if (event.isUserInput && !this.multiple && this._panelOpen) {
        this.close();
        this.focus();
      }
    });
    merge(...this.options.map((option) => option._stateChanges)).pipe(takeUntil(changedOrDestroyed)).subscribe(() => {
      this._changeDetectorRef.detectChanges();
      this.stateChanges.next();
    });
  }
  /** Invoked when an option is clicked. */
  _onSelect(option, isUserInput) {
    const wasSelected = this._selectionModel.isSelected(option);
    if (!this.canSelectNullableOptions && option.value == null && !this._multiple) {
      option.deselect();
      this._selectionModel.clear();
      if (this.value != null) {
        this._propagateChanges(option.value);
      }
    } else {
      if (wasSelected !== option.selected) {
        option.selected ? this._selectionModel.select(option) : this._selectionModel.deselect(option);
      }
      if (isUserInput) {
        this._keyManager.setActiveItem(option);
      }
      if (this.multiple) {
        this._sortValues();
        if (isUserInput) {
          this.focus();
        }
      }
    }
    if (wasSelected !== this._selectionModel.isSelected(option)) {
      this._propagateChanges();
    }
    this.stateChanges.next();
  }
  /** Sorts the selected values in the selected based on their order in the panel. */
  _sortValues() {
    if (this.multiple) {
      const options = this.options.toArray();
      this._selectionModel.sort((a, b) => {
        return this.sortComparator ? this.sortComparator(a, b, options) : options.indexOf(a) - options.indexOf(b);
      });
      this.stateChanges.next();
    }
  }
  /** Emits change event to set the model value. */
  _propagateChanges(fallbackValue) {
    let valueToEmit;
    if (this.multiple) {
      valueToEmit = this.selected.map((option) => option.value);
    } else {
      valueToEmit = this.selected ? this.selected.value : fallbackValue;
    }
    this._value = valueToEmit;
    this.valueChange.emit(valueToEmit);
    this._onChange(valueToEmit);
    this.selectionChange.emit(this._getChangeEvent(valueToEmit));
    this._changeDetectorRef.markForCheck();
  }
  /**
   * Highlights the selected item. If no option is selected, it will highlight
   * the first *enabled* option.
   */
  _highlightCorrectOption() {
    if (this._keyManager) {
      if (this.empty) {
        let firstEnabledOptionIndex = -1;
        for (let index = 0; index < this.options.length; index++) {
          const option = this.options.get(index);
          if (!option.disabled) {
            firstEnabledOptionIndex = index;
            break;
          }
        }
        this._keyManager.setActiveItem(firstEnabledOptionIndex);
      } else {
        this._keyManager.setActiveItem(this._selectionModel.selected[0]);
      }
    }
  }
  /** Whether the panel is allowed to open. */
  _canOpen() {
    return !this._panelOpen && !this.disabled && this.options?.length > 0 && !!this._overlayDir;
  }
  /** Focuses the select element. */
  focus(options) {
    this._elementRef.nativeElement.focus(options);
  }
  /** Gets the aria-labelledby for the select panel. */
  _getPanelAriaLabelledby() {
    if (this.ariaLabel) {
      return null;
    }
    const labelId = this._parentFormField?.getLabelId() || null;
    const labelExpression = labelId ? labelId + " " : "";
    return this.ariaLabelledby ? labelExpression + this.ariaLabelledby : labelId;
  }
  /** Determines the `aria-activedescendant` to be set on the host. */
  _getAriaActiveDescendant() {
    if (this.panelOpen && this._keyManager && this._keyManager.activeItem) {
      return this._keyManager.activeItem.id;
    }
    return null;
  }
  /** Gets the aria-labelledby of the select component trigger. */
  _getTriggerAriaLabelledby() {
    if (this.ariaLabel) {
      return null;
    }
    let value = this._parentFormField?.getLabelId() || "";
    if (this.ariaLabelledby) {
      value += " " + this.ariaLabelledby;
    }
    if (!value) {
      value = this._valueId;
    }
    return value;
  }
  /**
   * Implemented as part of MatFormFieldControl.
   * @docs-private
   */
  get describedByIds() {
    const element = this._elementRef.nativeElement;
    const existingDescribedBy = element.getAttribute("aria-describedby");
    return existingDescribedBy?.split(" ") || [];
  }
  /**
   * Implemented as part of MatFormFieldControl.
   * @docs-private
   */
  setDescribedByIds(ids) {
    if (ids.length) {
      this._elementRef.nativeElement.setAttribute("aria-describedby", ids.join(" "));
    } else {
      this._elementRef.nativeElement.removeAttribute("aria-describedby");
    }
  }
  /**
   * Implemented as part of MatFormFieldControl.
   * @docs-private
   */
  onContainerClick() {
    this.focus();
    this.open();
  }
  /**
   * Implemented as part of MatFormFieldControl.
   * @docs-private
   */
  get shouldLabelFloat() {
    return this.panelOpen || !this.empty || this.focused && !!this.placeholder;
  }
  static \u0275fac = function MatSelect_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatSelect)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatSelect,
    selectors: [["mat-select"]],
    contentQueries: function MatSelect_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, MAT_SELECT_TRIGGER, 5);
        \u0275\u0275contentQuery(dirIndex, MatOption, 5);
        \u0275\u0275contentQuery(dirIndex, MAT_OPTGROUP, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.customTrigger = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.options = _t);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.optionGroups = _t);
      }
    },
    viewQuery: function MatSelect_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 5);
        \u0275\u0275viewQuery(CdkConnectedOverlay, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.trigger = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.panel = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._overlayDir = _t.first);
      }
    },
    hostAttrs: ["role", "combobox", "aria-haspopup", "listbox", 1, "mat-mdc-select"],
    hostVars: 19,
    hostBindings: function MatSelect_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function MatSelect_keydown_HostBindingHandler($event) {
          return ctx._handleKeydown($event);
        })("focus", function MatSelect_focus_HostBindingHandler() {
          return ctx._onFocus();
        })("blur", function MatSelect_blur_HostBindingHandler() {
          return ctx._onBlur();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx.id)("tabindex", ctx.disabled ? -1 : ctx.tabIndex)("aria-controls", ctx.panelOpen ? ctx.id + "-panel" : null)("aria-expanded", ctx.panelOpen)("aria-label", ctx.ariaLabel || null)("aria-required", ctx.required.toString())("aria-disabled", ctx.disabled.toString())("aria-invalid", ctx.errorState)("aria-activedescendant", ctx._getAriaActiveDescendant());
        \u0275\u0275classProp("mat-mdc-select-disabled", ctx.disabled)("mat-mdc-select-invalid", ctx.errorState)("mat-mdc-select-required", ctx.required)("mat-mdc-select-empty", ctx.empty)("mat-mdc-select-multiple", ctx.multiple);
      }
    },
    inputs: {
      userAriaDescribedBy: [0, "aria-describedby", "userAriaDescribedBy"],
      panelClass: "panelClass",
      disabled: [2, "disabled", "disabled", booleanAttribute],
      disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute],
      tabIndex: [2, "tabIndex", "tabIndex", (value) => value == null ? 0 : numberAttribute(value)],
      hideSingleSelectionIndicator: [2, "hideSingleSelectionIndicator", "hideSingleSelectionIndicator", booleanAttribute],
      placeholder: "placeholder",
      required: [2, "required", "required", booleanAttribute],
      multiple: [2, "multiple", "multiple", booleanAttribute],
      disableOptionCentering: [2, "disableOptionCentering", "disableOptionCentering", booleanAttribute],
      compareWith: "compareWith",
      value: "value",
      ariaLabel: [0, "aria-label", "ariaLabel"],
      ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
      errorStateMatcher: "errorStateMatcher",
      typeaheadDebounceInterval: [2, "typeaheadDebounceInterval", "typeaheadDebounceInterval", numberAttribute],
      sortComparator: "sortComparator",
      id: "id",
      panelWidth: "panelWidth",
      canSelectNullableOptions: [2, "canSelectNullableOptions", "canSelectNullableOptions", booleanAttribute]
    },
    outputs: {
      openedChange: "openedChange",
      _openedStream: "opened",
      _closedStream: "closed",
      selectionChange: "selectionChange",
      valueChange: "valueChange"
    },
    exportAs: ["matSelect"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: MatFormFieldControl,
      useExisting: _MatSelect
    }, {
      provide: MAT_OPTION_PARENT_COMPONENT,
      useExisting: _MatSelect
    }]), \u0275\u0275NgOnChangesFeature],
    ngContentSelectors: _c3,
    decls: 11,
    vars: 9,
    consts: [["fallbackOverlayOrigin", "cdkOverlayOrigin", "trigger", ""], ["panel", ""], ["cdk-overlay-origin", "", 1, "mat-mdc-select-trigger", 3, "click"], [1, "mat-mdc-select-value"], [1, "mat-mdc-select-placeholder", "mat-mdc-select-min-line"], [1, "mat-mdc-select-value-text"], [1, "mat-mdc-select-arrow-wrapper"], [1, "mat-mdc-select-arrow"], ["viewBox", "0 0 24 24", "width", "24px", "height", "24px", "focusable", "false", "aria-hidden", "true"], ["d", "M7 10l5 5 5-5z"], ["cdk-connected-overlay", "", "cdkConnectedOverlayLockPosition", "", "cdkConnectedOverlayHasBackdrop", "", "cdkConnectedOverlayBackdropClass", "cdk-overlay-transparent-backdrop", 3, "detach", "backdropClick", "overlayKeydown", "cdkConnectedOverlayDisableClose", "cdkConnectedOverlayPanelClass", "cdkConnectedOverlayScrollStrategy", "cdkConnectedOverlayOrigin", "cdkConnectedOverlayPositions", "cdkConnectedOverlayWidth", "cdkConnectedOverlayFlexibleDimensions"], [1, "mat-mdc-select-min-line"], ["role", "listbox", "tabindex", "-1", 3, "keydown", "ngClass"]],
    template: function MatSelect_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275projectionDef(_c2);
        \u0275\u0275elementStart(0, "div", 2, 0);
        \u0275\u0275listener("click", function MatSelect_Template_div_click_0_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.open());
        });
        \u0275\u0275elementStart(3, "div", 3);
        \u0275\u0275conditionalCreate(4, MatSelect_Conditional_4_Template, 2, 1, "span", 4)(5, MatSelect_Conditional_5_Template, 3, 1, "span", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 6)(7, "div", 7);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(8, "svg", 8);
        \u0275\u0275element(9, "path", 9);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(10, MatSelect_ng_template_10_Template, 3, 10, "ng-template", 10);
        \u0275\u0275listener("detach", function MatSelect_Template_ng_template_detach_10_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.close());
        })("backdropClick", function MatSelect_Template_ng_template_backdropClick_10_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.close());
        })("overlayKeydown", function MatSelect_Template_ng_template_overlayKeydown_10_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx._handleOverlayKeydown($event));
        });
      }
      if (rf & 2) {
        const fallbackOverlayOrigin_r4 = \u0275\u0275reference(1);
        \u0275\u0275advance(3);
        \u0275\u0275attribute("id", ctx._valueId);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.empty ? 4 : 5);
        \u0275\u0275advance(6);
        \u0275\u0275property("cdkConnectedOverlayDisableClose", true)("cdkConnectedOverlayPanelClass", ctx._overlayPanelClass)("cdkConnectedOverlayScrollStrategy", ctx._scrollStrategy)("cdkConnectedOverlayOrigin", ctx._preferredOverlayOrigin || fallbackOverlayOrigin_r4)("cdkConnectedOverlayPositions", ctx._positions)("cdkConnectedOverlayWidth", ctx._overlayWidth)("cdkConnectedOverlayFlexibleDimensions", true);
      }
    },
    dependencies: [CdkOverlayOrigin, CdkConnectedOverlay, NgClass],
    styles: ['@keyframes _mat-select-enter{from{opacity:0;transform:scaleY(0.8)}to{opacity:1;transform:none}}@keyframes _mat-select-exit{from{opacity:1}to{opacity:0}}.mat-mdc-select{display:inline-block;width:100%;outline:none;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;color:var(--mat-select-enabled-trigger-text-color, var(--mat-sys-on-surface));font-family:var(--mat-select-trigger-text-font, var(--mat-sys-body-large-font));line-height:var(--mat-select-trigger-text-line-height, var(--mat-sys-body-large-line-height));font-size:var(--mat-select-trigger-text-size, var(--mat-sys-body-large-size));font-weight:var(--mat-select-trigger-text-weight, var(--mat-sys-body-large-weight));letter-spacing:var(--mat-select-trigger-text-tracking, var(--mat-sys-body-large-tracking))}div.mat-mdc-select-panel{box-shadow:var(--mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12))}.mat-mdc-select-disabled{color:var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-select-disabled .mat-mdc-select-placeholder{color:var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-select-trigger{display:inline-flex;align-items:center;cursor:pointer;position:relative;box-sizing:border-box;width:100%}.mat-mdc-select-disabled .mat-mdc-select-trigger{-webkit-user-select:none;user-select:none;cursor:default}.mat-mdc-select-value{width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mat-mdc-select-value-text{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mat-mdc-select-arrow-wrapper{height:24px;flex-shrink:0;display:inline-flex;align-items:center}.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper{transform:none}.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after{color:var(--mat-select-invalid-arrow-color, var(--mat-sys-error))}.mat-mdc-select-arrow{width:10px;height:5px;position:relative;color:var(--mat-select-enabled-arrow-color, var(--mat-sys-on-surface-variant))}.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow{color:var(--mat-select-focused-arrow-color, var(--mat-sys-primary))}.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow{color:var(--mat-select-disabled-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-select-arrow svg{fill:currentColor;position:absolute;top:50%;left:50%;transform:translate(-50%, -50%)}@media(forced-colors: active){.mat-mdc-select-arrow svg{fill:CanvasText}.mat-mdc-select-disabled .mat-mdc-select-arrow svg{fill:GrayText}}div.mat-mdc-select-panel{width:100%;max-height:275px;outline:0;overflow:auto;padding:8px 0;border-radius:4px;box-sizing:border-box;position:relative;background-color:var(--mat-select-panel-background-color, var(--mat-sys-surface-container))}@media(forced-colors: active){div.mat-mdc-select-panel{outline:solid 1px}}.cdk-overlay-pane:not(.mat-mdc-select-panel-above) div.mat-mdc-select-panel{border-top-left-radius:0;border-top-right-radius:0;transform-origin:top center}.mat-mdc-select-panel-above div.mat-mdc-select-panel{border-bottom-left-radius:0;border-bottom-right-radius:0;transform-origin:bottom center}.mat-select-panel-animations-enabled{animation:_mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1)}.mat-select-panel-animations-enabled.mat-select-panel-exit{animation:_mat-select-exit 100ms linear}.mat-mdc-select-placeholder{transition:color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);color:var(--mat-select-placeholder-text-color, var(--mat-sys-on-surface-variant))}.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder,._mat-animation-noopable .mat-mdc-select-placeholder{transition:none}.mat-form-field-hide-placeholder .mat-mdc-select-placeholder{color:rgba(0,0,0,0);-webkit-text-fill-color:rgba(0,0,0,0);transition:none;display:block}.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper{cursor:pointer}.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label{max-width:calc(100% - 18px)}.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above{max-width:calc(100%/0.75 - 24px)}.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch{max-width:calc(100% - 60px)}.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch{max-width:calc(100% - 24px)}.mat-mdc-select-min-line:empty::before{content:" ";white-space:pre;width:1px;display:inline-block;visibility:hidden}.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper{transform:var(--mat-select-arrow-transform, translateY(-8px))}\n'],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatSelect, [{
    type: Component,
    args: [{
      selector: "mat-select",
      exportAs: "matSelect",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        "role": "combobox",
        "aria-haspopup": "listbox",
        "class": "mat-mdc-select",
        "[attr.id]": "id",
        "[attr.tabindex]": "disabled ? -1 : tabIndex",
        "[attr.aria-controls]": 'panelOpen ? id + "-panel" : null',
        "[attr.aria-expanded]": "panelOpen",
        "[attr.aria-label]": "ariaLabel || null",
        "[attr.aria-required]": "required.toString()",
        "[attr.aria-disabled]": "disabled.toString()",
        "[attr.aria-invalid]": "errorState",
        "[attr.aria-activedescendant]": "_getAriaActiveDescendant()",
        "[class.mat-mdc-select-disabled]": "disabled",
        "[class.mat-mdc-select-invalid]": "errorState",
        "[class.mat-mdc-select-required]": "required",
        "[class.mat-mdc-select-empty]": "empty",
        "[class.mat-mdc-select-multiple]": "multiple",
        "(keydown)": "_handleKeydown($event)",
        "(focus)": "_onFocus()",
        "(blur)": "_onBlur()"
      },
      providers: [{
        provide: MatFormFieldControl,
        useExisting: MatSelect
      }, {
        provide: MAT_OPTION_PARENT_COMPONENT,
        useExisting: MatSelect
      }],
      imports: [CdkOverlayOrigin, CdkConnectedOverlay, NgClass],
      template: `<div cdk-overlay-origin
     class="mat-mdc-select-trigger"
     (click)="open()"
     #fallbackOverlayOrigin="cdkOverlayOrigin"
     #trigger>

  <div class="mat-mdc-select-value" [attr.id]="_valueId">
    @if (empty) {
      <span class="mat-mdc-select-placeholder mat-mdc-select-min-line">{{placeholder}}</span>
    } @else {
      <span class="mat-mdc-select-value-text">
        @if (customTrigger) {
          <ng-content select="mat-select-trigger"></ng-content>
        } @else {
          <span class="mat-mdc-select-min-line">{{triggerValue}}</span>
        }
      </span>
    }
  </div>

  <div class="mat-mdc-select-arrow-wrapper">
    <div class="mat-mdc-select-arrow">
      <!-- Use an inline SVG, because it works better than a CSS triangle in high contrast mode. -->
      <svg viewBox="0 0 24 24" width="24px" height="24px" focusable="false" aria-hidden="true">
        <path d="M7 10l5 5 5-5z"/>
      </svg>
    </div>
  </div>
</div>

<ng-template
  cdk-connected-overlay
  cdkConnectedOverlayLockPosition
  cdkConnectedOverlayHasBackdrop
  cdkConnectedOverlayBackdropClass="cdk-overlay-transparent-backdrop"
  [cdkConnectedOverlayDisableClose]="true"
  [cdkConnectedOverlayPanelClass]="_overlayPanelClass"
  [cdkConnectedOverlayScrollStrategy]="_scrollStrategy"
  [cdkConnectedOverlayOrigin]="_preferredOverlayOrigin || fallbackOverlayOrigin"
  [cdkConnectedOverlayPositions]="_positions"
  [cdkConnectedOverlayWidth]="_overlayWidth"
  [cdkConnectedOverlayFlexibleDimensions]="true"
  (detach)="close()"
  (backdropClick)="close()"
  (overlayKeydown)="_handleOverlayKeydown($event)">
  <div
    #panel
    role="listbox"
    tabindex="-1"
    class="mat-mdc-select-panel mdc-menu-surface mdc-menu-surface--open {{ _getPanelTheme() }}"
    [class.mat-select-panel-animations-enabled]="!_animationsDisabled"
    [attr.id]="id + '-panel'"
    [attr.aria-multiselectable]="multiple"
    [attr.aria-label]="ariaLabel || null"
    [attr.aria-labelledby]="_getPanelAriaLabelledby()"
    [ngClass]="panelClass"
    (keydown)="_handleKeydown($event)">
    <ng-content></ng-content>
  </div>
</ng-template>
`,
      styles: ['@keyframes _mat-select-enter{from{opacity:0;transform:scaleY(0.8)}to{opacity:1;transform:none}}@keyframes _mat-select-exit{from{opacity:1}to{opacity:0}}.mat-mdc-select{display:inline-block;width:100%;outline:none;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;color:var(--mat-select-enabled-trigger-text-color, var(--mat-sys-on-surface));font-family:var(--mat-select-trigger-text-font, var(--mat-sys-body-large-font));line-height:var(--mat-select-trigger-text-line-height, var(--mat-sys-body-large-line-height));font-size:var(--mat-select-trigger-text-size, var(--mat-sys-body-large-size));font-weight:var(--mat-select-trigger-text-weight, var(--mat-sys-body-large-weight));letter-spacing:var(--mat-select-trigger-text-tracking, var(--mat-sys-body-large-tracking))}div.mat-mdc-select-panel{box-shadow:var(--mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12))}.mat-mdc-select-disabled{color:var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-select-disabled .mat-mdc-select-placeholder{color:var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-select-trigger{display:inline-flex;align-items:center;cursor:pointer;position:relative;box-sizing:border-box;width:100%}.mat-mdc-select-disabled .mat-mdc-select-trigger{-webkit-user-select:none;user-select:none;cursor:default}.mat-mdc-select-value{width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mat-mdc-select-value-text{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mat-mdc-select-arrow-wrapper{height:24px;flex-shrink:0;display:inline-flex;align-items:center}.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper{transform:none}.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after{color:var(--mat-select-invalid-arrow-color, var(--mat-sys-error))}.mat-mdc-select-arrow{width:10px;height:5px;position:relative;color:var(--mat-select-enabled-arrow-color, var(--mat-sys-on-surface-variant))}.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow{color:var(--mat-select-focused-arrow-color, var(--mat-sys-primary))}.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow{color:var(--mat-select-disabled-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-mdc-select-arrow svg{fill:currentColor;position:absolute;top:50%;left:50%;transform:translate(-50%, -50%)}@media(forced-colors: active){.mat-mdc-select-arrow svg{fill:CanvasText}.mat-mdc-select-disabled .mat-mdc-select-arrow svg{fill:GrayText}}div.mat-mdc-select-panel{width:100%;max-height:275px;outline:0;overflow:auto;padding:8px 0;border-radius:4px;box-sizing:border-box;position:relative;background-color:var(--mat-select-panel-background-color, var(--mat-sys-surface-container))}@media(forced-colors: active){div.mat-mdc-select-panel{outline:solid 1px}}.cdk-overlay-pane:not(.mat-mdc-select-panel-above) div.mat-mdc-select-panel{border-top-left-radius:0;border-top-right-radius:0;transform-origin:top center}.mat-mdc-select-panel-above div.mat-mdc-select-panel{border-bottom-left-radius:0;border-bottom-right-radius:0;transform-origin:bottom center}.mat-select-panel-animations-enabled{animation:_mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1)}.mat-select-panel-animations-enabled.mat-select-panel-exit{animation:_mat-select-exit 100ms linear}.mat-mdc-select-placeholder{transition:color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);color:var(--mat-select-placeholder-text-color, var(--mat-sys-on-surface-variant))}.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder,._mat-animation-noopable .mat-mdc-select-placeholder{transition:none}.mat-form-field-hide-placeholder .mat-mdc-select-placeholder{color:rgba(0,0,0,0);-webkit-text-fill-color:rgba(0,0,0,0);transition:none;display:block}.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper{cursor:pointer}.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label{max-width:calc(100% - 18px)}.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above{max-width:calc(100%/0.75 - 24px)}.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch{max-width:calc(100% - 60px)}.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch{max-width:calc(100% - 24px)}.mat-mdc-select-min-line:empty::before{content:" ";white-space:pre;width:1px;display:inline-block;visibility:hidden}.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper{transform:var(--mat-select-arrow-transform, translateY(-8px))}\n']
    }]
  }], () => [], {
    options: [{
      type: ContentChildren,
      args: [MatOption, {
        descendants: true
      }]
    }],
    optionGroups: [{
      type: ContentChildren,
      args: [MAT_OPTGROUP, {
        descendants: true
      }]
    }],
    customTrigger: [{
      type: ContentChild,
      args: [MAT_SELECT_TRIGGER]
    }],
    userAriaDescribedBy: [{
      type: Input,
      args: ["aria-describedby"]
    }],
    trigger: [{
      type: ViewChild,
      args: ["trigger"]
    }],
    panel: [{
      type: ViewChild,
      args: ["panel"]
    }],
    _overlayDir: [{
      type: ViewChild,
      args: [CdkConnectedOverlay]
    }],
    panelClass: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    tabIndex: [{
      type: Input,
      args: [{
        transform: (value) => value == null ? 0 : numberAttribute(value)
      }]
    }],
    hideSingleSelectionIndicator: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    placeholder: [{
      type: Input
    }],
    required: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    multiple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disableOptionCentering: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    compareWith: [{
      type: Input
    }],
    value: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    errorStateMatcher: [{
      type: Input
    }],
    typeaheadDebounceInterval: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    sortComparator: [{
      type: Input
    }],
    id: [{
      type: Input
    }],
    panelWidth: [{
      type: Input
    }],
    canSelectNullableOptions: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    openedChange: [{
      type: Output
    }],
    _openedStream: [{
      type: Output,
      args: ["opened"]
    }],
    _closedStream: [{
      type: Output,
      args: ["closed"]
    }],
    selectionChange: [{
      type: Output
    }],
    valueChange: [{
      type: Output
    }]
  });
})();
var MatSelectTrigger = class _MatSelectTrigger {
  static \u0275fac = function MatSelectTrigger_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatSelectTrigger)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatSelectTrigger,
    selectors: [["mat-select-trigger"]],
    features: [\u0275\u0275ProvidersFeature([{
      provide: MAT_SELECT_TRIGGER,
      useExisting: _MatSelectTrigger
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatSelectTrigger, [{
    type: Directive,
    args: [{
      selector: "mat-select-trigger",
      providers: [{
        provide: MAT_SELECT_TRIGGER,
        useExisting: MatSelectTrigger
      }]
    }]
  }], null, null);
})();
var MatSelectModule = class _MatSelectModule {
  static \u0275fac = function MatSelectModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatSelectModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatSelectModule,
    imports: [OverlayModule, MatOptionModule, MatCommonModule, MatSelect, MatSelectTrigger],
    exports: [CdkScrollableModule, MatFormFieldModule, MatSelect, MatSelectTrigger, MatOptionModule, MatCommonModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: [MAT_SELECT_SCROLL_STRATEGY_PROVIDER],
    imports: [OverlayModule, MatOptionModule, MatCommonModule, CdkScrollableModule, MatFormFieldModule, MatOptionModule, MatCommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatSelectModule, [{
    type: NgModule,
    args: [{
      imports: [OverlayModule, MatOptionModule, MatCommonModule, MatSelect, MatSelectTrigger],
      exports: [CdkScrollableModule, MatFormFieldModule, MatSelect, MatSelectTrigger, MatOptionModule, MatCommonModule],
      providers: [MAT_SELECT_SCROLL_STRATEGY_PROVIDER]
    }]
  }], null, null);
})();

// src/components/employee-management/add-employee/add-employee.ts
var _c02 = (a0) => ({ "placeholder": a0 });
function AddEmployee_div_25_ng_container_12_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Name is required. ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_12_p_1_ng_template_2_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Please enter a valid full name ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_12_p_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEmployee_div_25_ng_container_12_p_1_ng_template_2_span_0_Template, 2, 0, "span", 22);
  }
  if (rf & 2) {
    const nameCtrl_r2 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275property("ngIf", nameCtrl_r2.errors["invalidFullName"]);
  }
}
function AddEmployee_div_25_ng_container_12_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_12_p_1_span_1_Template, 2, 0, "span", 70)(2, AddEmployee_div_25_ng_container_12_p_1_ng_template_2_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const nameInvalid_r3 = \u0275\u0275reference(3);
    const nameCtrl_r2 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", nameCtrl_r2.errors["required"])("ngIfElse", nameInvalid_r3);
  }
}
function AddEmployee_div_25_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_12_p_1_Template, 4, 2, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const nameCtrl_r2 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (nameCtrl_r2.touched || nameCtrl_r2.dirty) && nameCtrl_r2.errors);
  }
}
function AddEmployee_div_25_ng_container_17_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Email is required ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_17_p_1_ng_template_2_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Invalid email format ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_17_p_1_ng_template_2_ng_template_1_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Email must end with @acelucid.com. ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_17_p_1_ng_template_2_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEmployee_div_25_ng_container_17_p_1_ng_template_2_ng_template_1_span_0_Template, 2, 0, "span", 22);
  }
  if (rf & 2) {
    const emailCtrl_r4 = \u0275\u0275nextContext(3).ngIf;
    \u0275\u0275property("ngIf", emailCtrl_r4.errors["acelucidDomain"]);
  }
}
function AddEmployee_div_25_ng_container_17_p_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEmployee_div_25_ng_container_17_p_1_ng_template_2_span_0_Template, 2, 0, "span", 70)(1, AddEmployee_div_25_ng_container_17_p_1_ng_template_2_ng_template_1_Template, 1, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const emailDomain_r5 = \u0275\u0275reference(2);
    const emailCtrl_r4 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275property("ngIf", emailCtrl_r4.errors["email"])("ngIfElse", emailDomain_r5);
  }
}
function AddEmployee_div_25_ng_container_17_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_17_p_1_span_1_Template, 2, 0, "span", 70)(2, AddEmployee_div_25_ng_container_17_p_1_ng_template_2_Template, 3, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const emailFormat_r6 = \u0275\u0275reference(3);
    const emailCtrl_r4 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", emailCtrl_r4.errors["required"])("ngIfElse", emailFormat_r6);
  }
}
function AddEmployee_div_25_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_17_p_1_Template, 4, 2, "p", 71);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const emailCtrl_r4 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (emailCtrl_r4.touched || emailCtrl_r4.dirty) && emailCtrl_r4.errors);
  }
}
function AddEmployee_div_25_ng_container_23_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275text(1, "Department is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_23_p_1_Template, 2, 0, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const departmentCtrl_r7 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (departmentCtrl_r7.touched || departmentCtrl_r7.dirty) && (departmentCtrl_r7.errors == null ? null : departmentCtrl_r7.errors["required"]));
  }
}
function AddEmployee_div_25_ng_container_28_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275text(1, "Designation is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_28_p_1_Template, 2, 0, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const designationCtrl_r8 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (designationCtrl_r8.touched || designationCtrl_r8.dirty) && (designationCtrl_r8.errors == null ? null : designationCtrl_r8.errors["required"]));
  }
}
function AddEmployee_div_25_ng_container_52_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Employment type is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_52_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_52_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const typeCtrl_r9 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", typeCtrl_r9.errors["required"]);
  }
}
function AddEmployee_div_25_ng_container_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_52_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const typeCtrl_r9 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (typeCtrl_r9.touched || typeCtrl_r9.dirty) && typeCtrl_r9.errors);
  }
}
function AddEmployee_div_25_ng_container_68_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Phone number is required. ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_68_p_1_ng_template_2_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Invalid phone number ");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_25_ng_container_68_p_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEmployee_div_25_ng_container_68_p_1_ng_template_2_span_0_Template, 2, 0, "span", 22);
  }
  if (rf & 2) {
    const phoneCtrl_r11 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275property("ngIf", phoneCtrl_r11.errors["invalidPhoneNumber"]);
  }
}
function AddEmployee_div_25_ng_container_68_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_68_p_1_span_1_Template, 2, 0, "span", 70)(2, AddEmployee_div_25_ng_container_68_p_1_ng_template_2_Template, 1, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const phoneInvalid_r12 = \u0275\u0275reference(3);
    const phoneCtrl_r11 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", phoneCtrl_r11.errors["required"])("ngIfElse", phoneInvalid_r12);
  }
}
function AddEmployee_div_25_ng_container_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_25_ng_container_68_p_1_Template, 4, 2, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const phoneCtrl_r11 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (phoneCtrl_r11.touched || phoneCtrl_r11.dirty) && phoneCtrl_r11.errors);
  }
}
function AddEmployee_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 31)(2, "div", 32)(3, "div", 33);
    \u0275\u0275element(4, "img", 34);
    \u0275\u0275elementStart(5, "label", 35);
    \u0275\u0275element(6, "input", 36);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(7, "div", 37)(8, "div", 38)(9, "label", 39);
    \u0275\u0275text(10, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 40);
    \u0275\u0275template(12, AddEmployee_div_25_ng_container_12_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 38)(14, "label", 39);
    \u0275\u0275text(15, "Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 41);
    \u0275\u0275template(17, AddEmployee_div_25_ng_container_17_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 37)(19, "div", 38)(20, "label", 39);
    \u0275\u0275text(21, "Department/Team");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 42);
    \u0275\u0275template(23, AddEmployee_div_25_ng_container_23_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 38)(25, "label", 39);
    \u0275\u0275text(26, "Designation/Job Title");
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "input", 43);
    \u0275\u0275template(28, AddEmployee_div_25_ng_container_28_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 37)(30, "div", 44)(31, "label", 39);
    \u0275\u0275text(32, "Date of Joining");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "mat-form-field", 45);
    \u0275\u0275element(34, "input", 46)(35, "mat-datepicker-toggle", 47)(36, "mat-datepicker", null, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 48)(39, "label", 39);
    \u0275\u0275text(40, "Employment Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "select", 49)(42, "option", 50);
    \u0275\u0275text(43, "Select type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "option");
    \u0275\u0275text(45, "Full-time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "option");
    \u0275\u0275text(47, "Part-time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "option");
    \u0275\u0275text(49, "Contract");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "option");
    \u0275\u0275text(51, "Intern");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(52, AddEmployee_div_25_ng_container_52_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(53, "div", 37)(54, "div", 51)(55, "label", 39);
    \u0275\u0275text(56, "Assigning Manager");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "select", 52)(58, "option", 53);
    \u0275\u0275text(59, "Select a manager");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(60, "div", 54)(61, "h5");
    \u0275\u0275text(62, "Personal Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(63, "div", 55)(64, "div", 56)(65, "label", 39);
    \u0275\u0275text(66, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "input", 57);
    \u0275\u0275listener("keypress", function AddEmployee_div_25_Template_input_keypress_67_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.allowOnlyNumbers($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(68, AddEmployee_div_25_ng_container_68_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(69, "div", 58)(70, "label", 39);
    \u0275\u0275text(71, "Date of Birth");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "mat-form-field", 45);
    \u0275\u0275element(73, "input", 59)(74, "mat-datepicker-toggle", 47)(75, "mat-datepicker", null, 1);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(77, "div", 37)(78, "div", 60)(79, "label", 39);
    \u0275\u0275text(80, "Gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "select", 61)(82, "option", 53);
    \u0275\u0275text(83, "Select gender");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "option");
    \u0275\u0275text(85, "Male");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "option");
    \u0275\u0275text(87, "Female");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "option");
    \u0275\u0275text(89, "Other");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(90, "div", 60)(91, "label", 39);
    \u0275\u0275text(92, "Blood Group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "select", 62)(94, "option", 53);
    \u0275\u0275text(95, "Select blood group");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(96, "option");
    \u0275\u0275text(97, "A+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "option");
    \u0275\u0275text(99, "A-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "option");
    \u0275\u0275text(101, "B+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(102, "option");
    \u0275\u0275text(103, "B-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "option");
    \u0275\u0275text(105, "AB+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(106, "option");
    \u0275\u0275text(107, "AB-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "option");
    \u0275\u0275text(109, "O+");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "option");
    \u0275\u0275text(111, "O-");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(112, "div", 63)(113, "div", 64)(114, "label", 39);
    \u0275\u0275text(115, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275element(116, "textarea", 65);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(117, "div", 37)(118, "div", 66)(119, "label", 39);
    \u0275\u0275text(120, "Work Location");
    \u0275\u0275elementEnd();
    \u0275\u0275element(121, "input", 67);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_13_0;
    let tmp_16_0;
    let tmp_22_0;
    let tmp_24_0;
    const picker1_r13 = \u0275\u0275reference(37);
    const picker2_r14 = \u0275\u0275reference(76);
    const ctx_r9 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. John Doe" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("name"));
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. john.doe@email.com" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("email"));
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. Engineering" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("department"));
    \u0275\u0275advance(4);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. Software Engineer" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("designation"));
    \u0275\u0275advance(6);
    \u0275\u0275property("matDatepicker", picker1_r13);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker1_r13);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(25, _c02, !((tmp_13_0 = ctx_r9.employeeForm.get("type")) == null ? null : tmp_13_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r9.mode === "add" ? "Select type" : null);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("type"));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(27, _c02, !((tmp_16_0 = ctx_r9.employeeForm.get("assigning_manager")) == null ? null : tmp_16_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r9.mode === "add" ? "Select a manager" : null);
    \u0275\u0275advance(10);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. 9876543210" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("phone_number"));
    \u0275\u0275advance(5);
    \u0275\u0275property("matDatepicker", picker2_r14);
    \u0275\u0275advance();
    \u0275\u0275property("for", picker2_r14);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(29, _c02, !((tmp_22_0 = ctx_r9.employeeForm.get("gender")) == null ? null : tmp_22_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r9.mode === "add" ? "Select gender" : null);
    \u0275\u0275advance(12);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(31, _c02, !((tmp_24_0 = ctx_r9.employeeForm.get("bloodgroup")) == null ? null : tmp_24_0.value)));
    \u0275\u0275attribute("placeholder", ctx_r9.mode === "add" ? "Select blood group" : null);
    \u0275\u0275advance(23);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. 123 Main St, City, State" : "");
    \u0275\u0275advance(5);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. Mumbai" : "");
  }
}
function AddEmployee_div_26_ng_container_10_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Aadhaar number is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_10_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_10_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const aadhaarCtrl_r15 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", aadhaarCtrl_r15.errors["required"]);
  }
}
function AddEmployee_div_26_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_10_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const aadhaarCtrl_r15 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (aadhaarCtrl_r15.touched || aadhaarCtrl_r15.dirty) && aadhaarCtrl_r15.errors);
  }
}
function AddEmployee_div_26_ng_container_17_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "PAN number is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_17_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_17_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const panCtrl_r16 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", panCtrl_r16.errors["required"]);
  }
}
function AddEmployee_div_26_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_17_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const panCtrl_r16 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (panCtrl_r16.touched || panCtrl_r16.dirty) && panCtrl_r16.errors);
  }
}
function AddEmployee_div_26_ng_container_28_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Account holder name is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_28_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_28_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const accountHolderCtrl_r17 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", accountHolderCtrl_r17.errors["required"]);
  }
}
function AddEmployee_div_26_ng_container_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_28_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const accountHolderCtrl_r17 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (accountHolderCtrl_r17.touched || accountHolderCtrl_r17.dirty) && accountHolderCtrl_r17.errors);
  }
}
function AddEmployee_div_26_ng_container_35_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Bank name is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_35_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_35_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const bankNameCtrl_r18 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", bankNameCtrl_r18.errors["required"]);
  }
}
function AddEmployee_div_26_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_35_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const bankNameCtrl_r18 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (bankNameCtrl_r18.touched || bankNameCtrl_r18.dirty) && bankNameCtrl_r18.errors);
  }
}
function AddEmployee_div_26_ng_container_42_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Account number is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_42_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_42_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const accountNumberCtrl_r19 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", accountNumberCtrl_r19.errors["required"]);
  }
}
function AddEmployee_div_26_ng_container_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_42_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const accountNumberCtrl_r19 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (accountNumberCtrl_r19.touched || accountNumberCtrl_r19.dirty) && accountNumberCtrl_r19.errors);
  }
}
function AddEmployee_div_26_ng_container_49_p_1_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "IFSC code is required");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_div_26_ng_container_49_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 69);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_49_p_1_span_1_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ifscCtrl_r20 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ifscCtrl_r20.errors["required"]);
  }
}
function AddEmployee_div_26_ng_container_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, AddEmployee_div_26_ng_container_49_p_1_Template, 2, 1, "p", 68);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ifscCtrl_r20 = ctx.ngIf;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ifscCtrl_r20.touched || ifscCtrl_r20.dirty) && ifscCtrl_r20.errors);
  }
}
function AddEmployee_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 72)(2, "h5", 73);
    \u0275\u0275text(3, "Financial & Compliance Information (Optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 37)(5, "div", 74)(6, "label");
    \u0275\u0275text(7, "Aadhaar Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div");
    \u0275\u0275element(9, "input", 75);
    \u0275\u0275template(10, AddEmployee_div_26_ng_container_10_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 37)(12, "div", 74)(13, "label");
    \u0275\u0275text(14, "PAN Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div");
    \u0275\u0275element(16, "input", 76);
    \u0275\u0275template(17, AddEmployee_div_26_ng_container_17_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 77)(19, "h5", 73);
    \u0275\u0275text(20, "Bank Details");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 78)(22, "div", 37)(23, "div", 74)(24, "label");
    \u0275\u0275text(25, "Account Holder Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div");
    \u0275\u0275element(27, "input", 79);
    \u0275\u0275template(28, AddEmployee_div_26_ng_container_28_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 37)(30, "div", 74)(31, "label");
    \u0275\u0275text(32, "Bank Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div");
    \u0275\u0275element(34, "input", 80);
    \u0275\u0275template(35, AddEmployee_div_26_ng_container_35_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "div", 37)(37, "div", 74)(38, "label");
    \u0275\u0275text(39, "Account Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div");
    \u0275\u0275element(41, "input", 81);
    \u0275\u0275template(42, AddEmployee_div_26_ng_container_42_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(43, "div", 37)(44, "div", 74)(45, "label");
    \u0275\u0275text(46, "IFSC Code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div");
    \u0275\u0275element(48, "input", 82);
    \u0275\u0275template(49, AddEmployee_div_26_ng_container_49_Template, 2, 1, "ng-container", 22);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r9 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. 1234 5678 9012" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("aadhaar"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. ABCDE1234F" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("pan"));
    \u0275\u0275advance(10);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. John Doe" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("accountHolder"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. HDFC Bank" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("bankName"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. 1234567890" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("accountNumber"));
    \u0275\u0275advance(6);
    \u0275\u0275property("placeholder", ctx_r9.mode === "add" ? "e.g. HDFC0001234" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r9.employeeForm.get("ifsc"));
  }
}
function AddEmployee_button_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 83);
    \u0275\u0275listener("click", function AddEmployee_button_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.prevStep());
    });
    \u0275\u0275text(1, "Back");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_button_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 84);
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function AddEmployee_button_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 85);
    \u0275\u0275listener("click", function AddEmployee_button_34_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.nextStep());
    });
    \u0275\u0275text(1, "Save & Next");
    \u0275\u0275elementEnd();
  }
}
var AddEmployee = class _AddEmployee {
  router;
  fb;
  fetchResource;
  employeeService;
  cdr;
  toastr;
  open = false;
  employeeData = null;
  mode = "add";
  close = new EventEmitter();
  employeeChanged = new EventEmitter();
  step = 1;
  employeeForm;
  user_id = 0;
  loading = false;
  constructor(router, fb, fetchResource, employeeService, cdr, toastr) {
    this.router = router;
    this.fb = fb;
    this.fetchResource = fetchResource;
    this.employeeService = employeeService;
    this.cdr = cdr;
    this.toastr = toastr;
    this.employeeForm = this.fb.group({
      id: [""],
      name: ["", [Validators.required, this.fullNameValidator]],
      email: ["", [Validators.required, Validators.email, this.acelucidEmailValidator]],
      google_id: [""],
      email_verified_at: [""],
      employee_id: [""],
      status: ["Inactive", Validators.required],
      designation: ["", Validators.required],
      department: ["", Validators.required],
      type: ["", Validators.required],
      joining_date: [""],
      phone_number: ["", [Validators.required, this.phoneNumberValidator]],
      dob: [""],
      gender: [""],
      bloodgroup: [""],
      address: [""],
      work_location: [""],
      assigning_manager: [""],
      aadhaar: ["", Validators.required],
      pan: ["", Validators.required],
      accountHolder: ["", Validators.required],
      bankName: ["", Validators.required],
      accountNumber: ["", Validators.required],
      ifsc: ["", Validators.required],
      created_at: [""],
      updated_at: [""]
    });
  }
  acelucidEmailValidator(control) {
    const value = control.value;
    if (value && !value.endsWith("@acelucid.com")) {
      return { acelucidDomain: true };
    }
    return null;
  }
  fullNameValidator(control) {
    const value = control.value;
    if (value && /[^a-zA-Z.\s]/.test(value)) {
      return { invalidFullName: true };
    }
    return null;
  }
  phoneNumberValidator(control) {
    const value = control.value;
    if (value && !/^[0-9]{10}$/.test(value)) {
      return { invalidPhoneNumber: true };
    }
    return null;
  }
  ngOnInit() {
    if (this.employeeData) {
      this.user_id = this.employeeData.id;
      const patchData = __spreadValues({}, this.employeeData);
      ["gender", "assigning_manager", "type"].forEach((field) => {
        if (patchData[field] && typeof patchData[field] === "string") {
          patchData[field] = patchData[field].charAt(0).toUpperCase() + patchData[field].slice(1);
        }
      });
      this.employeeForm.patchValue(patchData);
      if (this.employeeData.data) {
        this.employeeForm.patchValue({
          aadhaar: this.employeeData.data.aadhaar_number,
          pan: this.employeeData.data.pan_number,
          accountHolder: this.employeeData.data.account_holder_name,
          bankName: this.employeeData.data.bank_name,
          accountNumber: this.employeeData.data.account_number,
          ifsc: this.employeeData.data.ifsc_code
        });
      }
    }
  }
  ngOnChanges(changes) {
    if (changes["employeeData"] && changes["employeeData"].currentValue) {
      this.employeeForm.patchValue(changes["employeeData"].currentValue);
    }
  }
  async nextStep() {
    const fieldsToTouch = [
      "name",
      "email",
      "phone_number",
      "status",
      "designation",
      "department",
      "type"
    ];
    fieldsToTouch.forEach((field) => {
      this.employeeForm.get(field)?.markAsTouched();
      this.employeeForm.get(field)?.updateValueAndValidity();
    });
    if (this.employeeForm.get("name")?.invalid || this.employeeForm.get("email")?.invalid || this.employeeForm.get("phone_number")?.invalid || this.employeeForm.get("status")?.invalid || this.employeeForm.get("designation")?.invalid || this.employeeForm.get("department")?.invalid || this.employeeForm.get("type")?.invalid) {
      return;
    }
    if (this.step < 2) {
      if (this.mode === "edit" && this.employeeForm.value.employee_id) {
        this.loading = true;
        try {
          const dataToSend = __spreadValues({}, this.employeeForm.value);
          if (dataToSend.type && typeof dataToSend.type === "string") {
            dataToSend.type = dataToSend.type.toLowerCase();
          }
          if (dataToSend.gender && typeof dataToSend.gender === "string") {
            dataToSend.gender = dataToSend.gender.toLowerCase();
          }
          const result = await this.fetchResource.fetch(this.employeeService.updateEmployeePersonalDetails(this.user_id, dataToSend));
          if (result) {
            this.step++;
            this.cdr.detectChanges();
            this.employeeChanged.emit();
          } else {
            this.toastr.error("Failed to update employee details", "Error");
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error) {
          this.toastr.error(error?.message || "Failed to update employee details", "Error");
          this.loading = false;
          this.cdr.detectChanges();
        } finally {
          if (this.loading) {
            this.loading = false;
            this.cdr.detectChanges();
          }
        }
      } else if (this.mode === "add") {
        this.loading = true;
        try {
          const dataToSend = __spreadValues({}, this.employeeForm.value);
          if (dataToSend.type && typeof dataToSend.type === "string") {
            dataToSend.type = dataToSend.type.toLowerCase();
          }
          if (dataToSend.gender && typeof dataToSend.gender === "string") {
            dataToSend.gender = dataToSend.gender.toLowerCase();
          }
          dataToSend.status = "active";
          const result = await this.fetchResource.fetch(this.employeeService.addEmployee(dataToSend));
          if (result) {
            this.user_id = result.employee.id;
            this.step++;
            this.cdr.detectChanges();
            this.employeeChanged.emit();
          } else {
            this.toastr.error("Failed to add employee", "Error");
            this.loading = false;
            this.cdr.detectChanges();
          }
        } catch (error) {
          this.toastr.error(error?.message || "Failed to add employee", "Error");
          this.loading = false;
          this.cdr.detectChanges();
        } finally {
          if (this.loading) {
            this.loading = false;
            this.cdr.detectChanges();
          }
        }
      }
    }
  }
  prevStep() {
    if (this.step > 1)
      this.step--;
  }
  onClose() {
    this.close.emit();
  }
  onSave() {
    if (this.mode === "add" && this.step === 2) {
      const fieldsToTouch = [
        "aadhaar",
        "pan",
        "accountHolder",
        "bankName",
        "accountNumber",
        "ifsc"
      ];
      fieldsToTouch.forEach((field) => {
        this.employeeForm.get(field)?.markAsTouched();
        this.employeeForm.get(field)?.updateValueAndValidity();
      });
      if (this.employeeForm.get("aadhaar")?.invalid || this.employeeForm.get("pan")?.invalid || this.employeeForm.get("accountHolder")?.invalid || this.employeeForm.get("bankName")?.invalid || this.employeeForm.get("accountNumber")?.invalid || this.employeeForm.get("ifsc")?.invalid) {
        return;
      }
      this.loading = true;
      const dataToSend = {
        user_id: this.user_id,
        aadhaar_number: this.employeeForm.value.aadhaar,
        pan_number: this.employeeForm.value.pan,
        account_holder_name: this.employeeForm.value.accountHolder,
        bank_name: this.employeeForm.value.bankName,
        account_number: this.employeeForm.value.accountNumber,
        ifsc_code: this.employeeForm.value.ifsc
      };
      this.fetchResource.fetch(this.employeeService.addFinancials(dataToSend)).then((result) => {
        if (result) {
          this.toastr.success("Financial details saved successfully", "Success");
          this.employeeChanged.emit();
          this.close.emit();
        } else {
          this.toastr.error("Failed to save financial details", "Error");
        }
        this.loading = false;
        this.cdr.detectChanges();
      }).catch((error) => {
        this.toastr.error(error?.message || "Failed to save financial details", "Error");
        this.loading = false;
        this.cdr.detectChanges();
      });
    } else if (this.mode === "edit" && this.step === 2) {
      const fieldsToTouch = [
        "aadhaar",
        "pan",
        "accountHolder",
        "bankName",
        "accountNumber",
        "ifsc"
      ];
      fieldsToTouch.forEach((field) => {
        this.employeeForm.get(field)?.markAsTouched();
        this.employeeForm.get(field)?.updateValueAndValidity();
      });
      if (this.employeeForm.get("aadhaar")?.invalid || this.employeeForm.get("pan")?.invalid || this.employeeForm.get("accountHolder")?.invalid || this.employeeForm.get("bankName")?.invalid || this.employeeForm.get("accountNumber")?.invalid || this.employeeForm.get("ifsc")?.invalid) {
        return;
      }
      this.loading = true;
      const dataToSend = {
        user_id: this.user_id,
        aadhaar_number: this.employeeForm.value.aadhaar,
        pan_number: this.employeeForm.value.pan,
        account_holder_name: this.employeeForm.value.accountHolder,
        bank_name: this.employeeForm.value.bankName,
        account_number: this.employeeForm.value.accountNumber,
        ifsc_code: this.employeeForm.value.ifsc
      };
      this.fetchResource.fetch(this.employeeService.updateFinancials(dataToSend)).then((result) => {
        if (result) {
          this.toastr.success("Financial details updated successfully", "Success");
          this.employeeChanged.emit();
          this.close.emit();
        } else {
          this.toastr.error("Failed to update financial details", "Error");
        }
        this.loading = false;
        this.cdr.detectChanges();
      }).catch((error) => {
        this.toastr.error(error?.message || "Failed to update financial details", "Error");
        this.loading = false;
        this.cdr.detectChanges();
      });
    } else {
      this.close.emit();
    }
  }
  allowOnlyNumbers(event) {
    const charCode = event.charCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
  static \u0275fac = function AddEmployee_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddEmployee)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(FetchResource), \u0275\u0275directiveInject(EmployeeManagement), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(ToastrService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddEmployee, selectors: [["app-add-employee"]], inputs: { open: "open", employeeData: "employeeData", mode: "mode" }, outputs: { close: "close", employeeChanged: "employeeChanged" }, features: [\u0275\u0275NgOnChangesFeature], decls: 35, vars: 22, consts: [["picker1", ""], ["picker2", ""], ["nameInvalid", ""], ["emailFormat", ""], ["emailDomain", ""], ["phoneInvalid", ""], [1, "modal-overlay"], [1, "modal-dialog"], [1, "modal-header"], [1, "modal-title", 2, "height", "10vh"], [1, "text-[#6F6C8F]", 2, "height", "10vh"], ["type", "button", 1, "close-btn", 3, "click"], [1, "stepper-wrapper"], [1, "stepper"], [1, "step-circle"], [1, "step-line-container"], [1, "step-line-left"], [1, "step-line-right"], [1, "step-labels"], [1, "modal-content"], [1, "overflow-y-auto", "AddEmpForm", 3, "ngSubmit", "formGroup"], ["style", "margin-right: 5%;", 4, "ngIf"], [4, "ngIf"], [1, "modal-footer"], [1, "footer-left"], ["type", "button", "style", "background-color: #f3f4f6; color: #333; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;", 3, "click", 4, "ngIf"], [1, "footer-right"], ["type", "button", "onmouseover", "this.style.backgroundColor='#b91c1c'", "onmouseout", "this.style.backgroundColor='#ef4444'", 2, "background-color", "#ef4444", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"], ["type", "submit", "style", "background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s;", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 4, "ngIf"], ["type", "button", "style", "background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 3, "click", 4, "ngIf"], [2, "margin-right", "5%"], [1, "profile-upload-row"], [1, "profile-upload"], [1, "profile-img-placeholder", "h-[20vh]", "relative"], ["src", "assets/images/GroupAddEmp.svg", "alt", "Add Employee", 1, "profile-svg", 2, "width", "60%", "height", "75%", "display", "block", "margin", "2% auto"], [1, "profile-upload-label"], ["type", "file", 2, "display", "none"], [1, "form-row"], [1, "form-group"], [1, "label-name", "font-medium"], ["formControlName", "name", 3, "placeholder"], ["formControlName", "email", 3, "placeholder"], ["formControlName", "department", 3, "placeholder"], ["formControlName", "designation", 3, "placeholder"], [1, "form-group", 2, "width", "48%", "height", "12vh"], ["appearance", "outline", 2, "width", "100%"], ["type", "text", "matInput", "", "formControlName", "joining_date", "placeholder", "dd-mm-yyyy", "readonly", "", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], [1, "form-group", "flex", "flex-col", 2, "width", "48%", "height", "12vh"], ["formControlName", "type", 2, "padding-top", "3%", "padding-bottom", "3%", 3, "ngClass"], ["value", "", "disabled", "", "hidden", ""], [1, "form-group", "flex", "flex-col", 2, "width", "100%", "height", "12vh"], ["formControlName", "assigning_manager", 2, "padding-top", "2%", "padding-bottom", "2%", 3, "ngClass"], ["value", "", "disabled", "", "selected", "", "hidden", ""], [1, "section-label", "py-3"], [1, "form-row", 2, "margin-bottom", "2%"], [1, "form-group", 2, "width", "48%"], ["type", "text", "inputmode", "numeric", "pattern", "[0-9]*", "formControlName", "phone_number", 3, "keypress", "placeholder"], [1, "form-group", "flex", "flex-col", "dob", 2, "width", "48%", "height", "12vh"], ["type", "text", "matInput", "", "formControlName", "dob", "placeholder", "dd-mm-yyyy", "readonly", "", 3, "matDatepicker"], [1, "form-group", "flex", "flex-col", 2, "width", "48%"], ["formControlName", "gender", 2, "padding-top", "3%", "padding-bottom", "3%", 3, "ngClass"], ["formControlName", "bloodgroup", 2, "padding-top", "3%", "padding-bottom", "3%", 3, "ngClass"], [1, "form-row", "textArea"], [1, "form-group", "flex", "flex-col", "w-[100%]", 2, "height", "20vh", "gap", "7%"], ["formControlName", "address", 2, "padding", "8px 12px", "height", "20vh", "border", "1px solid #ddd", "border-radius", "4px", "font-size", "1rem", 3, "placeholder"], [1, "form-group", "flex", "flex-col", 2, "width", "100%"], ["formControlName", "work_location", 3, "placeholder"], ["class", "text-red-500 text-sm", "style", "margin-top: 0px; margin-bottom: 0%;", 4, "ngIf"], [1, "text-red-500", "text-sm", 2, "margin-top", "0px", "margin-bottom", "0%"], [4, "ngIf", "ngIfElse"], ["class", "text-red-500 text-sm ", "style", "margin-top: 0px; margin-bottom: 0%;", 4, "ngIf"], [1, "section-label", "pt-4"], [1, ""], [1, "form-group", "w-full", "font-semibold", 2, "height", "11vh"], ["formControlName", "aadhaar", 3, "placeholder"], ["formControlName", "pan", 3, "placeholder"], [1, "section-label", "py-2"], [1, "bank-details-box", 2, "border", "1px solid #ddd", "border-radius", "6px", "padding", "16px", "margin-bottom", "16px"], ["formControlName", "accountHolder", 3, "placeholder"], ["formControlName", "bankName", 3, "placeholder"], ["formControlName", "accountNumber", 3, "placeholder"], ["formControlName", "ifsc", 3, "placeholder"], ["type", "button", 2, "background-color", "#f3f4f6", "color", "#333", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"], ["type", "submit", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 2, "background-color", "#22c55e", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s"], ["type", "button", "onmouseover", "this.style.backgroundColor='#16a34a'", "onmouseout", "this.style.backgroundColor='#22c55e'", 2, "background-color", "#22c55e", "color", "#fff", "padding", "8px 16px", "border-radius", "6px", "border", "none", "font-weight", "600", "transition", "background 0.2s", "margin-right", "8px", 3, "click"]], template: function AddEmployee_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "span", 9);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 10);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 11);
      \u0275\u0275listener("click", function AddEmployee_Template_button_click_7_listener() {
        return ctx.onClose();
      });
      \u0275\u0275text(8, "\xD7");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 12)(10, "div", 13)(11, "div", 14);
      \u0275\u0275text(12, "1");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 15);
      \u0275\u0275element(14, "div", 16)(15, "div", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 14);
      \u0275\u0275text(17, "2");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 18)(19, "span");
      \u0275\u0275text(20, "Employee Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "span");
      \u0275\u0275text(22, "Financial & Compliance");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 19)(24, "form", 20);
      \u0275\u0275listener("ngSubmit", function AddEmployee_Template_form_ngSubmit_24_listener() {
        return ctx.onSave();
      });
      \u0275\u0275template(25, AddEmployee_div_25_Template, 122, 33, "div", 21)(26, AddEmployee_div_26_Template, 50, 12, "div", 22);
      \u0275\u0275elementStart(27, "div", 23)(28, "div", 24);
      \u0275\u0275template(29, AddEmployee_button_29_Template, 2, 0, "button", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "div", 26)(31, "button", 27);
      \u0275\u0275listener("click", function AddEmployee_Template_button_click_31_listener() {
        return ctx.onClose();
      });
      \u0275\u0275text(32, "Cancel");
      \u0275\u0275elementEnd();
      \u0275\u0275template(33, AddEmployee_button_33_Template, 2, 0, "button", 28)(34, AddEmployee_button_34_Template, 2, 0, "button", 29);
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275classProp("blur-loading", ctx.loading && ctx.step < 2);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.mode === "edit" ? "Edit Employee" : "Add New Employee");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.mode === "edit" ? "Update the employee's main details." : "Fill in the details below to add a new employee to the system");
      \u0275\u0275advance(5);
      \u0275\u0275classProp("active", ctx.step === 1)("completed", ctx.step > 1);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("filled", ctx.step > 1);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.step === 2);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("active", ctx.step === 1);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.step === 2);
      \u0275\u0275advance(3);
      \u0275\u0275property("formGroup", ctx.employeeForm);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.step === 1);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.step === 2);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.step > 1);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.step === 2);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.step < 2);
    }
  }, dependencies: [CommonModule, NgClass, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, PatternValidator, FormGroupDirective, FormControlName, MatDatepickerModule, MatDatepicker, MatDatepickerInput, MatDatepickerToggle, MatFormFieldModule, MatFormField, MatSuffix, MatInputModule, MatInput, MatNativeDateModule, MatSelectModule], styles: [`

.modal-overlay[_ngcontent-%COMP%] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
}
.modal-dialog[_ngcontent-%COMP%] {
  background: #fff;
  width: 40%;
  min-width: 400px;
  height: 100vh;
  max-height: 100vh;
  box-shadow: -4px 0 32px rgba(0, 0, 0, 0.18);
  position: relative;
  margin: 0;
  display: flex;
  flex-direction: column;
  padding: 1% 2%;
  overflow: hidden;
}
.modal-header[_ngcontent-%COMP%] {
  height: 15vh;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative !important;
  pointer-events: auto !important;
  z-index: 20;
}
.modal-title[_ngcontent-%COMP%] {
  font-size: 1.5rem;
  font-weight: bold;
  color: #FF0000;
}
.modal-content[_ngcontent-%COMP%] {
  margin-bottom: 3%;
  min-height: 0;
}
.close-btn[_ngcontent-%COMP%] {
  width: 5%;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #888;
  position: relative;
  top: -65%;
  left: 96%;
  pointer-events: auto !important;
  z-index: 9999 !important;
  height: 12vh;
}
.modal-desc[_ngcontent-%COMP%] {
  color: #888;
  margin-bottom: 16px;
  padding: 0 24px;
}
.stepper-wrapper[_ngcontent-%COMP%] {
  width: 95%;
  height: 22vh;
  padding-left: 3%;
  padding-right: 1%;
}
.stepper[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  position: relative;
  height: 60%;
}
.stepper[_ngcontent-%COMP%]   .step-circle[_ngcontent-%COMP%] {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #E0E0E0;
  color: #888;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.3rem;
  z-index: 2;
  transition: background 0.2s, color 0.2s;
}
.stepper[_ngcontent-%COMP%]   .step-circle.active[_ngcontent-%COMP%], 
.stepper[_ngcontent-%COMP%]   .step-circle.completed[_ngcontent-%COMP%] {
  background: #FF0000;
}
.stepper[_ngcontent-%COMP%]   .step-circle.active[_ngcontent-%COMP%] {
  color: #fff;
}
.stepper[_ngcontent-%COMP%]   .step-circle.completed[_ngcontent-%COMP%] {
  color: #fff;
}
.step-line-container[_ngcontent-%COMP%] {
  flex: 1;
  display: flex;
  align-items: center;
  height: 8px;
  margin: 0 0.5rem;
  min-width: 80px;
  position: static;
}
.step-line-left[_ngcontent-%COMP%] {
  height: 6px;
  border-radius: 3px 0 0 3px;
  background: #E0E0E0;
  flex: 1;
  margin-right: 0;
  transition: background 0.2s;
  position: static;
}
.step-line-left.filled[_ngcontent-%COMP%] {
  background: #FF0000;
}
.step-line-right[_ngcontent-%COMP%] {
  height: 6px;
  border-radius: 0 3px 3px 0;
  background: #E0E0E0;
  flex: 1;
  margin-left: 0;
  position: static;
}
.step-labels[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  margin-top: 0;
  padding: 0 8px;
}
.step-labels[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  color: #222;
  font-size: 1rem;
  font-weight: 500;
  margin-top: 0.25rem;
  min-width: 120px;
  text-align: center;
}
.step-labels[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%] {
  color: #FF0000;
  font-weight: bold;
}
.form-row[_ngcontent-%COMP%] {
  display: flex;
  gap: 8%;
  margin-bottom: 4%;
  width: 100%;
}
.form-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  flex: 1;
  padding: 1% 12px;
  border: 1px solid #BABABA;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
}
.form-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 5%;
  height: 10vh;
  width: 100%;
}
.modal-footer[_ngcontent-%COMP%] {
  position: absolute;
  left: 0;
  bottom: 0;
  top: 88%;
  width: 100%;
  background: #fff;
  padding: 16px 24px 16px 24px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  justify-content: space-between;
  z-index: 10;
}
.modal-footer[_ngcontent-%COMP%]   .footer-left[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
}
.modal-footer[_ngcontent-%COMP%]   .footer-right[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
}
.modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  padding: 8px 18px;
  border-radius: 4px;
  border: none;
  font-size: 1rem;
  cursor: pointer;
}
.modal-footer[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%] {
  background: #FF0000;
  color: #fff;
}
.modal-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:not([type=submit]) {
  background: #eee;
  color: #333;
}
.modal-content[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  padding-bottom: 11%;
  padding-right: 2%;
}
.AddEmpForm[_ngcontent-%COMP%] {
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
}
.AddEmpForm[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 0.5em;
  background: transparent;
}
.AddEmpForm[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  background: transparent;
}
.blur-loading[_ngcontent-%COMP%] {
  filter: blur(1.5px);
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  transition: filter 0.2s;
}
.modal-content[_ngcontent-%COMP%], 
.modal-dialog[_ngcontent-%COMP%] {
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
}
.modal-content[_ngcontent-%COMP%]::-webkit-scrollbar, 
.modal-dialog[_ngcontent-%COMP%]::-webkit-scrollbar {
  width: 8px;
  background: #f5f5f5;
}
.modal-content[_ngcontent-%COMP%]::-webkit-scrollbar-thumb, 
.modal-dialog[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {
  background: #b0b0b0;
  border-radius: 4px;
}
select[_ngcontent-%COMP%], 
.modal-content[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {
  color: #222;
  border: 1px solid #bababa;
  border-radius: 4px;
  padding: 1% 40px 1% 16px;
  font-size: 1rem;
  font-family: inherit;
  background: #fff;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url('data:image/svg+xml;utf8,<svg fill="%238a99a7" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/></svg>');
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 20px 20px;
  transition: border-color 0.2s;
  width: 100%;
  box-sizing: border-box;
}
input[_ngcontent-%COMP%]::placeholder {
  color: #bababa;
  opacity: 1;
}
.label-name[_ngcontent-%COMP%] {
  font-family: "Outfit", sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 21.6px;
  letter-spacing: 0px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.mat-mdc-form-field[_ngcontent-%COMP%] {
  font-family: "Outfit", sans-serif;
}
  .mat-mdc-form-field-infix {
  padding-top: 2% !important;
  padding-bottom: 1% !important;
  min-height: 4% !important;
  width: 0px !important;
}
  .mat-mdc-text-field-wrapper {
  padding: 0px !important;
}
  input::placeholder, 
  textarea::placeholder {
  color: #8a99a7 !important;
  opacity: 1 !important;
}
  .mdc-notched-outline, 
  .mdc-notched-outline__leading, 
  .mdc-notched-outline__notch, 
  .mdc-notched-outline__trailing {
  border-color: #BABABA !important;
}
select.placeholder[_ngcontent-%COMP%] {
  cursor: default !important;
  color: #9eabb6 !important;
  background-color: #fff;
  font-weight: 400;
  border-color: #bababa;
  opacity: 1;
}
@media screen and (min-width: 1366px) {
  .modal-content[_ngcontent-%COMP%] {
    padding-bottom: 18%;
  }
  .form-group[_ngcontent-%COMP%] {
    height: 6vh;
  }
  .form-row[_ngcontent-%COMP%] {
    height: 7vh;
  }
  .dob[_ngcontent-%COMP%] {
    height: 108% !important;
  }
  .textArea[_ngcontent-%COMP%] {
    height: 20vh;
  }
}
@media screen and (max-width: 1024px) and (min-height: 1366px) {
  .modal-content[_ngcontent-%COMP%] {
    padding-bottom: 27%;
  }
  .modal-dialog[_ngcontent-%COMP%] {
    width: 50%;
  }
  .modal-header[_ngcontent-%COMP%] {
    height: 10vh;
  }
  .stepper-wrapper[_ngcontent-%COMP%] {
    height: 10vh;
  }
  .form-group[_ngcontent-%COMP%] {
    height: 5vh;
  }
  .form-row[_ngcontent-%COMP%] {
    height: 7vh;
  }
  .textArea[_ngcontent-%COMP%] {
    height: 20vh;
  }
  .dob[_ngcontent-%COMP%] {
    height: 7vh !important;
  }
}
/*# sourceMappingURL=add-employee.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddEmployee, [{
    type: Component,
    args: [{ selector: "app-add-employee", standalone: true, imports: [CommonModule, ReactiveFormsModule, MatDatepickerModule, MatFormFieldModule, MatInputModule, MatNativeDateModule, MatSelectModule], template: `<div class="modal-overlay">\r
  <div class="modal-dialog" [class.blur-loading]="loading && step < 2">\r
    <div class="modal-header">\r
      <span class="modal-title" style="height: 10vh;">{{ mode === 'edit' ? 'Edit Employee' : 'Add New Employee' }}</span>\r
      <p class="text-[#6F6C8F]" style="height: 10vh;">{{ mode === 'edit' ? "Update the employee's main details." : 'Fill in the details below to add a new employee to the system' }}</p>\r
      <button type="button" (click)="onClose()" class="close-btn">&times;</button>\r
    </div>\r
    <div class="stepper-wrapper">\r
      <div class="stepper">\r
        <div class="step-circle" [class.active]="step === 1" [class.completed]="step > 1">1</div>\r
        <div class="step-line-container">\r
          <div class="step-line-left" [class.filled]="step > 1"></div>\r
          <div class="step-line-right"></div>\r
        </div>\r
        <div class="step-circle" [class.active]="step === 2">2</div>\r
      </div>\r
      <div class="step-labels">\r
        <span [class.active]="step === 1">Employee Details</span>\r
        <span [class.active]="step === 2">Financial & Compliance</span>\r
      </div>\r
    </div>\r
    <div class="modal-content">\r
      <form [formGroup]="employeeForm" (ngSubmit)="onSave()" class="overflow-y-auto AddEmpForm">\r
        <div *ngIf="step === 1" style="margin-right: 5%;">\r
          <div class="profile-upload-row">\r
            <div class="profile-upload">\r
              <div class="profile-img-placeholder h-[20vh] relative ">\r
                <img src="assets/images/GroupAddEmp.svg" alt="Add Employee" class="profile-svg" style="width: 60%; height: 75%; display: block; margin: 2% auto;" />\r
                <label class="profile-upload-label">\r
                  <input type="file" style="display:none" />\r
                </label>\r
              </div>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label class="label-name font-medium">Full Name</label>\r
              <input formControlName="name" [placeholder]="mode === 'add' ? 'e.g. John Doe' : ''" />\r
              <ng-container *ngIf="employeeForm.get('name') as nameCtrl">\r
                <p *ngIf="(nameCtrl.touched || nameCtrl.dirty) && nameCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                  <span *ngIf="nameCtrl.errors['required']; else nameInvalid">\r
                    Name is required.\r
                  </span>\r
                  <ng-template #nameInvalid>\r
                    <span *ngIf="nameCtrl.errors['invalidFullName']">\r
                      Please enter a valid full name\r
                    </span>\r
                  </ng-template>\r
                </p>\r
              </ng-container>\r
            </div>\r
            <div class="form-group">\r
              <label class="label-name font-medium">Email Address</label>\r
              <input formControlName="email" [placeholder]="mode === 'add' ? 'e.g. john.doe@email.com' : ''" />\r
              <ng-container *ngIf="employeeForm.get('email') as emailCtrl">\r
                <p *ngIf="(emailCtrl.touched || emailCtrl.dirty) && emailCtrl.errors" class="text-red-500 text-sm "style="margin-top: 0px; margin-bottom: 0%;">\r
                  <span *ngIf="emailCtrl.errors['required']; else emailFormat">\r
                    Email is required\r
                  </span>\r
                  <ng-template #emailFormat>\r
                    <span *ngIf="emailCtrl.errors['email']; else emailDomain">\r
                      Invalid email format\r
                    </span>\r
                    <ng-template #emailDomain>\r
                      <span *ngIf="emailCtrl.errors['acelucidDomain']">\r
                        Email must end with &#64;acelucid.com.\r
                      </span>\r
                    </ng-template>\r
                  </ng-template>\r
                </p>\r
              </ng-container>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group">\r
              <label class="label-name font-medium">Department/Team</label>\r
              <input formControlName="department" [placeholder]="mode === 'add' ? 'e.g. Engineering' : ''" />\r
              <ng-container *ngIf="employeeForm.get('department') as departmentCtrl">\r
                <p *ngIf="(departmentCtrl.touched || departmentCtrl.dirty) && departmentCtrl.errors?.['required']" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">Department is required</p>\r
              </ng-container>\r
            </div>\r
            <div class="form-group">\r
              <label class="label-name font-medium">Designation/Job Title</label>\r
              <input formControlName="designation" [placeholder]="mode === 'add' ? 'e.g. Software Engineer' : ''" />\r
              <ng-container *ngIf="employeeForm.get('designation') as designationCtrl">\r
                <p *ngIf="(designationCtrl.touched || designationCtrl.dirty) && designationCtrl.errors?.['required']" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">Designation is required</p>\r
              </ng-container>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group" style="width: 48%; height: 12vh;">\r
              <label class="label-name font-medium">Date of Joining</label>\r
              <mat-form-field appearance="outline" style="width: 100%;">\r
                <input\r
                  type="text"\r
                  matInput\r
                  [matDatepicker]="picker1"\r
                  formControlName="joining_date"\r
                  placeholder="dd-mm-yyyy"\r
                  readonly\r
                />\r
                <mat-datepicker-toggle matSuffix [for]="picker1"></mat-datepicker-toggle>\r
                <mat-datepicker #picker1></mat-datepicker>\r
              </mat-form-field>\r
            </div>\r
            <div class="form-group flex flex-col" style="width: 48%; height: 12vh;">\r
              <label class="label-name font-medium">Employment Type</label>\r
              <select formControlName="type" [ngClass]="{'placeholder': !employeeForm.get('type')?.value}" [attr.placeholder]="mode === 'add' ? 'Select type' : null" style="padding-top: 3%;padding-bottom: 3%;">\r
                <option value="" disabled hidden>Select type</option>\r
                <option>Full-time</option>\r
                <option>Part-time</option>\r
                <option>Contract</option>\r
                <option>Intern</option>\r
              </select>\r
              <ng-container *ngIf="employeeForm.get('type') as typeCtrl">\r
                <p *ngIf="(typeCtrl.touched || typeCtrl.dirty) && typeCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                  <span *ngIf="typeCtrl.errors['required']">Employment type is required</span>\r
                </p>\r
              </ng-container>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col "style="width: 100%; height: 12vh;">\r
              <label class="label-name font-medium">Assigning Manager</label>\r
              <select formControlName="assigning_manager" [ngClass]="{'placeholder': !employeeForm.get('assigning_manager')?.value}" [attr.placeholder]="mode === 'add' ? 'Select a manager' : null" style="padding-top: 2%;padding-bottom: 2%;">\r
                <option value="" disabled selected hidden>Select a manager</option>\r
              </select>\r
            </div>\r
          </div>\r
          <div class="section-label py-3"><h5>Personal Information (Optional)</h5></div>\r
          <div class="form-row" style="margin-bottom: 2%;">\r
            <div class="form-group" style="width: 48%;">\r
              <label class="label-name font-medium">Phone Number</label>\r
              <input\r
                type="text"\r
                inputmode="numeric"\r
                pattern="[0-9]*"\r
                formControlName="phone_number"\r
                [placeholder]="mode === 'add' ? 'e.g. 9876543210' : ''"\r
                (keypress)="allowOnlyNumbers($event)"\r
              />\r
              <ng-container *ngIf="employeeForm.get('phone_number') as phoneCtrl">\r
                <p *ngIf="(phoneCtrl.touched || phoneCtrl.dirty) && phoneCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                  <span *ngIf="phoneCtrl.errors['required']; else phoneInvalid">\r
                    Phone number is required.\r
                  </span>\r
                  <ng-template #phoneInvalid>\r
                    <span *ngIf="phoneCtrl.errors['invalidPhoneNumber']">\r
                      Invalid phone number\r
                    </span>\r
                  </ng-template>\r
                </p>\r
              </ng-container>\r
            </div>\r
            <div class="form-group flex flex-col dob" style="width: 48%; height: 12vh;">\r
              <label class="label-name font-medium">Date of Birth</label>\r
              <mat-form-field appearance="outline" style="width: 100%;">\r
                <input\r
                  type="text"\r
                  matInput\r
                  [matDatepicker]="picker2"\r
                  formControlName="dob"\r
                  placeholder="dd-mm-yyyy"\r
                  readonly\r
                />\r
                <mat-datepicker-toggle matSuffix [for]="picker2"></mat-datepicker-toggle>\r
                <mat-datepicker #picker2></mat-datepicker>\r
              </mat-form-field>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col" style="width: 48%;">\r
              <label class="label-name font-medium">Gender</label>\r
              <select formControlName="gender" [ngClass]="{'placeholder': !employeeForm.get('gender')?.value}" [attr.placeholder]="mode === 'add' ? 'Select gender' : null" style="padding-top: 3%;padding-bottom: 3%;">\r
                <option value="" disabled selected hidden>Select gender</option>\r
                <option>Male</option>\r
                <option>Female</option>\r
                <option>Other</option>\r
              </select>\r
            </div>\r
            <div class="form-group flex flex-col" style="width: 48%;">\r
              <label class="label-name font-medium">Blood Group</label>\r
              <select formControlName="bloodgroup" [ngClass]="{'placeholder': !employeeForm.get('bloodgroup')?.value}" [attr.placeholder]="mode === 'add' ? 'Select blood group' : null" style="padding-top: 3%;padding-bottom: 3%;"\r
              >\r
                <option value="" disabled selected hidden>Select blood group</option>\r
                <option>A+</option>\r
                <option>A-</option>\r
                <option>B+</option>\r
                <option>B-</option>\r
                <option>AB+</option>\r
                <option>AB-</option>\r
                <option>O+</option>\r
                <option>O-</option>\r
              </select>\r
            </div>\r
          </div>\r
          <div class="form-row textArea">\r
            <div class="form-group flex flex-col w-[100%]" style="height: 20vh; gap: 7%;">\r
              <label class="label-name font-medium">Address</label>\r
              <textarea formControlName="address" [placeholder]="mode === 'add' ? 'e.g. 123 Main St, City, State' : ''" style="padding: 8px 12px; height: 20vh;\r
              border: 1px solid #ddd;\r
              border-radius: 4px;\r
              font-size: 1rem;"></textarea>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group flex flex-col " style="width: 100%;">\r
              <label class="label-name font-medium">Work Location</label>\r
              <input formControlName="work_location" [placeholder]="mode === 'add' ? 'e.g. Mumbai' : ''" />\r
            </div>\r
          </div>\r
        </div>\r
        <div *ngIf="step === 2">\r
          <div class="section-label pt-4"><h5 class="">Financial & Compliance Information (Optional)</h5></div>\r
          <div class="form-row">\r
            <div class="form-group w-full font-semibold" style="height: 11vh;">\r
              <label>Aadhaar Number</label>\r
              <div>\r
                <input formControlName="aadhaar" [placeholder]="mode === 'add' ? 'e.g. 1234 5678 9012' : ''" />\r
                <ng-container *ngIf="employeeForm.get('aadhaar') as aadhaarCtrl">\r
                  <p *ngIf="(aadhaarCtrl.touched || aadhaarCtrl.dirty) && aadhaarCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                    <span *ngIf="aadhaarCtrl.errors['required']">Aadhaar number is required</span>\r
                  </p>\r
                </ng-container>\r
              </div>\r
            </div>\r
          </div>\r
          <div class="form-row">\r
            <div class="form-group w-full font-semibold" style="height: 11vh;">\r
              <label>PAN Number</label>\r
              <div>\r
                <input formControlName="pan" [placeholder]="mode === 'add' ? 'e.g. ABCDE1234F' : ''" />\r
                <ng-container *ngIf="employeeForm.get('pan') as panCtrl">\r
                  <p *ngIf="(panCtrl.touched || panCtrl.dirty) && panCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                    <span *ngIf="panCtrl.errors['required']">PAN number is required</span>\r
                  </p>\r
                </ng-container>\r
              </div>\r
            </div>\r
          </div>\r
          <div class="section-label py-2"><h5 class="">Bank Details</h5></div>\r
          <div class="bank-details-box" style="border: 1px solid #ddd; border-radius: 6px; padding: 16px; margin-bottom: 16px;">\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold" style="height: 11vh;">\r
                <label>Account Holder Name</label>\r
                <div>\r
                  <input formControlName="accountHolder" [placeholder]="mode === 'add' ? 'e.g. John Doe' : ''" />\r
                  <ng-container *ngIf="employeeForm.get('accountHolder') as accountHolderCtrl">\r
                    <p *ngIf="(accountHolderCtrl.touched || accountHolderCtrl.dirty) && accountHolderCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                      <span *ngIf="accountHolderCtrl.errors['required']">Account holder name is required</span>\r
                    </p>\r
                  </ng-container>\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold" style="height: 11vh;">\r
                <label>Bank Name</label>\r
                <div>\r
                  <input formControlName="bankName" [placeholder]="mode === 'add' ? 'e.g. HDFC Bank' : ''" />\r
                  <ng-container *ngIf="employeeForm.get('bankName') as bankNameCtrl">\r
                    <p *ngIf="(bankNameCtrl.touched || bankNameCtrl.dirty) && bankNameCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                      <span *ngIf="bankNameCtrl.errors['required']">Bank name is required</span>\r
                    </p>\r
                  </ng-container>\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold" style="height: 11vh;">\r
                <label>Account Number</label>\r
                <div>\r
                  <input formControlName="accountNumber" [placeholder]="mode === 'add' ? 'e.g. 1234567890' : ''" />\r
                  <ng-container *ngIf="employeeForm.get('accountNumber') as accountNumberCtrl">\r
                    <p *ngIf="(accountNumberCtrl.touched || accountNumberCtrl.dirty) && accountNumberCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                      <span *ngIf="accountNumberCtrl.errors['required']">Account number is required</span>\r
                    </p>\r
                  </ng-container>\r
                </div>\r
              </div>\r
            </div>\r
            <div class="form-row">\r
              <div class="form-group w-full font-semibold" style="height: 11vh;">\r
                <label>IFSC Code</label>\r
                <div>\r
                  <input formControlName="ifsc" [placeholder]="mode === 'add' ? 'e.g. HDFC0001234' : ''" />\r
                  <ng-container *ngIf="employeeForm.get('ifsc') as ifscCtrl">\r
                    <p *ngIf="(ifscCtrl.touched || ifscCtrl.dirty) && ifscCtrl.errors" class="text-red-500 text-sm" style="margin-top: 0px; margin-bottom: 0%;">\r
                      <span *ngIf="ifscCtrl.errors['required']">IFSC code is required</span>\r
                    </p>\r
                  </ng-container>\r
                </div>\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
        <div class="modal-footer">\r
          <div class="footer-left">\r
            <button type="button" *ngIf="step > 1" (click)="prevStep()" style="background-color: #f3f4f6; color: #333; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;">Back</button>\r
          </div>\r
          <div class="footer-right">\r
            <button type="button" (click)="onClose()" style="background-color: #ef4444; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;" onmouseover="this.style.backgroundColor='#b91c1c'" onmouseout="this.style.backgroundColor='#ef4444'">Cancel</button>\r
            <button type="submit" *ngIf="step === 2" style="background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s;" onmouseover="this.style.backgroundColor='#16a34a'" onmouseout="this.style.backgroundColor='#22c55e'">Save</button>\r
            <button type="button" *ngIf="step < 2" (click)="nextStep()" style="background-color: #22c55e; color: #fff; padding: 8px 16px; border-radius: 6px; border: none; font-weight: 600; transition: background 0.2s; margin-right: 8px;" onmouseover="this.style.backgroundColor='#16a34a'" onmouseout="this.style.backgroundColor='#22c55e'">Save & Next</button>\r
          </div>\r
        </div>\r
      </form>\r
    </div>\r
  </div>\r
</div>\r
`, styles: [`/* src/components/employee-management/add-employee/add-employee.css */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
}
.modal-dialog {
  background: #fff;
  width: 40%;
  min-width: 400px;
  height: 100vh;
  max-height: 100vh;
  box-shadow: -4px 0 32px rgba(0, 0, 0, 0.18);
  position: relative;
  margin: 0;
  display: flex;
  flex-direction: column;
  padding: 1% 2%;
  overflow: hidden;
}
.modal-header {
  height: 15vh;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  position: relative !important;
  pointer-events: auto !important;
  z-index: 20;
}
.modal-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #FF0000;
}
.modal-content {
  margin-bottom: 3%;
  min-height: 0;
}
.close-btn {
  width: 5%;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #888;
  position: relative;
  top: -65%;
  left: 96%;
  pointer-events: auto !important;
  z-index: 9999 !important;
  height: 12vh;
}
.modal-desc {
  color: #888;
  margin-bottom: 16px;
  padding: 0 24px;
}
.stepper-wrapper {
  width: 95%;
  height: 22vh;
  padding-left: 3%;
  padding-right: 1%;
}
.stepper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  position: relative;
  height: 60%;
}
.stepper .step-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #E0E0E0;
  color: #888;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.3rem;
  z-index: 2;
  transition: background 0.2s, color 0.2s;
}
.stepper .step-circle.active,
.stepper .step-circle.completed {
  background: #FF0000;
}
.stepper .step-circle.active {
  color: #fff;
}
.stepper .step-circle.completed {
  color: #fff;
}
.step-line-container {
  flex: 1;
  display: flex;
  align-items: center;
  height: 8px;
  margin: 0 0.5rem;
  min-width: 80px;
  position: static;
}
.step-line-left {
  height: 6px;
  border-radius: 3px 0 0 3px;
  background: #E0E0E0;
  flex: 1;
  margin-right: 0;
  transition: background 0.2s;
  position: static;
}
.step-line-left.filled {
  background: #FF0000;
}
.step-line-right {
  height: 6px;
  border-radius: 0 3px 3px 0;
  background: #E0E0E0;
  flex: 1;
  margin-left: 0;
  position: static;
}
.step-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 0;
  padding: 0 8px;
}
.step-labels span {
  color: #222;
  font-size: 1rem;
  font-weight: 500;
  margin-top: 0.25rem;
  min-width: 120px;
  text-align: center;
}
.step-labels .active {
  color: #FF0000;
  font-weight: bold;
}
.form-row {
  display: flex;
  gap: 8%;
  margin-bottom: 4%;
  width: 100%;
}
.form-row input {
  flex: 1;
  padding: 1% 12px;
  border: 1px solid #BABABA;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 5%;
  height: 10vh;
  width: 100%;
}
.modal-footer {
  position: absolute;
  left: 0;
  bottom: 0;
  top: 88%;
  width: 100%;
  background: #fff;
  padding: 16px 24px 16px 24px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  justify-content: space-between;
  z-index: 10;
}
.modal-footer .footer-left {
  display: flex;
  align-items: center;
}
.modal-footer .footer-right {
  display: flex;
  align-items: center;
}
.modal-footer button {
  padding: 8px 18px;
  border-radius: 4px;
  border: none;
  font-size: 1rem;
  cursor: pointer;
}
.modal-footer button[type=submit] {
  background: #FF0000;
  color: #fff;
}
.modal-footer button:not([type=submit]) {
  background: #eee;
  color: #333;
}
.modal-content {
  flex: 1 1 auto;
  padding-bottom: 11%;
  padding-right: 2%;
}
.AddEmpForm {
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
}
.AddEmpForm::-webkit-scrollbar {
  width: 0.5em;
  background: transparent;
}
.AddEmpForm::-webkit-scrollbar-thumb {
  background: transparent;
}
.blur-loading {
  filter: blur(1.5px);
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  transition: filter 0.2s;
}
.modal-content,
.modal-dialog {
  scrollbar-width: thin;
  scrollbar-color: #b0b0b0 #f5f5f5;
}
.modal-content::-webkit-scrollbar,
.modal-dialog::-webkit-scrollbar {
  width: 8px;
  background: #f5f5f5;
}
.modal-content::-webkit-scrollbar-thumb,
.modal-dialog::-webkit-scrollbar-thumb {
  background: #b0b0b0;
  border-radius: 4px;
}
select,
.modal-content select {
  color: #222;
  border: 1px solid #bababa;
  border-radius: 4px;
  padding: 1% 40px 1% 16px;
  font-size: 1rem;
  font-family: inherit;
  background: #fff;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url('data:image/svg+xml;utf8,<svg fill="%238a99a7" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M7 10l5 5 5-5z"/></svg>');
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 20px 20px;
  transition: border-color 0.2s;
  width: 100%;
  box-sizing: border-box;
}
input::placeholder {
  color: #bababa;
  opacity: 1;
}
.label-name {
  font-family: "Outfit", sans-serif;
  font-weight: 500;
  font-size: 16px;
  line-height: 21.6px;
  letter-spacing: 0px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.mat-mdc-form-field {
  font-family: "Outfit", sans-serif;
}
::ng-deep .mat-mdc-form-field-infix {
  padding-top: 2% !important;
  padding-bottom: 1% !important;
  min-height: 4% !important;
  width: 0px !important;
}
::ng-deep .mat-mdc-text-field-wrapper {
  padding: 0px !important;
}
::ng-deep input::placeholder,
::ng-deep textarea::placeholder {
  color: #8a99a7 !important;
  opacity: 1 !important;
}
::ng-deep .mdc-notched-outline,
::ng-deep .mdc-notched-outline__leading,
::ng-deep .mdc-notched-outline__notch,
::ng-deep .mdc-notched-outline__trailing {
  border-color: #BABABA !important;
}
select.placeholder {
  cursor: default !important;
  color: #9eabb6 !important;
  background-color: #fff;
  font-weight: 400;
  border-color: #bababa;
  opacity: 1;
}
@media screen and (min-width: 1366px) {
  .modal-content {
    padding-bottom: 18%;
  }
  .form-group {
    height: 6vh;
  }
  .form-row {
    height: 7vh;
  }
  .dob {
    height: 108% !important;
  }
  .textArea {
    height: 20vh;
  }
}
@media screen and (max-width: 1024px) and (min-height: 1366px) {
  .modal-content {
    padding-bottom: 27%;
  }
  .modal-dialog {
    width: 50%;
  }
  .modal-header {
    height: 10vh;
  }
  .stepper-wrapper {
    height: 10vh;
  }
  .form-group {
    height: 5vh;
  }
  .form-row {
    height: 7vh;
  }
  .textArea {
    height: 20vh;
  }
  .dob {
    height: 7vh !important;
  }
}
/*# sourceMappingURL=add-employee.css.map */
`] }]
  }], () => [{ type: Router }, { type: FormBuilder }, { type: FetchResource }, { type: EmployeeManagement }, { type: ChangeDetectorRef }, { type: ToastrService }], { open: [{
    type: Input
  }], employeeData: [{
    type: Input
  }], mode: [{
    type: Input
  }], close: [{
    type: Output
  }], employeeChanged: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddEmployee, { className: "AddEmployee", filePath: "src/components/employee-management/add-employee/add-employee.ts", lineNumber: 21 });
})();

export {
  AddEmployee
};
//# sourceMappingURL=chunk-3YJPKQGV.js.map
