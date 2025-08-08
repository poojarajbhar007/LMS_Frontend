import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-6IPS3YWG.js";
import {
  MatIcon,
  MatIconModule
} from "./chunk-7Q7OMA4L.js";
import {
  MatSelectModule,
  UniqueSelectionDispatcher
} from "./chunk-XG54EVU5.js";
import {
  MatInputModule
} from "./chunk-36RF2Y5F.js";
import {
  MatFormFieldModule
} from "./chunk-UN2J7ZDC.js";
import {
  CdkPortalOutlet,
  MatButton,
  MatButtonModule,
  PortalModule,
  TemplatePortal,
  _StructuralStylesLoader,
  _animationsDisabled
} from "./chunk-7BJ4YD7U.js";
import {
  ENTER,
  FocusKeyManager,
  FocusMonitor,
  MatCommonModule,
  SPACE,
  _CdkPrivateStyleLoader,
  _IdGenerator,
  hasModifierKey
} from "./chunk-KFU36WNR.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormControl,
  FormsModule,
  MaxValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  ReactiveFormsModule,
  RequiredValidator,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-VPLOUCWB.js";
import {
  CommonModule,
  NgIf
} from "./chunk-WFZDCTH6.js";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  DOCUMENT,
  Directive,
  EMPTY,
  ElementRef,
  EventEmitter,
  HostAttributeToken,
  InjectionToken,
  Input,
  NgModule,
  NgZone,
  Output,
  QueryList,
  Renderer2,
  Subject,
  Subscription,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
  booleanAttribute,
  filter,
  inject,
  merge,
  numberAttribute,
  setClassMetadata,
  signal,
  startWith,
  take,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-B4KHZMIM.js";

// node_modules/@angular/cdk/fesm2022/accordion.mjs
var CDK_ACCORDION = new InjectionToken("CdkAccordion");
var CdkAccordion = class _CdkAccordion {
  /** Emits when the state of the accordion changes */
  _stateChanges = new Subject();
  /** Stream that emits true/false when openAll/closeAll is triggered. */
  _openCloseAllActions = new Subject();
  /** A readonly id value to use for unique selection coordination. */
  id = inject(_IdGenerator).getId("cdk-accordion-");
  /** Whether the accordion should allow multiple expanded accordion items simultaneously. */
  multi = false;
  /** Opens all enabled accordion items in an accordion where multi is enabled. */
  openAll() {
    if (this.multi) {
      this._openCloseAllActions.next(true);
    }
  }
  /** Closes all enabled accordion items. */
  closeAll() {
    this._openCloseAllActions.next(false);
  }
  ngOnChanges(changes) {
    this._stateChanges.next(changes);
  }
  ngOnDestroy() {
    this._stateChanges.complete();
    this._openCloseAllActions.complete();
  }
  static \u0275fac = function CdkAccordion_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkAccordion)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkAccordion,
    selectors: [["cdk-accordion"], ["", "cdkAccordion", ""]],
    inputs: {
      multi: [2, "multi", "multi", booleanAttribute]
    },
    exportAs: ["cdkAccordion"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: CDK_ACCORDION,
      useExisting: _CdkAccordion
    }]), \u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkAccordion, [{
    type: Directive,
    args: [{
      selector: "cdk-accordion, [cdkAccordion]",
      exportAs: "cdkAccordion",
      providers: [{
        provide: CDK_ACCORDION,
        useExisting: CdkAccordion
      }]
    }]
  }], null, {
    multi: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var CdkAccordionItem = class _CdkAccordionItem {
  accordion = inject(CDK_ACCORDION, {
    optional: true,
    skipSelf: true
  });
  _changeDetectorRef = inject(ChangeDetectorRef);
  _expansionDispatcher = inject(UniqueSelectionDispatcher);
  /** Subscription to openAll/closeAll events. */
  _openCloseAllSubscription = Subscription.EMPTY;
  /** Event emitted every time the AccordionItem is closed. */
  closed = new EventEmitter();
  /** Event emitted every time the AccordionItem is opened. */
  opened = new EventEmitter();
  /** Event emitted when the AccordionItem is destroyed. */
  destroyed = new EventEmitter();
  /**
   * Emits whenever the expanded state of the accordion changes.
   * Primarily used to facilitate two-way binding.
   * @docs-private
   */
  expandedChange = new EventEmitter();
  /** The unique AccordionItem id. */
  id = inject(_IdGenerator).getId("cdk-accordion-child-");
  /** Whether the AccordionItem is expanded. */
  get expanded() {
    return this._expanded;
  }
  set expanded(expanded) {
    if (this._expanded !== expanded) {
      this._expanded = expanded;
      this.expandedChange.emit(expanded);
      if (expanded) {
        this.opened.emit();
        const accordionId = this.accordion ? this.accordion.id : this.id;
        this._expansionDispatcher.notify(this.id, accordionId);
      } else {
        this.closed.emit();
      }
      this._changeDetectorRef.markForCheck();
    }
  }
  _expanded = false;
  /** Whether the AccordionItem is disabled. */
  get disabled() {
    return this._disabled();
  }
  set disabled(value) {
    this._disabled.set(value);
  }
  _disabled = signal(false);
  /** Unregister function for _expansionDispatcher. */
  _removeUniqueSelectionListener = () => {
  };
  constructor() {
  }
  ngOnInit() {
    this._removeUniqueSelectionListener = this._expansionDispatcher.listen((id, accordionId) => {
      if (this.accordion && !this.accordion.multi && this.accordion.id === accordionId && this.id !== id) {
        this.expanded = false;
      }
    });
    if (this.accordion) {
      this._openCloseAllSubscription = this._subscribeToOpenCloseAllActions();
    }
  }
  /** Emits an event for the accordion item being destroyed. */
  ngOnDestroy() {
    this.opened.complete();
    this.closed.complete();
    this.destroyed.emit();
    this.destroyed.complete();
    this._removeUniqueSelectionListener();
    this._openCloseAllSubscription.unsubscribe();
  }
  /** Toggles the expanded state of the accordion item. */
  toggle() {
    if (!this.disabled) {
      this.expanded = !this.expanded;
    }
  }
  /** Sets the expanded state of the accordion item to false. */
  close() {
    if (!this.disabled) {
      this.expanded = false;
    }
  }
  /** Sets the expanded state of the accordion item to true. */
  open() {
    if (!this.disabled) {
      this.expanded = true;
    }
  }
  _subscribeToOpenCloseAllActions() {
    return this.accordion._openCloseAllActions.subscribe((expanded) => {
      if (!this.disabled) {
        this.expanded = expanded;
      }
    });
  }
  static \u0275fac = function CdkAccordionItem_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkAccordionItem)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkAccordionItem,
    selectors: [["cdk-accordion-item"], ["", "cdkAccordionItem", ""]],
    inputs: {
      expanded: [2, "expanded", "expanded", booleanAttribute],
      disabled: [2, "disabled", "disabled", booleanAttribute]
    },
    outputs: {
      closed: "closed",
      opened: "opened",
      destroyed: "destroyed",
      expandedChange: "expandedChange"
    },
    exportAs: ["cdkAccordionItem"],
    features: [\u0275\u0275ProvidersFeature([
      // Provide `CDK_ACCORDION` as undefined to prevent nested accordion items from
      // registering to the same accordion.
      {
        provide: CDK_ACCORDION,
        useValue: void 0
      }
    ])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkAccordionItem, [{
    type: Directive,
    args: [{
      selector: "cdk-accordion-item, [cdkAccordionItem]",
      exportAs: "cdkAccordionItem",
      providers: [
        // Provide `CDK_ACCORDION` as undefined to prevent nested accordion items from
        // registering to the same accordion.
        {
          provide: CDK_ACCORDION,
          useValue: void 0
        }
      ]
    }]
  }], () => [], {
    closed: [{
      type: Output
    }],
    opened: [{
      type: Output
    }],
    destroyed: [{
      type: Output
    }],
    expandedChange: [{
      type: Output
    }],
    expanded: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var CdkAccordionModule = class _CdkAccordionModule {
  static \u0275fac = function CdkAccordionModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkAccordionModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _CdkAccordionModule,
    imports: [CdkAccordion, CdkAccordionItem],
    exports: [CdkAccordion, CdkAccordionItem]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({});
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkAccordionModule, [{
    type: NgModule,
    args: [{
      imports: [CdkAccordion, CdkAccordionItem],
      exports: [CdkAccordion, CdkAccordionItem]
    }]
  }], null, null);
})();

// node_modules/@angular/material/fesm2022/expansion.mjs
var _c0 = ["body"];
var _c1 = ["bodyWrapper"];
var _c2 = [[["mat-expansion-panel-header"]], "*", [["mat-action-row"]]];
var _c3 = ["mat-expansion-panel-header", "*", "mat-action-row"];
function MatExpansionPanel_ng_template_7_Template(rf, ctx) {
}
var _c4 = [[["mat-panel-title"]], [["mat-panel-description"]], "*"];
var _c5 = ["mat-panel-title", "mat-panel-description", "*"];
function MatExpansionPanelHeader_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 1);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 2);
    \u0275\u0275element(2, "path", 3);
    \u0275\u0275elementEnd()();
  }
}
var MAT_ACCORDION = new InjectionToken("MAT_ACCORDION");
var MAT_EXPANSION_PANEL = new InjectionToken("MAT_EXPANSION_PANEL");
var MatExpansionPanelContent = class _MatExpansionPanelContent {
  _template = inject(TemplateRef);
  _expansionPanel = inject(MAT_EXPANSION_PANEL, {
    optional: true
  });
  constructor() {
  }
  static \u0275fac = function MatExpansionPanelContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatExpansionPanelContent)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatExpansionPanelContent,
    selectors: [["ng-template", "matExpansionPanelContent", ""]]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatExpansionPanelContent, [{
    type: Directive,
    args: [{
      selector: "ng-template[matExpansionPanelContent]"
    }]
  }], () => [], null);
})();
var MAT_EXPANSION_PANEL_DEFAULT_OPTIONS = new InjectionToken("MAT_EXPANSION_PANEL_DEFAULT_OPTIONS");
var MatExpansionPanel = class _MatExpansionPanel extends CdkAccordionItem {
  _viewContainerRef = inject(ViewContainerRef);
  _animationsDisabled = _animationsDisabled();
  _document = inject(DOCUMENT);
  _ngZone = inject(NgZone);
  _elementRef = inject(ElementRef);
  _renderer = inject(Renderer2);
  _cleanupTransitionEnd;
  /** Whether the toggle indicator should be hidden. */
  get hideToggle() {
    return this._hideToggle || this.accordion && this.accordion.hideToggle;
  }
  set hideToggle(value) {
    this._hideToggle = value;
  }
  _hideToggle = false;
  /** The position of the expansion indicator. */
  get togglePosition() {
    return this._togglePosition || this.accordion && this.accordion.togglePosition;
  }
  set togglePosition(value) {
    this._togglePosition = value;
  }
  _togglePosition;
  /** An event emitted after the body's expansion animation happens. */
  afterExpand = new EventEmitter();
  /** An event emitted after the body's collapse animation happens. */
  afterCollapse = new EventEmitter();
  /** Stream that emits for changes in `@Input` properties. */
  _inputChanges = new Subject();
  /** Optionally defined accordion the expansion panel belongs to. */
  accordion = inject(MAT_ACCORDION, {
    optional: true,
    skipSelf: true
  });
  /** Content that will be rendered lazily. */
  _lazyContent;
  /** Element containing the panel's user-provided content. */
  _body;
  /** Element wrapping the panel body. */
  _bodyWrapper;
  /** Portal holding the user's content. */
  _portal;
  /** ID for the associated header element. Used for a11y labelling. */
  _headerId = inject(_IdGenerator).getId("mat-expansion-panel-header-");
  constructor() {
    super();
    const defaultOptions = inject(MAT_EXPANSION_PANEL_DEFAULT_OPTIONS, {
      optional: true
    });
    this._expansionDispatcher = inject(UniqueSelectionDispatcher);
    if (defaultOptions) {
      this.hideToggle = defaultOptions.hideToggle;
    }
  }
  /** Determines whether the expansion panel should have spacing between it and its siblings. */
  _hasSpacing() {
    if (this.accordion) {
      return this.expanded && this.accordion.displayMode === "default";
    }
    return false;
  }
  /** Gets the expanded state string. */
  _getExpandedState() {
    return this.expanded ? "expanded" : "collapsed";
  }
  /** Toggles the expanded state of the expansion panel. */
  toggle() {
    this.expanded = !this.expanded;
  }
  /** Sets the expanded state of the expansion panel to false. */
  close() {
    this.expanded = false;
  }
  /** Sets the expanded state of the expansion panel to true. */
  open() {
    this.expanded = true;
  }
  ngAfterContentInit() {
    if (this._lazyContent && this._lazyContent._expansionPanel === this) {
      this.opened.pipe(startWith(null), filter(() => this.expanded && !this._portal), take(1)).subscribe(() => {
        this._portal = new TemplatePortal(this._lazyContent._template, this._viewContainerRef);
      });
    }
    this._setupAnimationEvents();
  }
  ngOnChanges(changes) {
    this._inputChanges.next(changes);
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._cleanupTransitionEnd?.();
    this._inputChanges.complete();
  }
  /** Checks whether the expansion panel's content contains the currently-focused element. */
  _containsFocus() {
    if (this._body) {
      const focusedElement = this._document.activeElement;
      const bodyElement = this._body.nativeElement;
      return focusedElement === bodyElement || bodyElement.contains(focusedElement);
    }
    return false;
  }
  _transitionEndListener = ({
    target,
    propertyName
  }) => {
    if (target === this._bodyWrapper?.nativeElement && propertyName === "grid-template-rows") {
      this._ngZone.run(() => {
        if (this.expanded) {
          this.afterExpand.emit();
        } else {
          this.afterCollapse.emit();
        }
      });
    }
  };
  _setupAnimationEvents() {
    this._ngZone.runOutsideAngular(() => {
      if (this._animationsDisabled) {
        this.opened.subscribe(() => this._ngZone.run(() => this.afterExpand.emit()));
        this.closed.subscribe(() => this._ngZone.run(() => this.afterCollapse.emit()));
      } else {
        setTimeout(() => {
          const element = this._elementRef.nativeElement;
          this._cleanupTransitionEnd = this._renderer.listen(element, "transitionend", this._transitionEndListener);
          element.classList.add("mat-expansion-panel-animations-enabled");
        }, 200);
      }
    });
  }
  static \u0275fac = function MatExpansionPanel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatExpansionPanel)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatExpansionPanel,
    selectors: [["mat-expansion-panel"]],
    contentQueries: function MatExpansionPanel_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, MatExpansionPanelContent, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._lazyContent = _t.first);
      }
    },
    viewQuery: function MatExpansionPanel_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._body = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._bodyWrapper = _t.first);
      }
    },
    hostAttrs: [1, "mat-expansion-panel"],
    hostVars: 4,
    hostBindings: function MatExpansionPanel_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("mat-expanded", ctx.expanded)("mat-expansion-panel-spacing", ctx._hasSpacing());
      }
    },
    inputs: {
      hideToggle: [2, "hideToggle", "hideToggle", booleanAttribute],
      togglePosition: "togglePosition"
    },
    outputs: {
      afterExpand: "afterExpand",
      afterCollapse: "afterCollapse"
    },
    exportAs: ["matExpansionPanel"],
    features: [\u0275\u0275ProvidersFeature([
      // Provide MatAccordion as undefined to prevent nested expansion panels from registering
      // to the same accordion.
      {
        provide: MAT_ACCORDION,
        useValue: void 0
      },
      {
        provide: MAT_EXPANSION_PANEL,
        useExisting: _MatExpansionPanel
      }
    ]), \u0275\u0275InheritDefinitionFeature, \u0275\u0275NgOnChangesFeature],
    ngContentSelectors: _c3,
    decls: 9,
    vars: 4,
    consts: [["bodyWrapper", ""], ["body", ""], [1, "mat-expansion-panel-content-wrapper"], ["role", "region", 1, "mat-expansion-panel-content", 3, "id"], [1, "mat-expansion-panel-body"], [3, "cdkPortalOutlet"]],
    template: function MatExpansionPanel_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c2);
        \u0275\u0275projection(0);
        \u0275\u0275elementStart(1, "div", 2, 0)(3, "div", 3, 1)(5, "div", 4);
        \u0275\u0275projection(6, 1);
        \u0275\u0275template(7, MatExpansionPanel_ng_template_7_Template, 0, 0, "ng-template", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275projection(8, 2);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275attribute("inert", ctx.expanded ? null : "");
        \u0275\u0275advance(2);
        \u0275\u0275property("id", ctx.id);
        \u0275\u0275attribute("aria-labelledby", ctx._headerId);
        \u0275\u0275advance(4);
        \u0275\u0275property("cdkPortalOutlet", ctx._portal);
      }
    },
    dependencies: [CdkPortalOutlet],
    styles: [".mat-expansion-panel{box-sizing:content-box;display:block;margin:0;overflow:hidden;position:relative;background:var(--mat-expansion-container-background-color, var(--mat-sys-surface));color:var(--mat-expansion-container-text-color, var(--mat-sys-on-surface));border-radius:var(--mat-expansion-container-shape, 12px)}.mat-expansion-panel.mat-expansion-panel-animations-enabled{transition:margin 225ms cubic-bezier(0.4, 0, 0.2, 1),box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel:not([class*=mat-elevation-z]){box-shadow:0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12)}.mat-accordion .mat-expansion-panel:not(.mat-expanded),.mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing){border-radius:0}.mat-accordion .mat-expansion-panel:first-of-type{border-top-right-radius:var(--mat-expansion-container-shape, 12px);border-top-left-radius:var(--mat-expansion-container-shape, 12px)}.mat-accordion .mat-expansion-panel:last-of-type{border-bottom-right-radius:var(--mat-expansion-container-shape, 12px);border-bottom-left-radius:var(--mat-expansion-container-shape, 12px)}@media(forced-colors: active){.mat-expansion-panel{outline:solid 1px}}.mat-expansion-panel-content-wrapper{display:grid;grid-template-rows:0fr;grid-template-columns:100%}.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper{transition:grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel.mat-expanded>.mat-expansion-panel-content-wrapper{grid-template-rows:1fr}@supports not (grid-template-rows: 0fr){.mat-expansion-panel-content-wrapper{height:0}.mat-expansion-panel.mat-expanded>.mat-expansion-panel-content-wrapper{height:auto}}.mat-expansion-panel-content{display:flex;flex-direction:column;overflow:visible;min-height:0;visibility:hidden;font-family:var(--mat-expansion-container-text-font, var(--mat-sys-body-large-font));font-size:var(--mat-expansion-container-text-size, var(--mat-sys-body-large-size));font-weight:var(--mat-expansion-container-text-weight, var(--mat-sys-body-large-weight));line-height:var(--mat-expansion-container-text-line-height, var(--mat-sys-body-large-line-height));letter-spacing:var(--mat-expansion-container-text-tracking, var(--mat-sys-body-large-tracking))}.mat-expansion-panel-animations-enabled .mat-expansion-panel-content{transition:visibility 190ms linear}.mat-expansion-panel.mat-expanded>.mat-expansion-panel-content-wrapper>.mat-expansion-panel-content{visibility:visible}.mat-expansion-panel-body{padding:0 24px 16px}.mat-expansion-panel-spacing{margin:16px 0}.mat-accordion>.mat-expansion-panel-spacing:first-child,.mat-accordion>*:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing{margin-top:0}.mat-accordion>.mat-expansion-panel-spacing:last-child,.mat-accordion>*:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing{margin-bottom:0}.mat-action-row{border-top-style:solid;border-top-width:1px;display:flex;flex-direction:row;justify-content:flex-end;padding:16px 8px 16px 24px;border-top-color:var(--mat-expansion-actions-divider-color, var(--mat-sys-outline))}.mat-action-row .mat-button-base,.mat-action-row .mat-mdc-button-base{margin-left:8px}[dir=rtl] .mat-action-row .mat-button-base,[dir=rtl] .mat-action-row .mat-mdc-button-base{margin-left:0;margin-right:8px}\n"],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatExpansionPanel, [{
    type: Component,
    args: [{
      selector: "mat-expansion-panel",
      exportAs: "matExpansionPanel",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [
        // Provide MatAccordion as undefined to prevent nested expansion panels from registering
        // to the same accordion.
        {
          provide: MAT_ACCORDION,
          useValue: void 0
        },
        {
          provide: MAT_EXPANSION_PANEL,
          useExisting: MatExpansionPanel
        }
      ],
      host: {
        "class": "mat-expansion-panel",
        "[class.mat-expanded]": "expanded",
        "[class.mat-expansion-panel-spacing]": "_hasSpacing()"
      },
      imports: [CdkPortalOutlet],
      template: `<ng-content select="mat-expansion-panel-header"></ng-content>
<div class="mat-expansion-panel-content-wrapper" [attr.inert]="expanded ? null : ''" #bodyWrapper>
  <div class="mat-expansion-panel-content"
       role="region"
       [attr.aria-labelledby]="_headerId"
       [id]="id"
       #body>
    <div class="mat-expansion-panel-body">
      <ng-content></ng-content>
      <ng-template [cdkPortalOutlet]="_portal"></ng-template>
    </div>
    <ng-content select="mat-action-row"></ng-content>
  </div>
</div>
`,
      styles: [".mat-expansion-panel{box-sizing:content-box;display:block;margin:0;overflow:hidden;position:relative;background:var(--mat-expansion-container-background-color, var(--mat-sys-surface));color:var(--mat-expansion-container-text-color, var(--mat-sys-on-surface));border-radius:var(--mat-expansion-container-shape, 12px)}.mat-expansion-panel.mat-expansion-panel-animations-enabled{transition:margin 225ms cubic-bezier(0.4, 0, 0.2, 1),box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel:not([class*=mat-elevation-z]){box-shadow:0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12)}.mat-accordion .mat-expansion-panel:not(.mat-expanded),.mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing){border-radius:0}.mat-accordion .mat-expansion-panel:first-of-type{border-top-right-radius:var(--mat-expansion-container-shape, 12px);border-top-left-radius:var(--mat-expansion-container-shape, 12px)}.mat-accordion .mat-expansion-panel:last-of-type{border-bottom-right-radius:var(--mat-expansion-container-shape, 12px);border-bottom-left-radius:var(--mat-expansion-container-shape, 12px)}@media(forced-colors: active){.mat-expansion-panel{outline:solid 1px}}.mat-expansion-panel-content-wrapper{display:grid;grid-template-rows:0fr;grid-template-columns:100%}.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper{transition:grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel.mat-expanded>.mat-expansion-panel-content-wrapper{grid-template-rows:1fr}@supports not (grid-template-rows: 0fr){.mat-expansion-panel-content-wrapper{height:0}.mat-expansion-panel.mat-expanded>.mat-expansion-panel-content-wrapper{height:auto}}.mat-expansion-panel-content{display:flex;flex-direction:column;overflow:visible;min-height:0;visibility:hidden;font-family:var(--mat-expansion-container-text-font, var(--mat-sys-body-large-font));font-size:var(--mat-expansion-container-text-size, var(--mat-sys-body-large-size));font-weight:var(--mat-expansion-container-text-weight, var(--mat-sys-body-large-weight));line-height:var(--mat-expansion-container-text-line-height, var(--mat-sys-body-large-line-height));letter-spacing:var(--mat-expansion-container-text-tracking, var(--mat-sys-body-large-tracking))}.mat-expansion-panel-animations-enabled .mat-expansion-panel-content{transition:visibility 190ms linear}.mat-expansion-panel.mat-expanded>.mat-expansion-panel-content-wrapper>.mat-expansion-panel-content{visibility:visible}.mat-expansion-panel-body{padding:0 24px 16px}.mat-expansion-panel-spacing{margin:16px 0}.mat-accordion>.mat-expansion-panel-spacing:first-child,.mat-accordion>*:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing{margin-top:0}.mat-accordion>.mat-expansion-panel-spacing:last-child,.mat-accordion>*:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing{margin-bottom:0}.mat-action-row{border-top-style:solid;border-top-width:1px;display:flex;flex-direction:row;justify-content:flex-end;padding:16px 8px 16px 24px;border-top-color:var(--mat-expansion-actions-divider-color, var(--mat-sys-outline))}.mat-action-row .mat-button-base,.mat-action-row .mat-mdc-button-base{margin-left:8px}[dir=rtl] .mat-action-row .mat-button-base,[dir=rtl] .mat-action-row .mat-mdc-button-base{margin-left:0;margin-right:8px}\n"]
    }]
  }], () => [], {
    hideToggle: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    togglePosition: [{
      type: Input
    }],
    afterExpand: [{
      type: Output
    }],
    afterCollapse: [{
      type: Output
    }],
    _lazyContent: [{
      type: ContentChild,
      args: [MatExpansionPanelContent]
    }],
    _body: [{
      type: ViewChild,
      args: ["body"]
    }],
    _bodyWrapper: [{
      type: ViewChild,
      args: ["bodyWrapper"]
    }]
  });
})();
var MatExpansionPanelActionRow = class _MatExpansionPanelActionRow {
  static \u0275fac = function MatExpansionPanelActionRow_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatExpansionPanelActionRow)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatExpansionPanelActionRow,
    selectors: [["mat-action-row"]],
    hostAttrs: [1, "mat-action-row"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatExpansionPanelActionRow, [{
    type: Directive,
    args: [{
      selector: "mat-action-row",
      host: {
        class: "mat-action-row"
      }
    }]
  }], null, null);
})();
var MatExpansionPanelHeader = class _MatExpansionPanelHeader {
  panel = inject(MatExpansionPanel, {
    host: true
  });
  _element = inject(ElementRef);
  _focusMonitor = inject(FocusMonitor);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _parentChangeSubscription = Subscription.EMPTY;
  constructor() {
    inject(_CdkPrivateStyleLoader).load(_StructuralStylesLoader);
    const panel = this.panel;
    const defaultOptions = inject(MAT_EXPANSION_PANEL_DEFAULT_OPTIONS, {
      optional: true
    });
    const tabIndex = inject(new HostAttributeToken("tabindex"), {
      optional: true
    });
    const accordionHideToggleChange = panel.accordion ? panel.accordion._stateChanges.pipe(filter((changes) => !!(changes["hideToggle"] || changes["togglePosition"]))) : EMPTY;
    this.tabIndex = parseInt(tabIndex || "") || 0;
    this._parentChangeSubscription = merge(panel.opened, panel.closed, accordionHideToggleChange, panel._inputChanges.pipe(filter((changes) => {
      return !!(changes["hideToggle"] || changes["disabled"] || changes["togglePosition"]);
    }))).subscribe(() => this._changeDetectorRef.markForCheck());
    panel.closed.pipe(filter(() => panel._containsFocus())).subscribe(() => this._focusMonitor.focusVia(this._element, "program"));
    if (defaultOptions) {
      this.expandedHeight = defaultOptions.expandedHeight;
      this.collapsedHeight = defaultOptions.collapsedHeight;
    }
  }
  /** Height of the header while the panel is expanded. */
  expandedHeight;
  /** Height of the header while the panel is collapsed. */
  collapsedHeight;
  /** Tab index of the header. */
  tabIndex = 0;
  /**
   * Whether the associated panel is disabled. Implemented as a part of `FocusableOption`.
   * @docs-private
   */
  get disabled() {
    return this.panel.disabled;
  }
  /** Toggles the expanded state of the panel. */
  _toggle() {
    if (!this.disabled) {
      this.panel.toggle();
    }
  }
  /** Gets whether the panel is expanded. */
  _isExpanded() {
    return this.panel.expanded;
  }
  /** Gets the expanded state string of the panel. */
  _getExpandedState() {
    return this.panel._getExpandedState();
  }
  /** Gets the panel id. */
  _getPanelId() {
    return this.panel.id;
  }
  /** Gets the toggle position for the header. */
  _getTogglePosition() {
    return this.panel.togglePosition;
  }
  /** Gets whether the expand indicator should be shown. */
  _showToggle() {
    return !this.panel.hideToggle && !this.panel.disabled;
  }
  /**
   * Gets the current height of the header. Null if no custom height has been
   * specified, and if the default height from the stylesheet should be used.
   */
  _getHeaderHeight() {
    const isExpanded = this._isExpanded();
    if (isExpanded && this.expandedHeight) {
      return this.expandedHeight;
    } else if (!isExpanded && this.collapsedHeight) {
      return this.collapsedHeight;
    }
    return null;
  }
  /** Handle keydown event calling to toggle() if appropriate. */
  _keydown(event) {
    switch (event.keyCode) {
      // Toggle for space and enter keys.
      case SPACE:
      case ENTER:
        if (!hasModifierKey(event)) {
          event.preventDefault();
          this._toggle();
        }
        break;
      default:
        if (this.panel.accordion) {
          this.panel.accordion._handleHeaderKeydown(event);
        }
        return;
    }
  }
  /**
   * Focuses the panel header. Implemented as a part of `FocusableOption`.
   * @param origin Origin of the action that triggered the focus.
   * @docs-private
   */
  focus(origin, options) {
    if (origin) {
      this._focusMonitor.focusVia(this._element, origin, options);
    } else {
      this._element.nativeElement.focus(options);
    }
  }
  ngAfterViewInit() {
    this._focusMonitor.monitor(this._element).subscribe((origin) => {
      if (origin && this.panel.accordion) {
        this.panel.accordion._handleHeaderFocus(this);
      }
    });
  }
  ngOnDestroy() {
    this._parentChangeSubscription.unsubscribe();
    this._focusMonitor.stopMonitoring(this._element);
  }
  static \u0275fac = function MatExpansionPanelHeader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatExpansionPanelHeader)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatExpansionPanelHeader,
    selectors: [["mat-expansion-panel-header"]],
    hostAttrs: ["role", "button", 1, "mat-expansion-panel-header", "mat-focus-indicator"],
    hostVars: 13,
    hostBindings: function MatExpansionPanelHeader_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function MatExpansionPanelHeader_click_HostBindingHandler() {
          return ctx._toggle();
        })("keydown", function MatExpansionPanelHeader_keydown_HostBindingHandler($event) {
          return ctx._keydown($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx.panel._headerId)("tabindex", ctx.disabled ? -1 : ctx.tabIndex)("aria-controls", ctx._getPanelId())("aria-expanded", ctx._isExpanded())("aria-disabled", ctx.panel.disabled);
        \u0275\u0275styleProp("height", ctx._getHeaderHeight());
        \u0275\u0275classProp("mat-expanded", ctx._isExpanded())("mat-expansion-toggle-indicator-after", ctx._getTogglePosition() === "after")("mat-expansion-toggle-indicator-before", ctx._getTogglePosition() === "before");
      }
    },
    inputs: {
      expandedHeight: "expandedHeight",
      collapsedHeight: "collapsedHeight",
      tabIndex: [2, "tabIndex", "tabIndex", (value) => value == null ? 0 : numberAttribute(value)]
    },
    ngContentSelectors: _c5,
    decls: 5,
    vars: 3,
    consts: [[1, "mat-content"], [1, "mat-expansion-indicator"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 -960 960 960", "aria-hidden", "true", "focusable", "false"], ["d", "M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"]],
    template: function MatExpansionPanelHeader_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c4);
        \u0275\u0275elementStart(0, "span", 0);
        \u0275\u0275projection(1);
        \u0275\u0275projection(2, 1);
        \u0275\u0275projection(3, 2);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, MatExpansionPanelHeader_Conditional_4_Template, 3, 0, "span", 1);
      }
      if (rf & 2) {
        \u0275\u0275classProp("mat-content-hide-toggle", !ctx._showToggle());
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx._showToggle() ? 4 : -1);
      }
    },
    styles: ['.mat-expansion-panel-header{display:flex;flex-direction:row;align-items:center;padding:0 24px;border-radius:inherit;height:var(--mat-expansion-header-collapsed-state-height, 48px);font-family:var(--mat-expansion-header-text-font, var(--mat-sys-title-medium-font));font-size:var(--mat-expansion-header-text-size, var(--mat-sys-title-medium-size));font-weight:var(--mat-expansion-header-text-weight, var(--mat-sys-title-medium-weight));line-height:var(--mat-expansion-header-text-line-height, var(--mat-sys-title-medium-line-height));letter-spacing:var(--mat-expansion-header-text-tracking, var(--mat-sys-title-medium-tracking))}.mat-expansion-panel-animations-enabled .mat-expansion-panel-header{transition:height 225ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel-header::before{border-radius:inherit}.mat-expansion-panel-header.mat-expanded{height:var(--mat-expansion-header-expanded-state-height, 64px)}.mat-expansion-panel-header[aria-disabled=true]{color:var(--mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-expansion-panel-header:not([aria-disabled=true]){cursor:pointer}.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover{background:var(--mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent))}@media(hover: none){.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover{background:var(--mat-expansion-container-background-color, var(--mat-sys-surface))}}.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused,.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused{background:var(--mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent))}.mat-expansion-panel-header._mat-animation-noopable{transition:none}.mat-expansion-panel-header:focus,.mat-expansion-panel-header:hover{outline:none}.mat-expansion-panel-header.mat-expanded:focus,.mat-expansion-panel-header.mat-expanded:hover{background:inherit}.mat-expansion-panel-header.mat-expansion-toggle-indicator-before{flex-direction:row-reverse}.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator{margin:0 16px 0 0}[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator{margin:0 0 0 16px}.mat-content{display:flex;flex:1;flex-direction:row;overflow:hidden}.mat-content.mat-content-hide-toggle{margin-right:8px}[dir=rtl] .mat-content.mat-content-hide-toggle{margin-right:0;margin-left:8px}.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle{margin-left:24px;margin-right:0}[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle{margin-right:24px;margin-left:0}.mat-expansion-panel-header-title{color:var(--mat-expansion-header-text-color, var(--mat-sys-on-surface))}.mat-expansion-panel-header-title,.mat-expansion-panel-header-description{display:flex;flex-grow:1;flex-basis:0;margin-right:16px;align-items:center}[dir=rtl] .mat-expansion-panel-header-title,[dir=rtl] .mat-expansion-panel-header-description{margin-right:0;margin-left:16px}.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description{color:inherit}.mat-expansion-panel-header-description{flex-grow:2;color:var(--mat-expansion-header-description-color, var(--mat-sys-on-surface-variant))}.mat-expansion-panel-animations-enabled .mat-expansion-indicator{transition:transform 225ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator{transform:rotate(180deg)}.mat-expansion-indicator::after{border-style:solid;border-width:0 2px 2px 0;content:"";padding:3px;transform:rotate(45deg);vertical-align:middle;color:var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));display:var(--mat-expansion-legacy-header-indicator-display, none)}.mat-expansion-indicator svg{width:24px;height:24px;margin:0 -8px;vertical-align:middle;fill:var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));display:var(--mat-expansion-header-indicator-display, inline-block)}@media(forced-colors: active){.mat-expansion-panel-content{border-top:1px solid;border-top-left-radius:0;border-top-right-radius:0}}\n'],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatExpansionPanelHeader, [{
    type: Component,
    args: [{
      selector: "mat-expansion-panel-header",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      host: {
        "class": "mat-expansion-panel-header mat-focus-indicator",
        "role": "button",
        "[attr.id]": "panel._headerId",
        "[attr.tabindex]": "disabled ? -1 : tabIndex",
        "[attr.aria-controls]": "_getPanelId()",
        "[attr.aria-expanded]": "_isExpanded()",
        "[attr.aria-disabled]": "panel.disabled",
        "[class.mat-expanded]": "_isExpanded()",
        "[class.mat-expansion-toggle-indicator-after]": `_getTogglePosition() === 'after'`,
        "[class.mat-expansion-toggle-indicator-before]": `_getTogglePosition() === 'before'`,
        "[style.height]": "_getHeaderHeight()",
        "(click)": "_toggle()",
        "(keydown)": "_keydown($event)"
      },
      template: '<span class="mat-content" [class.mat-content-hide-toggle]="!_showToggle()">\n  <ng-content select="mat-panel-title"></ng-content>\n  <ng-content select="mat-panel-description"></ng-content>\n  <ng-content></ng-content>\n</span>\n\n@if (_showToggle()) {\n  <span class="mat-expansion-indicator">\n    <svg\n      xmlns="http://www.w3.org/2000/svg"\n      viewBox="0 -960 960 960"\n      aria-hidden="true"\n      focusable="false">\n      <path d="M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"/>\n    </svg>\n  </span>\n}\n',
      styles: ['.mat-expansion-panel-header{display:flex;flex-direction:row;align-items:center;padding:0 24px;border-radius:inherit;height:var(--mat-expansion-header-collapsed-state-height, 48px);font-family:var(--mat-expansion-header-text-font, var(--mat-sys-title-medium-font));font-size:var(--mat-expansion-header-text-size, var(--mat-sys-title-medium-size));font-weight:var(--mat-expansion-header-text-weight, var(--mat-sys-title-medium-weight));line-height:var(--mat-expansion-header-text-line-height, var(--mat-sys-title-medium-line-height));letter-spacing:var(--mat-expansion-header-text-tracking, var(--mat-sys-title-medium-tracking))}.mat-expansion-panel-animations-enabled .mat-expansion-panel-header{transition:height 225ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel-header::before{border-radius:inherit}.mat-expansion-panel-header.mat-expanded{height:var(--mat-expansion-header-expanded-state-height, 64px)}.mat-expansion-panel-header[aria-disabled=true]{color:var(--mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}.mat-expansion-panel-header:not([aria-disabled=true]){cursor:pointer}.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover{background:var(--mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent))}@media(hover: none){.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover{background:var(--mat-expansion-container-background-color, var(--mat-sys-surface))}}.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused,.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused{background:var(--mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent))}.mat-expansion-panel-header._mat-animation-noopable{transition:none}.mat-expansion-panel-header:focus,.mat-expansion-panel-header:hover{outline:none}.mat-expansion-panel-header.mat-expanded:focus,.mat-expansion-panel-header.mat-expanded:hover{background:inherit}.mat-expansion-panel-header.mat-expansion-toggle-indicator-before{flex-direction:row-reverse}.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator{margin:0 16px 0 0}[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator{margin:0 0 0 16px}.mat-content{display:flex;flex:1;flex-direction:row;overflow:hidden}.mat-content.mat-content-hide-toggle{margin-right:8px}[dir=rtl] .mat-content.mat-content-hide-toggle{margin-right:0;margin-left:8px}.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle{margin-left:24px;margin-right:0}[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle{margin-right:24px;margin-left:0}.mat-expansion-panel-header-title{color:var(--mat-expansion-header-text-color, var(--mat-sys-on-surface))}.mat-expansion-panel-header-title,.mat-expansion-panel-header-description{display:flex;flex-grow:1;flex-basis:0;margin-right:16px;align-items:center}[dir=rtl] .mat-expansion-panel-header-title,[dir=rtl] .mat-expansion-panel-header-description{margin-right:0;margin-left:16px}.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description{color:inherit}.mat-expansion-panel-header-description{flex-grow:2;color:var(--mat-expansion-header-description-color, var(--mat-sys-on-surface-variant))}.mat-expansion-panel-animations-enabled .mat-expansion-indicator{transition:transform 225ms cubic-bezier(0.4, 0, 0.2, 1)}.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator{transform:rotate(180deg)}.mat-expansion-indicator::after{border-style:solid;border-width:0 2px 2px 0;content:"";padding:3px;transform:rotate(45deg);vertical-align:middle;color:var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));display:var(--mat-expansion-legacy-header-indicator-display, none)}.mat-expansion-indicator svg{width:24px;height:24px;margin:0 -8px;vertical-align:middle;fill:var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));display:var(--mat-expansion-header-indicator-display, inline-block)}@media(forced-colors: active){.mat-expansion-panel-content{border-top:1px solid;border-top-left-radius:0;border-top-right-radius:0}}\n']
    }]
  }], () => [], {
    expandedHeight: [{
      type: Input
    }],
    collapsedHeight: [{
      type: Input
    }],
    tabIndex: [{
      type: Input,
      args: [{
        transform: (value) => value == null ? 0 : numberAttribute(value)
      }]
    }]
  });
})();
var MatExpansionPanelDescription = class _MatExpansionPanelDescription {
  static \u0275fac = function MatExpansionPanelDescription_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatExpansionPanelDescription)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatExpansionPanelDescription,
    selectors: [["mat-panel-description"]],
    hostAttrs: [1, "mat-expansion-panel-header-description"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatExpansionPanelDescription, [{
    type: Directive,
    args: [{
      selector: "mat-panel-description",
      host: {
        class: "mat-expansion-panel-header-description"
      }
    }]
  }], null, null);
})();
var MatExpansionPanelTitle = class _MatExpansionPanelTitle {
  static \u0275fac = function MatExpansionPanelTitle_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatExpansionPanelTitle)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatExpansionPanelTitle,
    selectors: [["mat-panel-title"]],
    hostAttrs: [1, "mat-expansion-panel-header-title"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatExpansionPanelTitle, [{
    type: Directive,
    args: [{
      selector: "mat-panel-title",
      host: {
        class: "mat-expansion-panel-header-title"
      }
    }]
  }], null, null);
})();
var MatAccordion = class _MatAccordion extends CdkAccordion {
  _keyManager;
  /** Headers belonging to this accordion. */
  _ownHeaders = new QueryList();
  /** All headers inside the accordion. Includes headers inside nested accordions. */
  _headers;
  /** Whether the expansion indicator should be hidden. */
  hideToggle = false;
  /**
   * Display mode used for all expansion panels in the accordion. Currently two display
   * modes exist:
   *  default - a gutter-like spacing is placed around any expanded panel, placing the expanded
   *     panel at a different elevation from the rest of the accordion.
   *  flat - no spacing is placed around expanded panels, showing all panels at the same
   *     elevation.
   */
  displayMode = "default";
  /** The position of the expansion indicator. */
  togglePosition = "after";
  ngAfterContentInit() {
    this._headers.changes.pipe(startWith(this._headers)).subscribe((headers) => {
      this._ownHeaders.reset(headers.filter((header) => header.panel.accordion === this));
      this._ownHeaders.notifyOnChanges();
    });
    this._keyManager = new FocusKeyManager(this._ownHeaders).withWrap().withHomeAndEnd();
  }
  /** Handles keyboard events coming in from the panel headers. */
  _handleHeaderKeydown(event) {
    this._keyManager.onKeydown(event);
  }
  _handleHeaderFocus(header) {
    this._keyManager.updateActiveItem(header);
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._keyManager?.destroy();
    this._ownHeaders.destroy();
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275MatAccordion_BaseFactory;
    return function MatAccordion_Factory(__ngFactoryType__) {
      return (\u0275MatAccordion_BaseFactory || (\u0275MatAccordion_BaseFactory = \u0275\u0275getInheritedFactory(_MatAccordion)))(__ngFactoryType__ || _MatAccordion);
    };
  })();
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatAccordion,
    selectors: [["mat-accordion"]],
    contentQueries: function MatAccordion_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, MatExpansionPanelHeader, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._headers = _t);
      }
    },
    hostAttrs: [1, "mat-accordion"],
    hostVars: 2,
    hostBindings: function MatAccordion_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("mat-accordion-multi", ctx.multi);
      }
    },
    inputs: {
      hideToggle: [2, "hideToggle", "hideToggle", booleanAttribute],
      displayMode: "displayMode",
      togglePosition: "togglePosition"
    },
    exportAs: ["matAccordion"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: MAT_ACCORDION,
      useExisting: _MatAccordion
    }]), \u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatAccordion, [{
    type: Directive,
    args: [{
      selector: "mat-accordion",
      exportAs: "matAccordion",
      providers: [{
        provide: MAT_ACCORDION,
        useExisting: MatAccordion
      }],
      host: {
        class: "mat-accordion",
        // Class binding which is only used by the test harness as there is no other
        // way for the harness to detect if multiple panel support is enabled.
        "[class.mat-accordion-multi]": "this.multi"
      }
    }]
  }], null, {
    _headers: [{
      type: ContentChildren,
      args: [MatExpansionPanelHeader, {
        descendants: true
      }]
    }],
    hideToggle: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    displayMode: [{
      type: Input
    }],
    togglePosition: [{
      type: Input
    }]
  });
})();
var MatExpansionModule = class _MatExpansionModule {
  static \u0275fac = function MatExpansionModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatExpansionModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatExpansionModule,
    imports: [MatCommonModule, CdkAccordionModule, PortalModule, MatAccordion, MatExpansionPanel, MatExpansionPanelActionRow, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription, MatExpansionPanelContent],
    exports: [MatAccordion, MatExpansionPanel, MatExpansionPanelActionRow, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription, MatExpansionPanelContent]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [MatCommonModule, CdkAccordionModule, PortalModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatExpansionModule, [{
    type: NgModule,
    args: [{
      imports: [MatCommonModule, CdkAccordionModule, PortalModule, MatAccordion, MatExpansionPanel, MatExpansionPanelActionRow, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription, MatExpansionPanelContent],
      exports: [MatAccordion, MatExpansionPanel, MatExpansionPanelActionRow, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription, MatExpansionPanelContent]
    }]
  }], null, null);
})();

// src/components/leave-management/leave-types/leave-types.ts
var _c02 = () => ({ standalone: true });
function LeaveTypes_div_221_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "label", 92);
    \u0275\u0275text(2, "Carry Forward Limit *");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 93);
    \u0275\u0275elementStart(4, "div", 38);
    \u0275\u0275text(5, " Required when carry forward is enabled ");
    \u0275\u0275elementEnd()();
  }
}
function LeaveTypes_div_223_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "label", 94);
    \u0275\u0275text(2, "Max Encashment Leave Days *");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 95);
    \u0275\u0275elementStart(4, "div", 38);
    \u0275\u0275text(5, " Must be \u2264 50% of entitlement days ");
    \u0275\u0275elementEnd()();
  }
}
var LeaveTypes = class _LeaveTypes {
  carryForwardAllowed = false;
  encashmentAllowed = false;
  advanceNotice = 3;
  onToggleCarryForward() {
    this.carryForwardAllowed = !this.carryForwardAllowed;
    console.log("Carry Forward toggled:", this.carryForwardAllowed);
  }
  onToggleEncashment() {
    this.encashmentAllowed = !this.encashmentAllowed;
    console.log("Encashment toggled:", this.encashmentAllowed);
  }
  accrualDays = 0;
  accrualPeriod = "";
  panelOpenState = signal(false);
  paidUnpaidControl = new FormControl("");
  static \u0275fac = function LeaveTypes_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LeaveTypes)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeaveTypes, selectors: [["app-leave-types"]], decls: 240, vars: 13, consts: [["menu", "matMenu"], [1, "leave-management-container", "px-3", "px-md-10", "py-2", "scrollable-content"], [1, "d-flex", "flex-column", "flex-md-row", "align-items-start", "align-items-md-center", "justify-content-between", "pb-2", "gap-3"], [1, "text-xlfont-bold", "mb-0"], [1, "text-[#6b7280]", "mb-0"], ["type", "button", "data-bs-toggle", "modal", "data-bs-target", "#AddNewLeaveModal", 1, "btn", "px-4", "py-2", "text-white", "rounded", "d-flex", "align-items-center", "gap-2", "font-semibold", 2, "background-color", "#f05656"], [1, "fas", "fa-plus-circle", "p-1"], [1, "table-responsive", 2, "max-height", "60vh", "overflow-y", "auto"], [1, "table", "rounded"], [1, "align-middle"], [1, "text-secondary", "small", "text-start"], [1, "d-flex", "align-items-center", "gap-2"], [2, "font-size", "smaller", "color", "gray"], [1, "badge", "rounded-pill", "border", "border-danger", "text-light", "px-3", "py-1", "me-2", 2, "background-color", "#f16868"], [1, "badge", "rounded-pill", "border", "text-dark", "px-3", "py-1", "me-2"], [1, "dropdown-container"], ["mat-button", "", 1, "trigger-btn", 3, "matMenuTriggerFor"], [1, "menu-icon"], ["xPosition", "before", 1, "custom-menu"], ["mat-menu-item", ""], [1, "mr-2"], ["mat-menu-item", "", 1, "delete-option"], ["color", "warn", 1, "mr-2"], ["id", "AddNewLeaveModal", "tabindex", "-1", "aria-labelledby", "AddNewLeaveModal", "aria-hidden", "true", 1, "modal", "fade"], [1, "modal-dialog", "modal-lg", "modal-dialog-centered", "modal-dialog-scrollable"], [1, "modal-content"], [1, "modal-header"], ["id", "AddNewLeaveModal", 1, "modal-title", "fs-5"], [1, "text-[#6b7280]", "mb-0", 2, "font-size", "small"], ["type", "button", "data-bs-dismiss", "modal", "aria-label", "Close", 1, "btn-close"], [1, "modal-body", "scrollable-content", "p-3", "p-md-4"], [1, "my-panel"], [1, "container-fluid", "px-0"], [1, "row", "g-3"], [1, "col-12", "col-md"], [1, "mb-3"], ["for", "leaveTypeName", 1, "form-label", "small", "mb-0"], ["type", "text", "id", "leaveTypeName", "placeholder", "Enter leave type name", "required", "", 1, "form-control", "mb-0"], [2, "font-size", "x-small", "color", "gray"], ["for", "leaveType", 1, "form-label", "small", "mb-0"], ["id", "leaveType", "required", "", 1, "form-select"], ["value", "paid", "selected", ""], ["value", "unpaid"], ["for", "description", 1, "form-label", "small", "mb-0"], ["id", "description", "placeholder", "Planned leave for full-time employees as per statutory norms", "maxlength", "250", "rows", "2", 1, "form-control", "mb-0"], [1, "col-12", "col-md", "mb-3"], ["for", "entitlementDays", 1, "form-label", "small", "mb-0"], ["type", "number", "id", "entitlementDays", "placeholder", "Enter entitlement days", "min", "0", "max", "365", "step", "1", "value", "1", "required", "", 1, "form-control", "mb-0"], [2, "font-size", "x-small", "color", "gray", "margin-top", "2px"], [1, "col-6", "col-md", "mb-3"], ["for", "leaveTypeUnit", 1, "form-label", "small", "mb-0"], ["id", "leaveTypeUnit", "required", "", 1, "form-select"], ["value", "days", "selected", ""], ["value", "weeks"], ["for", "entitlementPeriod", 1, "form-label", "x-small", "mb-0"], ["id", "entitlementPeriod", "required", "", 1, "form-select"], ["value", "annual", "selected", ""], ["value", "bi-annual"], ["value", "monthly"], ["value", "one-time"], [1, "my-panel", 3, "opened", "closed"], [1, "row", "gx-3"], ["for", "accrualDays", 1, "form-label", "small", "mb-0"], ["type", "number", "id", "accrualDays", "name", "accrualDays", "min", "0", "max", "365", "step", "0.1", "required", "", 1, "form-control", "mb-0", 3, "ngModelChange", "ngModel"], ["for", "accrualPeriod", 1, "form-label", "small", "mb-0"], ["type", "text", "id", "accrualPeriod", "placeholder", "Enter leave type name", "name", "accrualPeriod", 1, "form-control", "mb-0", 3, "ngModelChange", "disabled", "ngModel"], ["for", "min-service", 1, "form-label", "small", "mb-0"], ["type", "number", "id", "min-service", "name", "min-service", "min", "0", "max", "12", "value", "3", "step", "1", 1, "form-control", "mb-0"], ["for", "genderEligibility", 1, "form-label", "x-small", "mb-0"], ["id", "genderEligibility", "required", "", 1, "form-select"], ["value", "all", "selected", ""], ["value", "male"], ["value", "female"], [1, "row"], [1, "mb-3", "border", "rounded", "p-3", "bg-white"], [1, "col-9", "mb-0"], [1, "mb-1"], [1, "col-3", "d-flex", "align-items-center", "justify-content-end"], [1, "toggle-switch", "d-inline-block", "position-relative"], ["type", "checkbox", 1, "d-none", 3, "ngModelChange", "click", "ngModel", "ngModelOptions"], [1, "toggle-switch-background", "position-absolute", "top-0", "start-0", "w-100", "h-100", "rounded-pill", "shadow-sm"], [1, "toggle-switch-handle", "position-absolute", "bg-white", "rounded-circle", "shadow"], [1, "border", "rounded", "p-3", "bg-white", "mb-3"], [1, "col-12", "col-md-6"], ["class", "mb-3", 4, "ngIf"], [1, "mb-3", "w-md-40", 2, "width", "40%"], ["for", "advanceNotice", 1, "form-label", "small", "mb-0"], ["type", "number", "id", "advanceNotice", "value", "3", "name", "advanceNotice", "min", "0", "step", "1", "required", "", 1, "form-control", "mb-0", 3, "ngModelChange", "ngModel"], [1, "modal-footer", "w-100", "border-0", "bg-white", "p-3", "p-md-4"], [1, "d-flex", "flex-column", "flex-sm-row", "w-100", "gap-2"], ["type", "button", "data-bs-dismiss", "modal", 1, "btn", "btn-light", "flex-fill"], ["type", "button", 1, "btn", "btn-danger", "flex-fill"], ["for", "carryForwardLimit", 1, "form-label", "small", "mb-0"], ["type", "number", "id", "carryForwardLimit", "name", "carryForwardLimit", "min", "0", "value", "5", "step", "1", 1, "form-control", "mb-0"], ["for", "encashmentLeaveDays", 1, "form-label", "small", "mb-0"], ["type", "number", "id", "encashmentLeaveDays", "name", "encashmentLeaveDays", "min", "0", "value", "5", "step", "1", 1, "form-control", "mb-0"]], template: function LeaveTypes_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div")(3, "h3", 3);
      \u0275\u0275text(4, " Leave Types ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 4);
      \u0275\u0275text(6, " Define and manage different types of leave available to employees. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "button", 5);
      \u0275\u0275element(8, "i", 6);
      \u0275\u0275text(9, "Add New Leave Type ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 7)(11, "table", 8)(12, "thead")(13, "tr", 9)(14, "th", 10);
      \u0275\u0275text(15, " Type Name ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "th", 10);
      \u0275\u0275text(17, " Type ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th", 10);
      \u0275\u0275text(19, " Max Days/Year ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th", 10);
      \u0275\u0275text(21, " Carry Forward ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th", 10);
      \u0275\u0275text(23, " Encashable ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th", 10);
      \u0275\u0275text(25, " Notice Period ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "th", 10);
      \u0275\u0275text(27, " Gender ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "th", 10);
      \u0275\u0275text(29, " Status ");
      \u0275\u0275elementEnd();
      \u0275\u0275element(30, "th");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "tbody")(32, "tr", 9)(33, "td", 11)(34, "div");
      \u0275\u0275text(35, " Casual Leave ");
      \u0275\u0275elementStart(36, "div", 12);
      \u0275\u0275text(37, " Short-term leave for personal matters ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(38, "td")(39, "span", 13);
      \u0275\u0275text(40, "Paid");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "td")(42, "div");
      \u0275\u0275text(43, " 12 Days ");
      \u0275\u0275elementStart(44, "div", 12);
      \u0275\u0275text(45, "Annual");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(46, "td")(47, "div");
      \u0275\u0275text(48, " Yes ");
      \u0275\u0275elementStart(49, "div", 12);
      \u0275\u0275text(50, "Max: 5 days");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(51, "td");
      \u0275\u0275text(52, "No");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "td");
      \u0275\u0275text(54, "3 days");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "td")(56, "span", 14);
      \u0275\u0275text(57, "All");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(58, "td")(59, "span", 13);
      \u0275\u0275text(60, "Active");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(61, "td")(62, "div", 15)(63, "button", 16)(64, "span", 17);
      \u0275\u0275text(65, "\u22EE");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(66, "mat-menu", 18, 0)(68, "button", 19)(69, "mat-icon", 20);
      \u0275\u0275text(70, "edit");
      \u0275\u0275elementEnd();
      \u0275\u0275text(71, " Edit ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "button", 19)(73, "mat-icon", 20);
      \u0275\u0275text(74, "power_settings_new");
      \u0275\u0275elementEnd();
      \u0275\u0275text(75, " Deactivate ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "button", 21)(77, "mat-icon", 22);
      \u0275\u0275text(78, "delete");
      \u0275\u0275elementEnd();
      \u0275\u0275text(79, " Delete ");
      \u0275\u0275elementEnd()()()()()()()()();
      \u0275\u0275elementStart(80, "div", 23)(81, "div", 24)(82, "div", 25)(83, "div", 26)(84, "div", 27);
      \u0275\u0275text(85, " Add New Leave Type ");
      \u0275\u0275elementStart(86, "p", 28);
      \u0275\u0275text(87, " Define a new leave type with specific rules and policies. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(88, "button", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(89, "div", 30)(90, "mat-accordion")(91, "mat-expansion-panel", 31)(92, "mat-expansion-panel-header")(93, "mat-panel-title");
      \u0275\u0275text(94, " 1. Basic Information * ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(95, "form")(96, "div", 32)(97, "div", 33)(98, "div", 34)(99, "div", 35)(100, "label", 36);
      \u0275\u0275text(101, "Leave Type Name *");
      \u0275\u0275elementEnd();
      \u0275\u0275element(102, "input", 37);
      \u0275\u0275elementStart(103, "div", 38);
      \u0275\u0275text(104, " Maximum 50 characters ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(105, "div", 34)(106, "div", 35)(107, "label", 39);
      \u0275\u0275text(108, "Paid / Unpaid *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "select", 40)(110, "option", 41);
      \u0275\u0275text(111, "Paid");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "option", 42);
      \u0275\u0275text(113, "Unpaid");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(114, "div", 35)(115, "label", 43);
      \u0275\u0275text(116, "Description");
      \u0275\u0275elementEnd();
      \u0275\u0275element(117, "textarea", 44);
      \u0275\u0275elementStart(118, "div", 38);
      \u0275\u0275text(119, " Optional, maximum 250 characters ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(120, "div", 33)(121, "div", 45)(122, "div")(123, "label", 46);
      \u0275\u0275text(124, "Entitlement (Days) *");
      \u0275\u0275elementEnd();
      \u0275\u0275element(125, "input", 47);
      \u0275\u0275elementStart(126, "div", 48);
      \u0275\u0275text(127, " 1-365 days ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(128, "div", 49)(129, "label", 50);
      \u0275\u0275text(130, "Entitlement Unit *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(131, "select", 51)(132, "option", 52);
      \u0275\u0275text(133, "Days");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(134, "option", 53);
      \u0275\u0275text(135, "Weeks");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(136, "div", 49)(137, "label", 54);
      \u0275\u0275text(138, "Entitlement Period *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(139, "select", 55)(140, "option", 56);
      \u0275\u0275text(141, "Annual");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(142, "option", 57);
      \u0275\u0275text(143, "Bi-Annual");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(144, "option", 58);
      \u0275\u0275text(145, "Monthly");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(146, "option", 59);
      \u0275\u0275text(147, "One-Time");
      \u0275\u0275elementEnd()()()()()()();
      \u0275\u0275elementStart(148, "mat-expansion-panel", 60);
      \u0275\u0275listener("opened", function LeaveTypes_Template_mat_expansion_panel_opened_148_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.panelOpenState.set(true));
      })("closed", function LeaveTypes_Template_mat_expansion_panel_closed_148_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.panelOpenState.set(false));
      });
      \u0275\u0275elementStart(149, "mat-expansion-panel-header")(150, "mat-panel-title");
      \u0275\u0275text(151, " 2. Accral & Eligibility Rules ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(152, "div", 61)(153, "div", 34)(154, "div", 35)(155, "label", 62);
      \u0275\u0275text(156, "Accrual (leave per period)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "input", 63);
      \u0275\u0275twoWayListener("ngModelChange", function LeaveTypes_Template_input_ngModelChange_157_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.accrualDays, $event) || (ctx.accrualDays = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(158, "div", 38);
      \u0275\u0275text(159, " Decimal values accepted, positive only ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(160, "div", 34)(161, "div", 35)(162, "label", 64);
      \u0275\u0275text(163, "Accrual Period");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(164, "input", 65);
      \u0275\u0275twoWayListener("ngModelChange", function LeaveTypes_Template_input_ngModelChange_164_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.accrualPeriod, $event) || (ctx.accrualPeriod = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(165, "div", 38);
      \u0275\u0275text(166, " Required if accrual > 0 ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(167, "div", 61)(168, "div", 34)(169, "div", 35)(170, "label", 66);
      \u0275\u0275text(171, "Minimum Service (Months)");
      \u0275\u0275elementEnd();
      \u0275\u0275element(172, "input", 67);
      \u0275\u0275elementStart(173, "div", 38);
      \u0275\u0275text(174, " Positive integer only ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(175, "div", 34)(176, "div", 35)(177, "label", 68);
      \u0275\u0275text(178, "Gender Eligibility");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(179, "select", 69)(180, "option", 70);
      \u0275\u0275text(181, "All");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(182, "option", 71);
      \u0275\u0275text(183, "Male");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(184, "option", 72);
      \u0275\u0275text(185, "Female");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(186, "div", 38);
      \u0275\u0275text(187, " Defaults to All ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(188, "mat-expansion-panel", 60);
      \u0275\u0275listener("opened", function LeaveTypes_Template_mat_expansion_panel_opened_188_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.panelOpenState.set(true));
      })("closed", function LeaveTypes_Template_mat_expansion_panel_closed_188_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.panelOpenState.set(false));
      });
      \u0275\u0275elementStart(189, "mat-expansion-panel-header")(190, "mat-panel-title");
      \u0275\u0275text(191, " 3. Carry Forward & Encashment ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(192, "div", 73)(193, "div", 45)(194, "div", 74)(195, "div", 73)(196, "div", 75)(197, "p", 76);
      \u0275\u0275text(198, "Carry Forward Allowed");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(199, "div", 38);
      \u0275\u0275text(200, " Allow unused leave to be carried forward ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(201, "div", 77)(202, "label", 78)(203, "input", 79);
      \u0275\u0275twoWayListener("ngModelChange", function LeaveTypes_Template_input_ngModelChange_203_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.carryForwardAllowed, $event) || (ctx.carryForwardAllowed = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("click", function LeaveTypes_Template_input_click_203_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onToggleCarryForward());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(204, "div", 80)(205, "div", 81);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(206, "div", 45)(207, "div", 82)(208, "div", 73)(209, "div", 75)(210, "p", 76);
      \u0275\u0275text(211, "Encashment Allowed");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(212, "div", 38);
      \u0275\u0275text(213, " Allow employees to encash unused leave ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(214, "div", 77)(215, "label", 78)(216, "input", 79);
      \u0275\u0275twoWayListener("ngModelChange", function LeaveTypes_Template_input_ngModelChange_216_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.encashmentAllowed, $event) || (ctx.encashmentAllowed = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("click", function LeaveTypes_Template_input_click_216_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onToggleEncashment());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(217, "div", 80)(218, "div", 81);
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(219, "div", 73)(220, "div", 83);
      \u0275\u0275template(221, LeaveTypes_div_221_Template, 6, 0, "div", 84);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(222, "div", 83);
      \u0275\u0275template(223, LeaveTypes_div_223_Template, 6, 0, "div", 84);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(224, "mat-expansion-panel", 60);
      \u0275\u0275listener("opened", function LeaveTypes_Template_mat_expansion_panel_opened_224_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.panelOpenState.set(true));
      })("closed", function LeaveTypes_Template_mat_expansion_panel_closed_224_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.panelOpenState.set(false));
      });
      \u0275\u0275elementStart(225, "mat-expansion-panel-header")(226, "mat-panel-title");
      \u0275\u0275text(227, " 4. Application Rules");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(228, "div", 85)(229, "label", 86);
      \u0275\u0275text(230, "Advance Notice (Days)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(231, "input", 87);
      \u0275\u0275twoWayListener("ngModelChange", function LeaveTypes_Template_input_ngModelChange_231_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.advanceNotice, $event) || (ctx.advanceNotice = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(232, "div", 38);
      \u0275\u0275text(233, " Positive integer only ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(234, "div", 88)(235, "div", 89)(236, "button", 90);
      \u0275\u0275text(237, " Cancel ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(238, "button", 91);
      \u0275\u0275text(239, " Save Leave Type ");
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      const menu_r2 = \u0275\u0275reference(67);
      \u0275\u0275advance(63);
      \u0275\u0275property("matMenuTriggerFor", menu_r2);
      \u0275\u0275advance(94);
      \u0275\u0275twoWayProperty("ngModel", ctx.accrualDays);
      \u0275\u0275advance(7);
      \u0275\u0275property("disabled", ctx.accrualDays <= 0);
      \u0275\u0275twoWayProperty("ngModel", ctx.accrualPeriod);
      \u0275\u0275advance(39);
      \u0275\u0275twoWayProperty("ngModel", ctx.carryForwardAllowed);
      \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(11, _c02));
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.encashmentAllowed);
      \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(12, _c02));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.carryForwardAllowed);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.encashmentAllowed);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.advanceNotice);
    }
  }, dependencies: [FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinValidator, MaxValidator, NgModel, NgForm, ReactiveFormsModule, CommonModule, NgIf, MatMenuModule, MatMenu, MatMenuItem, MatMenuTrigger, MatButtonModule, MatButton, MatIconModule, MatIcon, MatExpansionModule, MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatInputModule, MatSelectModule, MatFormFieldModule], styles: ["\n\n.dropdown-container[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n}\n.trigger-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  background: none;\n  border: none;\n  outline: none;\n  cursor: pointer;\n}\n.status-badge[_ngcontent-%COMP%] {\n  background: #ef4444;\n  color: white;\n  font-size: 0.75rem;\n  padding: 0.25rem 1rem;\n  border-radius: 9999px;\n  font-weight: 600;\n}\n.menu-icon[_ngcontent-%COMP%] {\n  margin-left: 0.5rem;\n  font-size: 1.5rem;\n}\n.custom-menu[_ngcontent-%COMP%]   .mat-menu-content[_ngcontent-%COMP%] {\n  padding: 0.5rem 0;\n}\n.mr-2[_ngcontent-%COMP%] {\n  margin-right: 0.5rem;\n}\n.delete-option[_ngcontent-%COMP%] {\n  color: #dc2626 !important;\n}\nmat-accordion[_ngcontent-%COMP%]    > mat-expansion-panel[_ngcontent-%COMP%]:not(:last-child) {\n  margin-bottom: 2%;\n}\n  mat-expansion-panel.mat-expansion-panel {\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1) !important;\n  border-radius: 3px !important;\n}\n.scrollable-content[_ngcontent-%COMP%] {\n  max-height: 50vh;\n  overflow-y: auto;\n}\n.form-control[_ngcontent-%COMP%]::placeholder {\n  font-size: 0.8rem;\n  color: #999;\n}\n.form-control[_ngcontent-%COMP%]::-moz-placeholder {\n  font-size: 0.8rem;\n  color: #999;\n}\n.form-control[_ngcontent-%COMP%]:-ms-input-placeholder {\n  font-size: 0.8rem;\n  color: #999;\n}\n.form-control[_ngcontent-%COMP%]::-ms-input-placeholder {\n  font-size: 0.8rem;\n  color: #999;\n}\n.toggle-switch[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: relative;\n  width: 3rem;\n  height: 1.3rem;\n  cursor: pointer;\n}\n.toggle-switch-handle[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1.1rem;\n  height: 1.1rem;\n  top: 0.1rem;\n  left: 0.1rem;\n  background-color: white;\n  border-radius: 50%;\n  transition: transform 0.3s ease-in-out;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.toggle-switch-background[_ngcontent-%COMP%] {\n  background-color: #ddd;\n  box-shadow: inset 0 0 0 0.125rem #ccc;\n  transition: background-color 0.3s ease-in-out;\n}\n.toggle-switch[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked    + .toggle-switch-background[_ngcontent-%COMP%] {\n  background-color: #ef4444;\n  box-shadow: inset 0 0 0 0.125rem #ef4444;\n}\n.toggle-switch[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:checked    + .toggle-switch-background[_ngcontent-%COMP%]    + .toggle-switch-handle[_ngcontent-%COMP%] {\n  transform: translateX(1.75rem);\n  box-shadow: 0 0.125rem 0.3125rem rgba(0, 0, 0, 0.2), 0 0 0 0.1875rem #ef4444;\n}\ninput[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=leave-types.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeaveTypes, [{
    type: Component,
    args: [{ selector: "app-leave-types", imports: [
      FormsModule,
      ReactiveFormsModule,
      CommonModule,
      MatMenuModule,
      MatButtonModule,
      MatIconModule,
      MatExpansionModule,
      MatInputModule,
      MatSelectModule,
      MatFormFieldModule
    ], template: '<!--  main container for Leave types -->\r\n<div class="leave-management-container px-3 px-md-10 py-2 scrollable-content">\r\n  <!-- header Section -->\r\n  <div\r\n    class="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between pb-2 gap-3">\r\n    <div>\r\n      <h3 class="text-xlfont-bold mb-0">\r\n        Leave Types\r\n      </h3>\r\n      <p class="text-[#6b7280] mb-0">\r\n        Define and manage different types of leave available to employees.\r\n      </p>\r\n    </div>\r\n    <button type="button" style="background-color: #f05656"\r\n      class="btn px-4 py-2 text-white rounded d-flex align-items-center gap-2 font-semibold" data-bs-toggle="modal"\r\n      data-bs-target="#AddNewLeaveModal">\r\n      <i class="fas fa-plus-circle p-1"></i>Add New Leave Type\r\n    </button>\r\n  </div>\r\n\r\n  <!-- Admin Table -->\r\n  <div class="table-responsive" style="max-height: 60vh; overflow-y: auto;">\r\n    <table class="table rounded">\r\n      <thead>\r\n        <tr class="align-middle">\r\n          <th class="text-secondary small text-start">\r\n            Type Name\r\n          </th>\r\n          <th class="text-secondary small text-start">\r\n            Type\r\n          </th>\r\n          <th class="text-secondary small text-start">\r\n            Max Days/Year\r\n          </th>\r\n          <th class="text-secondary small text-start">\r\n            Carry Forward\r\n          </th>\r\n          <th class="text-secondary small text-start">\r\n            Encashable\r\n          </th>\r\n          <th class="text-secondary small text-start ">\r\n            Notice Period\r\n          </th>\r\n          <th class="text-secondary small text-start">\r\n            Gender\r\n          </th>\r\n          <th class="text-secondary small text-start">\r\n            Status\r\n          </th>\r\n          <th></th>\r\n        </tr>\r\n      </thead>\r\n      <tbody>\r\n        <!-- Sample Data Row -->\r\n        <tr class="align-middle">\r\n          <td class="d-flex align-items-center gap-2">\r\n            <div>\r\n              Casual Leave\r\n              <div style="font-size: smaller; color: gray">\r\n                Short-term leave for personal matters\r\n              </div>\r\n            </div>\r\n          </td>\r\n          <td>\r\n            <span class="badge rounded-pill border border-danger text-light px-3 py-1 me-2"\r\n              style="background-color: #f16868">Paid</span>\r\n          </td>\r\n\r\n          <td>\r\n            <div>\r\n              12 Days\r\n              <div style="font-size: smaller; color: gray">Annual</div>\r\n            </div>\r\n          </td>\r\n\r\n          <td>\r\n            <div>\r\n              Yes\r\n              <div style="font-size: smaller; color: gray">Max: 5 days</div>\r\n            </div>\r\n          </td>\r\n          <td>No</td>\r\n          <td>3 days</td>\r\n          <td>\r\n            <span class="badge rounded-pill border text-dark px-3 py-1 me-2">All</span>\r\n          </td>\r\n          <td>\r\n            <span style="background-color: #f16868"\r\n              class="badge rounded-pill border border-danger text-light px-3 py-1 me-2">Active</span>\r\n          </td>\r\n          <td>\r\n            <div class="dropdown-container">\r\n              <!-- Trigger Button -->\r\n              <button mat-button [matMenuTriggerFor]="menu" class="trigger-btn">\r\n                <span class="menu-icon">\u22EE</span>\r\n              </button>\r\n\r\n              <!-- Dropdown Menu -->\r\n              <mat-menu #menu="matMenu" class="custom-menu" xPosition="before">\r\n                <button mat-menu-item>\r\n                  <mat-icon class="mr-2">edit</mat-icon> Edit\r\n                </button>\r\n                <button mat-menu-item>\r\n                  <mat-icon class="mr-2">power_settings_new</mat-icon>\r\n                  Deactivate\r\n                </button>\r\n                <button mat-menu-item class="delete-option">\r\n                  <mat-icon class="mr-2" color="warn">delete</mat-icon> Delete\r\n                </button>\r\n              </mat-menu>\r\n            </div>\r\n          </td>\r\n        </tr>\r\n      </tbody>\r\n    </table>\r\n  </div>\r\n</div>\r\n\r\n<div class="modal fade" id="AddNewLeaveModal" tabindex="-1" aria-labelledby="AddNewLeaveModal" aria-hidden="true">\r\n  <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">\r\n    <div class="modal-content">\r\n      <div class="modal-header">\r\n        <div class="modal-title fs-5" id="AddNewLeaveModal">\r\n          Add New Leave Type\r\n          <p class="text-[#6b7280] mb-0" style="font-size: small;">\r\n            Define a new leave type with specific rules and policies.\r\n          </p>\r\n        </div>\r\n        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>\r\n      </div>\r\n      <div class="modal-body scrollable-content p-3 p-md-4">\r\n        <mat-accordion>\r\n          <mat-expansion-panel class="my-panel">\r\n            <mat-expansion-panel-header>\r\n              <mat-panel-title> 1. Basic Information * </mat-panel-title>\r\n            </mat-expansion-panel-header>\r\n\r\n            <form>\r\n              <div class="container-fluid px-0">\r\n                <div class="row g-3">\r\n                  <div class="col-12 col-md">\r\n                    <div class="mb-3">\r\n                      <label for="leaveTypeName" class="form-label small mb-0">Leave Type Name *</label>\r\n                      <input type="text" class="form-control mb-0" id="leaveTypeName"\r\n                        placeholder="Enter leave type name" required />\r\n                      <div style="font-size: x-small; color: gray">\r\n                        Maximum 50 characters\r\n                      </div>\r\n                    </div>\r\n                  </div>\r\n                  <div class="col-12 col-md">\r\n                    <div class="mb-3">\r\n                      <label for="leaveType" class="form-label small mb-0">Paid / Unpaid *</label>\r\n                      <select class="form-select" id="leaveType" required>\r\n                        <option value="paid" selected>Paid</option>\r\n                        <option value="unpaid">Unpaid</option>\r\n                      </select>\r\n                    </div>\r\n                  </div>\r\n                </div>\r\n                <div class="mb-3">\r\n                  <label for="description" class="form-label small mb-0">Description</label>\r\n                  <textarea class="form-control mb-0" id="description"\r\n                    placeholder="Planned leave for full-time employees as per statutory norms" maxlength="250"\r\n                    rows="2"></textarea>\r\n\r\n                  <div style="font-size: x-small; color: gray">\r\n                    Optional, maximum 250 characters\r\n                  </div>\r\n                </div>\r\n                <div class="row g-3">\r\n                  <div class="col-12 col-md mb-3">\r\n                    <div>\r\n                      <label for="entitlementDays" class="form-label small mb-0">Entitlement (Days) *</label>\r\n                      <input type="number" class="form-control mb-0" id="entitlementDays"\r\n                        placeholder="Enter entitlement days" min="0" max="365" step="1" value="1" required />\r\n                      <div style="font-size: x-small; color: gray; margin-top: 2px;">\r\n                        1&#45;365 days\r\n                      </div>\r\n                    </div>\r\n                  </div>\r\n                  <div class="col-6 col-md mb-3">\r\n                    <label for="leaveTypeUnit" class="form-label small mb-0">Entitlement Unit *</label>\r\n                    <select class="form-select" id="leaveTypeUnit" required>\r\n                      <option value="days" selected>Days</option>\r\n                      <option value="weeks">Weeks</option>\r\n                    </select>\r\n                  </div>\r\n                  <div class="col-6 col-md mb-3">\r\n                    <label for="entitlementPeriod" class="form-label x-small mb-0">Entitlement Period *</label>\r\n                    <select class="form-select" id="entitlementPeriod" required>\r\n                      <option value="annual" selected>Annual</option>\r\n                      <option value="bi-annual">Bi-Annual</option>\r\n                      <option value="monthly">Monthly</option>\r\n                      <option value="one-time">One-Time</option>\r\n                    </select>\r\n                  </div>\r\n                </div>\r\n              </div>\r\n            </form>\r\n          </mat-expansion-panel>\r\n          <mat-expansion-panel class="my-panel" (opened)="panelOpenState.set(true)"\r\n            (closed)="panelOpenState.set(false)">\r\n            <mat-expansion-panel-header>\r\n              <mat-panel-title> 2. Accral & Eligibility Rules </mat-panel-title>\r\n            </mat-expansion-panel-header>\r\n            <div class="row gx-3">\r\n              <div class="col-12 col-md">\r\n                <div class="mb-3">\r\n                  <label for="accrualDays" class="form-label small mb-0">Accrual (leave per period)</label>\r\n                  <input type="number" class="form-control mb-0" id="accrualDays" [(ngModel)]="accrualDays"\r\n                    name="accrualDays" min="0" max="365" step="0.1" required />\r\n                  <div style="font-size: x-small; color: gray">\r\n                    Decimal values accepted, positive only\r\n                  </div>\r\n                </div>\r\n              </div>\r\n              <div class="col-12 col-md">\r\n                <div class="mb-3">\r\n                  <label for="accrualPeriod" class="form-label small mb-0">Accrual Period</label>\r\n                  <input type="text" class="form-control mb-0" id="accrualPeriod" placeholder="Enter leave type name"\r\n                    [disabled]="accrualDays <= 0" name="accrualPeriod" [(ngModel)]="accrualPeriod" />\r\n                  <div style="font-size: x-small; color: gray">\r\n                    Required if accrual > 0\r\n                  </div>\r\n                </div>\r\n              </div>\r\n            </div>\r\n            <div class="row gx-3">\r\n              <div class="col-12 col-md">\r\n                <div class="mb-3">\r\n                  <label for="min-service" class="form-label small mb-0">Minimum Service (Months)</label>\r\n                  <input type="number" class="form-control mb-0" id="min-service" name="min-service" min="0" max="12"\r\n                    value="3" step="1" />\r\n                  <div style="font-size: x-small; color: gray">\r\n                    Positive integer only\r\n                  </div>\r\n                </div>\r\n              </div>\r\n              <div class="col-12 col-md">\r\n                <div class="mb-3">\r\n                  <label for="genderEligibility" class="form-label x-small mb-0">Gender Eligibility</label>\r\n                  <select class="form-select" id="genderEligibility" required>\r\n                    <option value="all" selected>All</option>\r\n                    <option value="male">Male</option>\r\n                    <option value="female">Female</option>\r\n                  </select>\r\n                  <div style="font-size: x-small; color: gray">\r\n                    Defaults to All\r\n                  </div>\r\n                </div>\r\n              </div>\r\n            </div>\r\n          </mat-expansion-panel>\r\n          <mat-expansion-panel class="my-panel" (opened)="panelOpenState.set(true)"\r\n            (closed)="panelOpenState.set(false)">\r\n            <mat-expansion-panel-header>\r\n              <mat-panel-title> 3. Carry Forward & Encashment </mat-panel-title>\r\n            </mat-expansion-panel-header>\r\n            <div class="row">\r\n              <div class="col-12 col-md mb-3">\r\n                <div class="mb-3 border rounded p-3 bg-white">\r\n                  <div class="row">\r\n                    <div class="col-9 mb-0">\r\n                      <p class="mb-1">Carry Forward Allowed</p>\r\n                      <div style="font-size: x-small; color: gray">\r\n                        Allow unused leave to be carried forward\r\n                      </div>\r\n                    </div>\r\n                    <div class="col-3 d-flex align-items-center justify-content-end">\r\n                      <label class="toggle-switch d-inline-block position-relative">\r\n                        <input type="checkbox" class="d-none" [(ngModel)]="carryForwardAllowed"\r\n                          (click)="onToggleCarryForward()" [ngModelOptions]="{standalone: true}" />\r\n                        <div\r\n                          class="toggle-switch-background position-absolute top-0 start-0 w-100 h-100 rounded-pill shadow-sm">\r\n                        </div>\r\n                        <div class="toggle-switch-handle position-absolute bg-white rounded-circle shadow"></div>\r\n                      </label>\r\n                    </div>\r\n                  </div>\r\n                </div>\r\n              </div>\r\n              <div class="col-12 col-md mb-3">\r\n                <div class="border rounded p-3 bg-white mb-3">\r\n                  <div class="row">\r\n                    <div class="col-9 mb-0">\r\n                      <p class="mb-1">Encashment Allowed</p>\r\n                      <div style="font-size: x-small; color: gray">\r\n                        Allow employees to encash unused leave\r\n                      </div>\r\n                    </div>\r\n                    <div class="col-3 d-flex align-items-center justify-content-end">\r\n                      <label class="toggle-switch d-inline-block position-relative">\r\n                        <input type="checkbox" class="d-none" [(ngModel)]="encashmentAllowed"\r\n                          (click)="onToggleEncashment()" [ngModelOptions]="{standalone: true}" />\r\n                        <div\r\n                          class="toggle-switch-background position-absolute top-0 start-0 w-100 h-100 rounded-pill shadow-sm">\r\n                        </div>\r\n                        <div class="toggle-switch-handle position-absolute bg-white rounded-circle shadow"></div>\r\n                      </label>\r\n                    </div>\r\n                  </div>\r\n                </div>\r\n              </div>\r\n            </div>\r\n            <div class="row">\r\n              <!-- Left column: Carry Forward -->\r\n              <div class="col-12 col-md-6">\r\n                <div *ngIf="carryForwardAllowed" class="mb-3">\r\n                  <label for="carryForwardLimit" class="form-label small mb-0">Carry Forward Limit *</label>\r\n                  <input type="number" class="form-control mb-0" id="carryForwardLimit" name="carryForwardLimit" min="0"\r\n                    value="5" step="1" />\r\n                  <div style="font-size: x-small; color: gray">\r\n                    Required when carry forward is enabled\r\n                  </div>\r\n                </div>\r\n              </div>\r\n              <!-- Right column: Encashment -->\r\n              <div class="col-12 col-md-6">\r\n                <div *ngIf="encashmentAllowed" class="mb-3">\r\n                  <label for="encashmentLeaveDays" class="form-label small mb-0">Max Encashment Leave Days *</label>\r\n                  <input type="number" class="form-control mb-0" id="encashmentLeaveDays" name="encashmentLeaveDays"\r\n                    min="0" value="5" step="1" />\r\n                  <div style="font-size: x-small; color: gray">\r\n                    Must be \u2264 50% of entitlement days\r\n                  </div>\r\n                </div>\r\n              </div>\r\n            </div>\r\n          </mat-expansion-panel>\r\n          <mat-expansion-panel class="my-panel" (opened)="panelOpenState.set(true)"\r\n            (closed)="panelOpenState.set(false)">\r\n            <mat-expansion-panel-header>\r\n              <mat-panel-title> 4. Application Rules</mat-panel-title>\r\n            </mat-expansion-panel-header>\r\n\r\n            <div class="mb-3 w-md-40" style="width: 40%;">\r\n              <label for="advanceNotice" class="form-label small mb-0">Advance Notice (Days)</label>\r\n              <input type="number" class="form-control mb-0" id="advanceNotice" value="3" [(ngModel)]="advanceNotice"\r\n                name="advanceNotice" min="0" step="1" required />\r\n              <div style="font-size: x-small; color: gray">\r\n                Positive integer only\r\n              </div>\r\n            </div>\r\n          </mat-expansion-panel>\r\n        </mat-accordion>\r\n      </div>\r\n      <div class="modal-footer w-100 border-0 bg-white p-3 p-md-4">\r\n        <div class="d-flex flex-column flex-sm-row w-100 gap-2">\r\n          <button type="button" class="btn btn-light flex-fill" data-bs-dismiss="modal">\r\n            Cancel\r\n          </button>\r\n          <button type="button" class="btn btn-danger flex-fill">\r\n            Save Leave Type\r\n          </button>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>', styles: ["/* src/components/leave-management/leave-types/leave-types.css */\n.dropdown-container {\n  position: relative;\n  display: inline-block;\n}\n.trigger-btn {\n  display: flex;\n  align-items: center;\n  background: none;\n  border: none;\n  outline: none;\n  cursor: pointer;\n}\n.status-badge {\n  background: #ef4444;\n  color: white;\n  font-size: 0.75rem;\n  padding: 0.25rem 1rem;\n  border-radius: 9999px;\n  font-weight: 600;\n}\n.menu-icon {\n  margin-left: 0.5rem;\n  font-size: 1.5rem;\n}\n.custom-menu .mat-menu-content {\n  padding: 0.5rem 0;\n}\n.mr-2 {\n  margin-right: 0.5rem;\n}\n.delete-option {\n  color: #dc2626 !important;\n}\nmat-accordion > mat-expansion-panel:not(:last-child) {\n  margin-bottom: 2%;\n}\n::ng-deep mat-expansion-panel.mat-expansion-panel {\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1) !important;\n  border-radius: 3px !important;\n}\n.scrollable-content {\n  max-height: 50vh;\n  overflow-y: auto;\n}\n.form-control::placeholder {\n  font-size: 0.8rem;\n  color: #999;\n}\n.form-control::-moz-placeholder {\n  font-size: 0.8rem;\n  color: #999;\n}\n.form-control:-ms-input-placeholder {\n  font-size: 0.8rem;\n  color: #999;\n}\n.form-control::-ms-input-placeholder {\n  font-size: 0.8rem;\n  color: #999;\n}\n.toggle-switch {\n  display: inline-block;\n  position: relative;\n  width: 3rem;\n  height: 1.3rem;\n  cursor: pointer;\n}\n.toggle-switch-handle {\n  position: absolute;\n  width: 1.1rem;\n  height: 1.1rem;\n  top: 0.1rem;\n  left: 0.1rem;\n  background-color: white;\n  border-radius: 50%;\n  transition: transform 0.3s ease-in-out;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\n}\n.toggle-switch-background {\n  background-color: #ddd;\n  box-shadow: inset 0 0 0 0.125rem #ccc;\n  transition: background-color 0.3s ease-in-out;\n}\n.toggle-switch input[type=checkbox]:checked + .toggle-switch-background {\n  background-color: #ef4444;\n  box-shadow: inset 0 0 0 0.125rem #ef4444;\n}\n.toggle-switch input[type=checkbox]:checked + .toggle-switch-background + .toggle-switch-handle {\n  transform: translateX(1.75rem);\n  box-shadow: 0 0.125rem 0.3125rem rgba(0, 0, 0, 0.2), 0 0 0 0.1875rem #ef4444;\n}\ninput:disabled {\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=leave-types.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeaveTypes, { className: "LeaveTypes", filePath: "src/components/leave-management/leave-types/leave-types.ts", lineNumber: 20 });
})();

// src/components/leave-management/leave-policy-config/leave-policy-config.ts
var LeavePolicyConfig = class _LeavePolicyConfig {
  static \u0275fac = function LeavePolicyConfig_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LeavePolicyConfig)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LeavePolicyConfig, selectors: [["app-leave-policy-config"]], decls: 50, vars: 0, consts: [[1, "flex", "flex-col", "lg:flex-row", "gap-4", "scrollable-content"], [1, "flex-1", "max-h-[60vh]", "overflow-y-auto", "rounded-lg"], [1, "flex", "items-center", "gap-4", "bg-white", "rounded-t-lg", "p-4"], ["src", "assets/images/calendar_today.svg", "alt", "Calendar Icon", 1, "w-8", "h-8"], [1, "text-xl", "font-bold"], [1, "text-gray-500", "text-base"], [1, "bg-white", "flex", "items-center", "justify-between", "gap-4", "p-4"], [1, "font-semibold", "text-base"], [1, "text-gray-500", "text-sm"], [1, "border", "rounded", "px-4", "py-2", "font-medium", "hover:bg-blue-50"], [1, "bg-white", "flex", "items-center", "justify-between", "gap-4", "p-4", "rounded-b-lg"], [1, "flex-1"]], template: function LeavePolicyConfig_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementStart(4, "div")(5, "div", 4);
      \u0275\u0275text(6, "Leave Application Policies");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 5);
      \u0275\u0275text(8, "Set rules for leave application timing and approval workflows.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "div", 6)(10, "div")(11, "div", 7);
      \u0275\u0275text(12, "Leave Approval Workflow");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 8);
      \u0275\u0275text(14, "Configure single-level or multi-level approval workflows.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "button", 9);
      \u0275\u0275text(16, "Manage");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 6)(18, "div")(19, "div", 7);
      \u0275\u0275text(20, "Sandwich Leave Policy");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 8);
      \u0275\u0275text(22, "Set rules for leave near weekends/holidays.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "button", 9);
      \u0275\u0275text(24, "Manage");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 6)(26, "div")(27, "div", 7);
      \u0275\u0275text(28, "Compensatory Off (Comp-Off)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "div", 8);
      \u0275\u0275text(30, "Set rules for comp-off generation and utilization periods.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "button", 9);
      \u0275\u0275text(32, "Manage");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(33, "div", 6)(34, "div")(35, "div", 7);
      \u0275\u0275text(36, "Half-Day Leave Policy");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "div", 8);
      \u0275\u0275text(38, "Configure half-day leave options for CL/SL types.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "button", 9);
      \u0275\u0275text(40, "Manage");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "div", 10)(42, "div")(43, "div", 7);
      \u0275\u0275text(44, "Advance Notice Requirements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "div", 8);
      \u0275\u0275text(46, "Set minimum notice periods by leave type.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(47, "button", 9);
      \u0275\u0275text(48, "Manage");
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(49, "div", 11);
      \u0275\u0275elementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LeavePolicyConfig, [{
    type: Component,
    args: [{ selector: "app-leave-policy-config", imports: [], template: '<div class="flex flex-col lg:flex-row gap-4 scrollable-content ">\r\n    <!-- First column -->\r\n   <div class="flex-1 max-h-[60vh] overflow-y-auto rounded-lg">\r\n\r\n  <!-- Sticky Header -->\r\n  <div class="flex items-center gap-4  bg-white rounded-t-lg p-4 ">\r\n    <img src="assets/images/calendar_today.svg" alt="Calendar Icon" class="w-8 h-8" />\r\n    <div>\r\n      <div class="text-xl font-bold">Leave Application Policies</div>\r\n      <div class="text-gray-500 text-base">Set rules for leave application timing and approval workflows.</div>\r\n    </div>\r\n  </div>\r\n\r\n  <!-- Leave Policy Items -->\r\n  <div class="bg-white flex items-center justify-between gap-4 p-4">\r\n    <div>\r\n      <div class="font-semibold text-base">Leave Approval Workflow</div>\r\n      <div class="text-gray-500 text-sm">Configure single-level or multi-level approval workflows.</div>\r\n    </div>\r\n    <button class="border rounded px-4 py-2 font-medium  hover:bg-blue-50">Manage</button>\r\n  </div>\r\n  <div class="bg-white flex items-center justify-between gap-4 p-4">\r\n    <div>\r\n      <div class="font-semibold text-base">Sandwich Leave Policy</div>\r\n      <div class="text-gray-500 text-sm">Set rules for leave near weekends/holidays.</div>\r\n    </div>\r\n    <button class="border rounded px-4 py-2 font-medium  hover:bg-blue-50">Manage</button>\r\n  </div>\r\n  <div class="bg-white flex items-center justify-between gap-4 p-4">\r\n    <div>\r\n      <div class="font-semibold text-base">Compensatory Off (Comp-Off)</div>\r\n      <div class="text-gray-500 text-sm">Set rules for comp-off generation and utilization periods.</div>\r\n    </div>\r\n    <button class="border rounded px-4 py-2 font-medium  hover:bg-blue-50">Manage</button>\r\n  </div>\r\n  <div class="bg-white flex items-center justify-between gap-4 p-4">\r\n    <div>\r\n      <div class="font-semibold text-base">Half-Day Leave Policy</div>\r\n      <div class="text-gray-500 text-sm">Configure half-day leave options for CL/SL types.</div>\r\n    </div>\r\n    <button class="border rounded px-4 py-2 font-medium  hover:bg-blue-50">Manage</button>\r\n  </div>\r\n  <div class="bg-white flex items-center justify-between gap-4 p-4 rounded-b-lg">\r\n    <div>\r\n      <div class="font-semibold text-base">Advance Notice Requirements</div>\r\n      <div class="text-gray-500 text-sm">Set minimum notice periods by leave type.</div>\r\n    </div>\r\n    <button class="border rounded px-4 py-2 font-medium  hover:bg-blue-50">Manage</button>\r\n  </div>\r\n</div>\r\n\r\n    <!-- Second column -->\r\n    <div class="flex-1">\r\n        <!-- Add your content for the second column here -->\r\n\r\n    </div>\r\n</div>' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LeavePolicyConfig, { className: "LeavePolicyConfig", filePath: "src/components/leave-management/leave-policy-config/leave-policy-config.ts", lineNumber: 9 });
})();

export {
  LeaveTypes,
  LeavePolicyConfig
};
//# sourceMappingURL=chunk-XNXA3EID.js.map
