import {
  ActivatedRoute,
  COMPANY_BANNER,
  CookieService,
  DomRendererFactory2,
  HttpClient,
  LOGIN_BANNER,
  Router,
  RouterOutlet,
  ToastrService,
  bootstrapApplication,
  provideHttpClient,
  provideRouter,
  provideToastr,
  withInterceptors
} from "./chunk-57NY4D3I.js";
import "./chunk-NIQOFRBQ.js";
import {
  DefaultValueAccessor,
  FormControl,
  FormControlDirective,
  FormGroup,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-L3ZNPKIF.js";
import {
  CommonModule,
  Location,
  NgStyle
} from "./chunk-I3424TXH.js";
import {
  ANIMATION_MODULE_TYPE,
  ChangeDetectionScheduler,
  Component,
  DOCUMENT,
  Injectable,
  InjectionToken,
  Injector,
  NgZone,
  RendererFactory2,
  RuntimeError,
  catchError,
  computed,
  firstValueFrom,
  inject,
  makeEnvironmentProviders,
  map,
  performanceMarkFeature,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
  setClassMetadata,
  signal,
  throwError,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵinvalidFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-IMQZYDDY.js";

// node_modules/@angular/platform-browser/fesm2022/animations/async.mjs
var ANIMATION_PREFIX = "@";
var AsyncAnimationRendererFactory = class _AsyncAnimationRendererFactory {
  doc;
  delegate;
  zone;
  animationType;
  moduleImpl;
  _rendererFactoryPromise = null;
  scheduler = null;
  injector = inject(Injector);
  loadingSchedulerFn = inject(\u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN, {
    optional: true
  });
  _engine;
  /**
   *
   * @param moduleImpl allows to provide a mock implmentation (or will load the animation module)
   */
  constructor(doc, delegate, zone, animationType, moduleImpl) {
    this.doc = doc;
    this.delegate = delegate;
    this.zone = zone;
    this.animationType = animationType;
    this.moduleImpl = moduleImpl;
  }
  /** @docs-private */
  ngOnDestroy() {
    this._engine?.flush();
  }
  /**
   * @internal
   */
  loadImpl() {
    const loadFn = () => this.moduleImpl ?? import("./chunk-HUE4JRBR.js").then((m) => m);
    let moduleImplPromise;
    if (this.loadingSchedulerFn) {
      moduleImplPromise = this.loadingSchedulerFn(loadFn);
    } else {
      moduleImplPromise = loadFn();
    }
    return moduleImplPromise.catch((e) => {
      throw new RuntimeError(5300, (typeof ngDevMode === "undefined" || ngDevMode) && "Async loading for animations package was enabled, but loading failed. Angular falls back to using regular rendering. No animations will be displayed and their styles won't be applied.");
    }).then(({
      \u0275createEngine,
      \u0275AnimationRendererFactory
    }) => {
      this._engine = \u0275createEngine(this.animationType, this.doc);
      const rendererFactory = new \u0275AnimationRendererFactory(this.delegate, this._engine, this.zone);
      this.delegate = rendererFactory;
      return rendererFactory;
    });
  }
  /**
   * This method is delegating the renderer creation to the factories.
   * It uses default factory while the animation factory isn't loaded
   * and will rely on the animation factory once it is loaded.
   *
   * Calling this method will trigger as side effect the loading of the animation module
   * if the renderered component uses animations.
   */
  createRenderer(hostElement, rendererType) {
    const renderer = this.delegate.createRenderer(hostElement, rendererType);
    if (renderer.\u0275type === 0) {
      return renderer;
    }
    if (typeof renderer.throwOnSyntheticProps === "boolean") {
      renderer.throwOnSyntheticProps = false;
    }
    const dynamicRenderer = new DynamicDelegationRenderer(renderer);
    if (rendererType?.data?.["animation"] && !this._rendererFactoryPromise) {
      this._rendererFactoryPromise = this.loadImpl();
    }
    this._rendererFactoryPromise?.then((animationRendererFactory) => {
      const animationRenderer = animationRendererFactory.createRenderer(hostElement, rendererType);
      dynamicRenderer.use(animationRenderer);
      this.scheduler ??= this.injector.get(ChangeDetectionScheduler, null, {
        optional: true
      });
      this.scheduler?.notify(
        10
        /* NotificationSource.AsyncAnimationsLoaded */
      );
    }).catch((e) => {
      dynamicRenderer.use(renderer);
    });
    return dynamicRenderer;
  }
  begin() {
    this.delegate.begin?.();
  }
  end() {
    this.delegate.end?.();
  }
  whenRenderingDone() {
    return this.delegate.whenRenderingDone?.() ?? Promise.resolve();
  }
  /**
   * Used during HMR to clear any cached data about a component.
   * @param componentId ID of the component that is being replaced.
   */
  componentReplaced(componentId) {
    this._engine?.flush();
    this.delegate.componentReplaced?.(componentId);
  }
  static \u0275fac = function AsyncAnimationRendererFactory_Factory(__ngFactoryType__) {
    \u0275\u0275invalidFactory();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _AsyncAnimationRendererFactory,
    factory: _AsyncAnimationRendererFactory.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AsyncAnimationRendererFactory, [{
    type: Injectable
  }], () => [{
    type: Document
  }, {
    type: RendererFactory2
  }, {
    type: NgZone
  }, {
    type: void 0
  }, {
    type: Promise
  }], null);
})();
var DynamicDelegationRenderer = class {
  delegate;
  // List of callbacks that need to be replayed on the animation renderer once its loaded
  replay = [];
  \u0275type = 1;
  constructor(delegate) {
    this.delegate = delegate;
  }
  use(impl) {
    this.delegate = impl;
    if (this.replay !== null) {
      for (const fn of this.replay) {
        fn(impl);
      }
      this.replay = null;
    }
  }
  get data() {
    return this.delegate.data;
  }
  destroy() {
    this.replay = null;
    this.delegate.destroy();
  }
  createElement(name, namespace) {
    return this.delegate.createElement(name, namespace);
  }
  createComment(value) {
    return this.delegate.createComment(value);
  }
  createText(value) {
    return this.delegate.createText(value);
  }
  get destroyNode() {
    return this.delegate.destroyNode;
  }
  appendChild(parent, newChild) {
    this.delegate.appendChild(parent, newChild);
  }
  insertBefore(parent, newChild, refChild, isMove) {
    this.delegate.insertBefore(parent, newChild, refChild, isMove);
  }
  removeChild(parent, oldChild, isHostElement) {
    this.delegate.removeChild(parent, oldChild, isHostElement);
  }
  selectRootElement(selectorOrNode, preserveContent) {
    return this.delegate.selectRootElement(selectorOrNode, preserveContent);
  }
  parentNode(node) {
    return this.delegate.parentNode(node);
  }
  nextSibling(node) {
    return this.delegate.nextSibling(node);
  }
  setAttribute(el, name, value, namespace) {
    this.delegate.setAttribute(el, name, value, namespace);
  }
  removeAttribute(el, name, namespace) {
    this.delegate.removeAttribute(el, name, namespace);
  }
  addClass(el, name) {
    this.delegate.addClass(el, name);
  }
  removeClass(el, name) {
    this.delegate.removeClass(el, name);
  }
  setStyle(el, style, value, flags) {
    this.delegate.setStyle(el, style, value, flags);
  }
  removeStyle(el, style, flags) {
    this.delegate.removeStyle(el, style, flags);
  }
  setProperty(el, name, value) {
    if (this.shouldReplay(name)) {
      this.replay.push((renderer) => renderer.setProperty(el, name, value));
    }
    this.delegate.setProperty(el, name, value);
  }
  setValue(node, value) {
    this.delegate.setValue(node, value);
  }
  listen(target, eventName, callback, options) {
    if (this.shouldReplay(eventName)) {
      this.replay.push((renderer) => renderer.listen(target, eventName, callback, options));
    }
    return this.delegate.listen(target, eventName, callback, options);
  }
  shouldReplay(propOrEventName) {
    return this.replay !== null && propOrEventName.startsWith(ANIMATION_PREFIX);
  }
};
var \u0275ASYNC_ANIMATION_LOADING_SCHEDULER_FN = new InjectionToken(ngDevMode ? "async_animation_loading_scheduler_fn" : "");
function provideAnimationsAsync(type = "animations") {
  performanceMarkFeature("NgAsyncAnimations");
  if (false) {
    type = "noop";
  }
  return makeEnvironmentProviders([{
    provide: RendererFactory2,
    useFactory: (doc, renderer, zone) => {
      return new AsyncAnimationRendererFactory(doc, renderer, zone, type);
    },
    deps: [DOCUMENT, DomRendererFactory2, NgZone]
  }, {
    provide: ANIMATION_MODULE_TYPE,
    useValue: type === "noop" ? "NoopAnimations" : "BrowserAnimations"
  }]);
}

// src/components/error/error.ts
var Error2 = class _Error {
  static \u0275fac = function Error_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Error)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Error, selectors: [["app-error"]], decls: 2, vars: 0, template: function Error_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p");
      \u0275\u0275text(1, "error works!");
      \u0275\u0275elementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Error2, [{
    type: Component,
    args: [{ selector: "app-error", imports: [], template: "<p>error works!</p>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Error2, { className: "Error", filePath: "src/components/error/error.ts", lineNumber: 9 });
})();

// src/shared/constants/urls.ts
var API_BASE_URL = "https://lms.acelucid.com/api";
var LOGIN_URL = API_BASE_URL + "/auth/redirect/google";
var SUPPORT_URL = API_BASE_URL + "/user-reports";
var ROLE_SELECTION = API_BASE_URL + "/auth/select-role";

// src/shared/pipes/operators/api-response.operator.ts
function apiResponseHandler() {
  return (source$) => source$.pipe(map((res) => {
    if (res && typeof res === "object") {
      if (res.success === true) {
        return res.response;
      }
      if (res.success === true && res.data) {
        return res.data;
      }
      if (res.success === void 0) {
        return res;
      }
      if (res.status === "success" && res.data) {
        return res.data;
      }
      if (res.success === false) {
        throw new Error(res.message || res.error || "API call failed");
      }
    }
    return res;
  }), catchError((error) => {
    return throwError(() => error.error?.message || error.message || "An error occurred");
  }));
}

// src/shared/services/generic/fetch-resource.ts
var FetchResource = class _FetchResource {
  _data = signal(null);
  _error = signal(null);
  _loading = signal(false);
  data = computed(() => this._data());
  error = computed(() => this._error());
  loading = computed(() => this._loading());
  async fetch(observable$) {
    this._loading.set(true);
    this._error.set(null);
    try {
      const result = await firstValueFrom(observable$.pipe(apiResponseHandler()));
      console.log("Fetch result:", result);
      this._data.set(result);
      return result;
    } catch (err) {
      const status = err?.status ?? null;
      const message = typeof err === "string" ? err : err?.message || err?.error?.errorMessage || "Unknown error";
      this._error.set({ message, status });
      this._data.set(null);
      return null;
    } finally {
      this._loading.set(false);
    }
  }
  reset() {
    this._data.set(null);
    this._error.set(null);
    this._loading.set(false);
  }
  static \u0275fac = function FetchResource_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FetchResource)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FetchResource, factory: _FetchResource.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FetchResource, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/components/authentication/login/login.ts
var _c0 = (a0) => ({ "background-image": a0 });
function Login_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275element(0, "div", 8);
    \u0275\u0275elementStart(1, "div", 9);
    \u0275\u0275text(2, "Welcome to Leave Manager");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 10);
    \u0275\u0275text(4, "Apply for and approve leaves securely with Acelucid\u2019s official HR portal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 11);
    \u0275\u0275element(6, "img", 12);
    \u0275\u0275elementStart(7, "button", 13);
    \u0275\u0275listener("click", function Login_Conditional_2_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.login());
    });
    \u0275\u0275text(8, "Log in with Google");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 14)(10, "div", 15);
    \u0275\u0275text(11, "Having trouble signing in? ");
    \u0275\u0275elementStart(12, "span", 16);
    \u0275\u0275listener("click", function Login_Conditional_2_Template_span_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.redirectToSupport());
    });
    \u0275\u0275text(13, "Contact your admin");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 17)(15, "p");
    \u0275\u0275text(16, "For Acelucid Technologies employees and admin only");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(1, _c0, "url(" + ctx_r1.companyBanner + ")"));
  }
}
function Login_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "i", 18);
    \u0275\u0275elementStart(2, "h2", 19);
    \u0275\u0275text(3, "Access Denied");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 20);
    \u0275\u0275text(5, " You are not currently registered in the Leave Management System. Please contact your administrator to request access. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 21)(7, "button", 13);
    \u0275\u0275listener("click", function Login_Conditional_3_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.backToLogin());
    });
    \u0275\u0275text(8, "Back to Login");
    \u0275\u0275elementEnd()()();
  }
}
var Login = class _Login {
  fetchResource;
  router;
  loginBanner = "";
  companyBanner = "";
  isRegistered = signal(true);
  constructor(fetchResource, router) {
    this.fetchResource = fetchResource;
    this.router = router;
  }
  ngOnInit() {
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;
  }
  login() {
    window.location.href = LOGIN_URL;
  }
  redirectToSupport() {
    this.router.navigate(["/support"]);
  }
  backToLogin() {
    this.isRegistered.set(true);
  }
  static \u0275fac = function Login_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Login)(\u0275\u0275directiveInject(FetchResource), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Login, selectors: [["app-login"]], decls: 11, vars: 4, consts: [["id", "LoginDiv"], ["id", "LoginContainer"], ["id", "AccessDeniedBlock"], ["id", "LoginPosterContainer", 3, "ngStyle"], [1, "fade-out"], [1, "quote"], [1, "quote-text"], [1, "quote-author"], ["id", "logo", 3, "ngStyle"], [1, "welcome"], [1, "description"], [1, "login-button"], ["src", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg", "alt", "Google", 1, "google-icon"], [3, "click"], ["id", "helpContainer"], [1, "help-text"], [1, "contact-admin", "cursor-pointer", 3, "click"], [1, "note"], [1, "fa-solid", "fa-circle-exclamation", "fa-3x", 2, "color", "var(--THEME_COLOR_RED)", "position", "relative"], [1, "text-xl", "font-bold", "text-[var(--TEXT_COLOR_BLACK)]", "mb-2"], [1, "text-[var(--TEXT_COLOR_GRAY)]", "text-sm", "w-4/5", 2, "text-align", "center"], [1, "login-button", "bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)]", "text-[var(--ACTION_BUTTON_TEXT_COLOR)]"]], template: function Login_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275conditionalCreate(2, Login_Conditional_2_Template, 17, 3)(3, Login_Conditional_3_Template, 9, 0, "div", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 3);
      \u0275\u0275element(5, "div", 4);
      \u0275\u0275elementStart(6, "div", 5)(7, "div", 6);
      \u0275\u0275text(8, "\u201CDon\u2019t aim for success if you want it; just do what you love and believe in, and it will come naturally.\u201D");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 7);
      \u0275\u0275text(10, "\u2014 David Frost");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.isRegistered() ? 2 : 3);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(2, _c0, "url(" + ctx.loginBanner + ")"));
    }
  }, dependencies: [CommonModule, NgStyle], styles: ['\n\n#logo[_ngcontent-%COMP%] {\n  width: 25%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n.welcome[_ngcontent-%COMP%] {\n  font-size: xx-large;\n  font-weight: 600;\n  margin-bottom: 10px;\n}\n.description[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--PARA_TEXT_COLOR);\n  margin-bottom: 30px;\n}\n.google-icon[_ngcontent-%COMP%] {\n  height: 20px;\n}\n.help-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.contact-admin[_ngcontent-%COMP%] {\n  color: var(--THEME_COLOR_RED);\n  text-decoration: none;\n}\n.note[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--FOOTER_PARA_TEXT_COLOR);\n  margin-top: 30px;\n  border-top: 1px solid var(--BORDER_TOP_COLOR);\n  padding-top: 20px;\n  width: 100%;\n  text-align: center;\n}\n.login-button[_ngcontent-%COMP%] {\n  border: solid 1px var(--BORDER-COLOR);\n  width: 50%;\n  display: flex;\n  gap: 2%;\n  justify-content: center;\n  align-items: center;\n  border-radius: 10px;\n  padding: 2%;\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n  cursor: pointer;\n}\n#helpContainer[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  width: 50%;\n  height: 20vh;\n}\n#AccessDeniedBlock[_ngcontent-%COMP%] {\n  margin: 0px 20%;\n  height: 45vh;\n  border-radius: 10px;\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 5%;\n  padding: 0px 1%;\n}\n.custom-error-popup[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 20px;\n  left: 50%;\n  transform: translateX(-50%);\n  background-color: #ffe5b4;\n  color: #d32f2f;\n  border: 1px solid #d32f2f;\n  padding: 16px 24px;\n  border-radius: 8px;\n  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);\n  z-index: 9999;\n  max-width: 90%;\n  text-align: center;\n  font-family: "Segoe UI", sans-serif;\n}\n.custom-error-popup[_ngcontent-%COMP%]   .error-content[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  margin-bottom: 6px;\n  display: block;\n}\n.custom-error-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #d32f2f;\n  font-size: 20px;\n  cursor: pointer;\n  position: absolute;\n  top: 8px;\n  right: 16px;\n}\n.custom-error-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  color: #b71c1c;\n}\n/*# sourceMappingURL=login.css.map */', "\n\n#LoginDiv[_ngcontent-%COMP%] {\n  height: 100vh;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text[_ngcontent-%COMP%] {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #090350;\n}\n/*# sourceMappingURL=auth-pages.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Login, [{
    type: Component,
    args: [{ selector: "app-login", imports: [CommonModule], standalone: true, template: `<div id="LoginDiv">\r
    <div id="LoginContainer">\r
        @if (isRegistered()) {\r
            <div id="logo" [ngStyle]="{ 'background-image': 'url(' + companyBanner + ')' }">\r
            </div>\r
            <div class="welcome">Welcome to Leave Manager</div>\r
            <div class="description">Apply for and approve leaves securely with Acelucid\u2019s official HR portal</div>\r
            <div class="login-button">\r
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google" class="google-icon" />\r
                <button (click)="login()">Log in with Google</button>\r
            </div>\r
            <div id="helpContainer">\r
                <div class="help-text">Having trouble signing in? <span class="contact-admin cursor-pointer" (click)="redirectToSupport()">Contact your admin</span></div>\r
                <div class="note"><p>For Acelucid Technologies employees and admin only</p></div>\r
            </div>\r
        }\r
        @else{\r
            <div id="AccessDeniedBlock">\r
                <i class="fa-solid fa-circle-exclamation fa-3x" style="color: var(--THEME_COLOR_RED);position: relative;"></i>\r
                <h2 class="text-xl font-bold text-[var(--TEXT_COLOR_BLACK)] mb-2">Access Denied</h2>\r
                <p class="text-[var(--TEXT_COLOR_GRAY)] text-sm w-4/5" style="text-align: center;">\r
                    You are not currently registered in the Leave Management System. Please contact your administrator to request access.\r
                </p>\r
                <div class="login-button bg-[var(--ACTION_BUTTON_BACKGROUND_COLOR)] text-[var(--ACTION_BUTTON_TEXT_COLOR)]">\r
                    <button (click)="backToLogin()">Back to Login</button>\r
                </div>\r
            </div>\r
        }\r
    </div>\r
    <div id="LoginPosterContainer" [ngStyle]="{ 'background-image': 'url(' + loginBanner + ')' }">\r
        <div class="fade-out"></div>\r
        <div class="quote">\r
      <div class="quote-text">\u201CDon\u2019t aim for success if you want it; just do what you love and believe in, and it will come naturally.\u201D</div>\r
      <div class="quote-author">\u2014 David Frost</div>\r
    </div>\r
\r
    </div>\r
</div>`, styles: ['/* src/components/authentication/login/login.css */\n#logo {\n  width: 25%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n.welcome {\n  font-size: xx-large;\n  font-weight: 600;\n  margin-bottom: 10px;\n}\n.description {\n  font-size: 14px;\n  color: var(--PARA_TEXT_COLOR);\n  margin-bottom: 30px;\n}\n.google-icon {\n  height: 20px;\n}\n.help-text {\n  font-size: 14px;\n}\n.contact-admin {\n  color: var(--THEME_COLOR_RED);\n  text-decoration: none;\n}\n.note {\n  font-size: 12px;\n  color: var(--FOOTER_PARA_TEXT_COLOR);\n  margin-top: 30px;\n  border-top: 1px solid var(--BORDER_TOP_COLOR);\n  padding-top: 20px;\n  width: 100%;\n  text-align: center;\n}\n.login-button {\n  border: solid 1px var(--BORDER-COLOR);\n  width: 50%;\n  display: flex;\n  gap: 2%;\n  justify-content: center;\n  align-items: center;\n  border-radius: 10px;\n  padding: 2%;\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n  cursor: pointer;\n}\n#helpContainer {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  width: 50%;\n  height: 20vh;\n}\n#AccessDeniedBlock {\n  margin: 0px 20%;\n  height: 45vh;\n  border-radius: 10px;\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 5%;\n  padding: 0px 1%;\n}\n.custom-error-popup {\n  position: fixed;\n  top: 20px;\n  left: 50%;\n  transform: translateX(-50%);\n  background-color: #ffe5b4;\n  color: #d32f2f;\n  border: 1px solid #d32f2f;\n  padding: 16px 24px;\n  border-radius: 8px;\n  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);\n  z-index: 9999;\n  max-width: 90%;\n  text-align: center;\n  font-family: "Segoe UI", sans-serif;\n}\n.custom-error-popup .error-content strong {\n  font-size: 1.1rem;\n  margin-bottom: 6px;\n  display: block;\n}\n.custom-error-popup .close-btn {\n  background: none;\n  border: none;\n  color: #d32f2f;\n  font-size: 20px;\n  cursor: pointer;\n  position: absolute;\n  top: 8px;\n  right: 16px;\n}\n.custom-error-popup .close-btn:hover {\n  color: #b71c1c;\n}\n/*# sourceMappingURL=login.css.map */\n', "/* src/assets/css/auth-pages.css */\n#LoginDiv {\n  height: 100vh;\n}\n#LoginContainer {\n  display: flex;\n  position: relative;\n  align-items: center;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author {\n  font-weight: 600;\n  color: #090350;\n}\n/*# sourceMappingURL=auth-pages.css.map */\n"] }]
  }], () => [{ type: FetchResource }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Login, { className: "Login", filePath: "src/components/authentication/login/login.ts", lineNumber: 16 });
})();

// src/shared/constants/role.ts
var Role;
(function(Role2) {
  Role2["Admin"] = "admin";
  Role2["Employee"] = "employee";
})(Role || (Role = {}));

// src/shared/services/authentication/authentication.ts
var Authentication = class _Authentication {
  http;
  cookieService;
  router;
  constructor(http, cookieService, router) {
    this.http = http;
    this.cookieService = cookieService;
    this.router = router;
  }
  setLoggedInUser(loggedInUser) {
    try {
      this.cookieService.set("loggedInUser", JSON.stringify(loggedInUser));
      return true;
    } catch (error) {
      console.error("Failed to set logged in user detail:", error);
      return false;
    }
  }
  isUserLoggedIn() {
    try {
      const user = this.cookieService.get("loggedInUser");
      if (!user)
        return false;
      const LoggedInUser = JSON.parse(user);
      return LoggedInUser.isLoggedIn;
    } catch (error) {
      console.error("Error while checking login status:", error);
      return false;
    }
  }
  getLoggedInUserEmail() {
    try {
      const user = this.cookieService.get("loggedInUser");
      if (!user)
        return "";
      const LoggedInUser = JSON.parse(user);
      return LoggedInUser.emailId;
    } catch (error) {
      console.error("Error while getting email:", error);
      return "";
    }
  }
  getLoggedInUserRole() {
    try {
      const user = this.cookieService.get("loggedInUser");
      if (!user)
        return "";
      const LoggedInUser = JSON.parse(user);
      return LoggedInUser.role;
    } catch (error) {
      console.error("Error while getting email:", error);
      return "";
    }
  }
  getLoggedInUserToken() {
    try {
      const user = this.cookieService.get("loggedInUser");
      if (!user)
        return "";
      const LoggedInUser = JSON.parse(user);
      return LoggedInUser.token;
    } catch (error) {
      console.error("Error while getting token:", error);
      return "";
    }
  }
  getLoggedInUserName() {
    try {
      const user = this.cookieService.get("loggedInUser");
      if (!user)
        return "";
      const LoggedInUser = JSON.parse(user);
      return LoggedInUser.name || "";
    } catch (error) {
      console.error("Error while getting name:", error);
      return "";
    }
  }
  removeToken() {
    this.cookieService.delete("loggedInUser");
  }
  logout() {
    this.removeToken();
    this.router.navigateByUrl("/");
  }
  navigateToErrorPage() {
    this.router.navigateByUrl("/Error");
  }
  static \u0275fac = function Authentication_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Authentication)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(CookieService), \u0275\u0275inject(Router));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _Authentication, factory: _Authentication.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Authentication, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }, { type: CookieService }, { type: Router }], null);
})();

// src/shared/services/core-services/role.ts
var RoleService = class _RoleService {
  http;
  constructor(http) {
    this.http = http;
  }
  selectRole(request) {
    const url = ROLE_SELECTION;
    return this.http.post(url, request).pipe(apiResponseHandler());
  }
  static \u0275fac = function RoleService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _RoleService, factory: _RoleService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RoleService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/components/role-landing/role-landing.ts
var _c02 = (a0) => ({ "background-image": a0 });
var RoleLanding = class _RoleLanding {
  location;
  route;
  authentication;
  roleService;
  fetchResource;
  toastr;
  router;
  cookieService;
  loginBanner = "";
  companyBanner = "";
  Role = Role;
  constructor(location, route, authentication, roleService, fetchResource, toastr, router, cookieService) {
    this.location = location;
    this.route = route;
    this.authentication = authentication;
    this.roleService = roleService;
    this.fetchResource = fetchResource;
    this.toastr = toastr;
    this.router = router;
    this.cookieService = cookieService;
  }
  async ngOnInit() {
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;
    const token = this.route.snapshot.queryParamMap.get("session_token");
    if (!token) {
      this.toastr.error("Session token not found");
      return Promise.reject("Session token not found");
    }
    this.cookieService.set("session_token", token, { expires: 1 });
    this.location.replaceState(this.router.url.split("?")[0]);
    this.toastr.success("Select role to continue", "Success");
    return Promise.resolve();
  }
  async selectRole(role) {
    const session_token = this.cookieService.get("session_token");
    const request = {
      session_token,
      role
    };
    try {
      const result = await this.fetchResource.fetch(this.roleService.selectRole(request));
      if (result !== null && result !== void 0) {
        const loggedInUser = {
          userId: result.user.employee_id,
          name: result.user.name,
          emailId: result.user.email,
          token: result.token,
          isLoggedIn: true,
          role: result.user.roles[0].name
        };
        this.cookieService.set("loggedInUser", JSON.stringify(loggedInUser));
        this.toastr.success("Welcome " + loggedInUser.name, "Success");
        this.router.navigate(["/dashboard"]);
      } else {
        const error = this.fetchResource.error();
        if (error && typeof error === "object" && error.message) {
          this.toastr.error(error.message, "Error");
        } else {
          this.toastr.error("Role selection failed", "Error");
        }
      }
    } catch (error) {
      this.toastr.error("Role selection failed", "Error");
    }
  }
  static \u0275fac = function RoleLanding_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleLanding)(\u0275\u0275directiveInject(Location), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Authentication), \u0275\u0275directiveInject(RoleService), \u0275\u0275directiveInject(FetchResource), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(CookieService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RoleLanding, selectors: [["app-role-landing"]], decls: 35, vars: 6, consts: [["id", "LoginDiv"], ["id", "LoginContainer"], ["id", "logo", 3, "ngStyle"], [1, "text-2xl", "font-semibold", "text-gray-900"], [1, "text-gray-500"], [3, "click"], [1, "group", "bg-[var(--NEUTRAL_BUTTON_BACKGROUND_COLOR)]", "text-[var(--NEUTRAL_BUTTON_TEXT_COLOR)]", "border", "rounded-xl", "p-4", "flex", "items-center", "gap-2", "shadow", "cursor-pointer", "hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)]", "transition"], [1, "bg-[var(--USER_ICON_BACKGROUND_COLOR)]", "bg-opacity-20", "rounded-xl", "p-2", "w-[25%]", "group-hover:bg-[var(--ADMIN_ICON_BACKGROUND_COLOR)]"], [1, "fa-solid", "fa-shield", "fa-3x", "text-[var(--USER_ICON_COLOR)]", "group-hover:text-[var(--THEME_COLOR_RED)]"], [1, "text-left"], [1, "font-bold", "text-lg"], [1, "text-sm"], [1, "group", "border", "rounded-xl", "p-4", "flex", "items-center", "gap-2", "text-left", "cursor-pointer", "hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)]", "transition"], [1, "fa-solid", "fa-user", "fa-3x", "text-[var(--USER_ICON_COLOR)]", "group-hover:text-[var(--THEME_COLOR_RED)]", 2, "padding-left", "13%"], [1, "font-bold", "text-lg", "text-[var(--NEUTRAL_BUTTON_TEXT_COLOR)]"], [1, "w-full", "text-xs", "text-[var(--FOOTER_PARA_TEXT_COLOR)]", "pt-4", "text-center"], ["id", "LoginPosterContainer", 3, "ngStyle"], [1, "fade-out"], [1, "quote"], [1, "quote-text"], [1, "quote-author"]], template: function RoleLanding_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "div", 2);
      \u0275\u0275elementStart(3, "div")(4, "h1", 3);
      \u0275\u0275text(5, "Welcome, User!");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 4);
      \u0275\u0275text(7, "Please choose your role to continue:");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 5);
      \u0275\u0275listener("click", function RoleLanding_Template_button_click_8_listener() {
        return ctx.selectRole(ctx.Role.Admin);
      });
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7);
      \u0275\u0275element(11, "i", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 9)(13, "h2", 10);
      \u0275\u0275text(14, "Admin");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "p", 11);
      \u0275\u0275text(16, "Set leave policies, manage employees, and handle all leave approvals across the organization.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(17, "button", 5);
      \u0275\u0275listener("click", function RoleLanding_Template_button_click_17_listener() {
        return ctx.selectRole(ctx.Role.Employee);
      });
      \u0275\u0275elementStart(18, "div", 12)(19, "div", 7);
      \u0275\u0275element(20, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div")(22, "h2", 14);
      \u0275\u0275text(23, "Employee");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "p", 11);
      \u0275\u0275text(25, "Submit leave requests, check approval status, and view your leave balance and history.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(26, "p", 15);
      \u0275\u0275text(27, "For Acelucid Technologies employees and admin only");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div", 16);
      \u0275\u0275element(29, "div", 17);
      \u0275\u0275elementStart(30, "div", 18)(31, "div", 19);
      \u0275\u0275text(32, "\u201CDon\u2019t aim for success if you want it; just do what you love and believe in, and it will come naturally.\u201D");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "div", 20);
      \u0275\u0275text(34, "\u2014 David Frost");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(2, _c02, "url(" + ctx.companyBanner + ")"));
      \u0275\u0275advance(26);
      \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(4, _c02, "url(" + ctx.loginBanner + ")"));
    }
  }, dependencies: [CommonModule, NgStyle], styles: ["\n\n#logo[_ngcontent-%COMP%] {\n  width: 45%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  padding: 0px 10%;\n  align-items: self-start !important;\n  gap: 3%;\n}\n/*# sourceMappingURL=role-landing.css.map */", "\n\n#LoginDiv[_ngcontent-%COMP%] {\n  height: 100vh;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text[_ngcontent-%COMP%] {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #090350;\n}\n/*# sourceMappingURL=auth-pages.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RoleLanding, [{
    type: Component,
    args: [{ selector: "app-role-landing", imports: [CommonModule], standalone: true, template: `<div id="LoginDiv">\r
    <div id="LoginContainer">\r
        <div id="logo" [ngStyle]="{ 'background-image': 'url(' + companyBanner + ')' }">\r
        </div>\r
        <div>\r
            <h1 class="text-2xl font-semibold text-gray-900">Welcome, User!</h1>\r
            <p class="text-gray-500 ">Please choose your role to continue:</p>\r
        </div>\r
        <button (click)="selectRole(Role.Admin)">\r
            <div class="group bg-[var(--NEUTRAL_BUTTON_BACKGROUND_COLOR)] text-[var(--NEUTRAL_BUTTON_TEXT_COLOR)] border rounded-xl p-4 flex items-center gap-2 shadow cursor-pointer hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)] transition">\r
                <div class="bg-[var(--USER_ICON_BACKGROUND_COLOR)] bg-opacity-20 rounded-xl p-2 w-[25%] group-hover:bg-[var(--ADMIN_ICON_BACKGROUND_COLOR)]">\r
                    <i class="fa-solid fa-shield fa-3x text-[var(--USER_ICON_COLOR)] group-hover:text-[var(--THEME_COLOR_RED)]"></i>\r
                </div>\r
                <div class="text-left">\r
                    <h2 class="font-bold text-lg">Admin</h2>\r
                    <p class="text-sm">Set leave policies, manage employees, and handle all leave approvals across the organization.</p>\r
                </div>\r
            </div>\r
        </button>\r
        <button (click)="selectRole(Role.Employee)">\r
            <div class="group border rounded-xl p-4 flex items-center gap-2 text-left cursor-pointer hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)] transition">\r
                <div class="bg-[var(--USER_ICON_BACKGROUND_COLOR)] bg-opacity-20 rounded-xl p-2 w-[25%] group-hover:bg-[var(--ADMIN_ICON_BACKGROUND_COLOR)]">\r
                    <i class="fa-solid fa-user fa-3x text-[var(--USER_ICON_COLOR)] group-hover:text-[var(--THEME_COLOR_RED)]"style="padding-left: 13%;"></i>\r
                </div>\r
                <div>\r
                    <h2 class="font-bold text-lg text-[var(--NEUTRAL_BUTTON_TEXT_COLOR)]">Employee</h2>\r
                    <p class="text-sm">Submit leave requests, check approval status, and view your leave balance and history.</p>\r
                </div>\r
            </div>\r
        </button>\r
        <p class="w-full text-xs text-[var(--FOOTER_PARA_TEXT_COLOR)] pt-4 text-center">For Acelucid Technologies employees and admin only</p>\r
    </div>\r
    <div id="LoginPosterContainer" [ngStyle]="{ 'background-image': 'url(' + loginBanner + ')' }">\r
        <div class="fade-out"></div>\r
        <div class="quote">\r
      <div class="quote-text">\u201CDon\u2019t aim for success if you want it; just do what you love and believe in, and it will come naturally.\u201D</div>\r
      <div class="quote-author">\u2014 David Frost</div>\r
    </div>\r
\r
    </div>\r
</div>`, styles: ["/* src/components/role-landing/role-landing.css */\n#logo {\n  width: 45%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n#LoginContainer {\n  padding: 0px 10%;\n  align-items: self-start !important;\n  gap: 3%;\n}\n/*# sourceMappingURL=role-landing.css.map */\n", "/* src/assets/css/auth-pages.css */\n#LoginDiv {\n  height: 100vh;\n}\n#LoginContainer {\n  display: flex;\n  position: relative;\n  align-items: center;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author {\n  font-weight: 600;\n  color: #090350;\n}\n/*# sourceMappingURL=auth-pages.css.map */\n"] }]
  }], () => [{ type: Location }, { type: ActivatedRoute }, { type: Authentication }, { type: RoleService }, { type: FetchResource }, { type: ToastrService }, { type: Router }, { type: CookieService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RoleLanding, { className: "RoleLanding", filePath: "src/components/role-landing/role-landing.ts", lineNumber: 22 });
})();

// src/shared/helper/validators/customEmailValidator.ts
function customEmailValidator(control) {
  const value = control.value;
  const emailPattern = /^[a-zA-Z0-9._%+-]+@acelucid\.com$/;
  return emailPattern.test(value) ? null : { invalidDomain: true };
}

// src/shared/services/core-services/support.ts
var Support = class _Support {
  http;
  constructor(http) {
    this.http = http;
  }
  addIssueRequest(payload) {
    const url = SUPPORT_URL;
    return this.http.post(url, payload).pipe(apiResponseHandler());
  }
  static \u0275fac = function Support_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Support)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _Support, factory: _Support.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Support, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/components/support/support.ts
var _c03 = (a0) => ({ "background-image": a0 });
var Support2 = class _Support {
  router;
  supportService;
  toastr;
  fetchResource;
  loginBanner = "";
  companyBanner = "";
  ngOnInit() {
    this.loginBanner = LOGIN_BANNER;
  }
  constructor(router, supportService, toastr, fetchResource) {
    this.router = router;
    this.supportService = supportService;
    this.toastr = toastr;
    this.fetchResource = fetchResource;
  }
  name = new FormControl("", [
    Validators.required,
    Validators.pattern(/^[A-Za-z\s]+$/)
  ]);
  email = new FormControl("", [
    Validators.required,
    Validators.email,
    customEmailValidator
  ]);
  description = new FormControl("", [
    Validators.required
  ]);
  issueForm = new FormGroup({
    name: this.name,
    email: this.email,
    description: this.description
  });
  async sendIssue() {
    if (this.issueForm.valid) {
      const payload = {
        name: this.issueForm.value.name || "",
        email: this.issueForm.value.email || "",
        description: this.issueForm.value.description || ""
      };
      try {
        const result = await this.fetchResource.fetch(this.supportService.addIssueRequest(payload));
        if (result !== null && result !== void 0) {
          this.toastr.success("Request submitted successfully", "Success");
          this.router.navigate(["/login"]);
        } else {
          const error = this.fetchResource.error();
          if (error && typeof error === "object" && error.message) {
            this.toastr.error(error.message, "Error");
          } else {
            this.toastr.success("Request submitted successfully", "Success");
            this.router.navigate(["/login"]);
          }
        }
      } catch (error) {
        console.error("Caught error:", error);
        this.toastr.error("Request submission failed", "Error");
      }
    }
  }
  redirectToLogin() {
    this.router.navigate(["/login"]);
  }
  static \u0275fac = function Support_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Support)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(Support), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(FetchResource));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Support, selectors: [["app-support"]], decls: 39, vars: 11, consts: [["id", "LoginDiv"], ["id", "LoginContainer"], [1, "formContainer", "flex", "flex-col", "relative", "h-[70vh]", "w-full", "justify-center", "px-10", "rounded-md", "gap-[3%]"], [1, "text-3xl", "font-bold", "text-[var(--TEXT_COLOR_BLACK)]", "flex", "items-center"], [1, "fa-solid", "fa-arrow-left", "pr-2", "cursor-pointer", "text-[var(--TEXT_COLOR_BLACK)]", 3, "click"], [1, "text-sm", "text-[var(--FOOTER_PARA_TEXT_COLOR)]"], [1, "w-full", 3, "formGroup"], [1, "formElement"], [1, "block", "text-sm", "font-semibold", "text-[var(--TEXT_COLOR_BLACK)]", "pb-2"], ["type", "text", "placeholder", "Enter your name", 1, "placeholder-[var(--FOOTER_PARA_TEXT_COLOR)]", "w-full", "px-4", "py-2", "rounded-lg", "border", "border-[var(--BORDER_TOP_COLOR)]", "focus:ring-2", "focus:ring-[var(--THEME_COLOR_RED)]", 3, "formControl"], [3, "hidden"], [1, "text-[var(--ERROR_TEXT_COLOR)]", "text-sm"], ["type", "text", "placeholder", "Enter your work email", 1, "placeholder-[var(--FOOTER_PARA_TEXT_COLOR)]", "w-full", "px-4", "py-2", "rounded-lg", "border", "border-[var(--BORDER_TOP_COLOR)]", "focus:ring-2", "focus:ring-[var(--THEME_COLOR_RED)]", 3, "formControl"], ["rows", "3", "placeholder", "Please describe the issue you\u2019re experiencing...", 1, "placeholder-[var(--FOOTER_PARA_TEXT_COLOR)]", "w-full", "px-4", "py-2", "rounded-lg", "border", "border-[var(--BORDER_TOP_COLOR)]", "focus:ring-2", "focus:ring-[var(--THEME_COLOR_RED)]", "resize-none", 3, "formControl"], ["type", "submit", 1, "w-full", "py-2", "mb-2", "rounded-lg", "bg-gradient-to-r", "from-[var(--THEME_COLOR_RED)]", "to-[var(--THEME_COLOR_RED)]", "text-[var(--THEME_COLOR_WHITE)]", "font-semibold", "shadow", "hover:from-[var(--THEME_COLOR_RED)]", "hover:to-[var(--ACTION_BUTTON_HOVER_COLOR)]", "transition-all", "duration-200", "cursor-pointer", 3, "click", "disabled"], ["id", "LoginPosterContainer", 3, "ngStyle"], [1, "fade-out"], [1, "quote"], [1, "quote-text"], [1, "quote-author"]], template: function Support_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h2", 3)(4, "i", 4);
      \u0275\u0275listener("click", function Support_Template_i_click_4_listener() {
        return ctx.redirectToLogin();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275text(5, "Need Help? ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 5);
      \u0275\u0275text(7, " If you're having trouble signing in, you can reach out to your admin below. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "form", 6)(9, "div", 7)(10, "label", 8);
      \u0275\u0275text(11, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(12, "input", 9);
      \u0275\u0275elementStart(13, "div", 10)(14, "h5", 11);
      \u0275\u0275text(15, " Valid name is required ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "div", 7)(17, "label", 8);
      \u0275\u0275text(18, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275element(19, "input", 12);
      \u0275\u0275elementStart(20, "div", 10)(21, "h5", 11);
      \u0275\u0275text(22, " Valid email is required ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 7)(24, "label", 8);
      \u0275\u0275text(25, "Issue Description");
      \u0275\u0275elementEnd();
      \u0275\u0275element(26, "textarea", 13);
      \u0275\u0275elementStart(27, "div", 10)(28, "h5", 11);
      \u0275\u0275text(29, " Description is required ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "button", 14);
      \u0275\u0275listener("click", function Support_Template_button_click_30_listener() {
        return ctx.sendIssue();
      });
      \u0275\u0275text(31, " Send Message ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(32, "div", 15);
      \u0275\u0275element(33, "div", 16);
      \u0275\u0275elementStart(34, "div", 17)(35, "div", 18);
      \u0275\u0275text(36, "\u201CDon\u2019t aim for success if you want it; just do what you love and believe in, and it will come naturally.\u201D");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "div", 19);
      \u0275\u0275text(38, "\u2014 David Frost");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275property("formGroup", ctx.issueForm);
      \u0275\u0275advance(4);
      \u0275\u0275property("formControl", ctx.name);
      \u0275\u0275advance();
      \u0275\u0275property("hidden", ctx.name.valid || ctx.name.untouched);
      \u0275\u0275advance(6);
      \u0275\u0275property("formControl", ctx.email);
      \u0275\u0275advance();
      \u0275\u0275property("hidden", ctx.email.valid || ctx.email.untouched);
      \u0275\u0275advance(6);
      \u0275\u0275property("formControl", ctx.description);
      \u0275\u0275advance();
      \u0275\u0275property("hidden", ctx.description.valid || ctx.description.untouched);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", !ctx.issueForm.valid);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(9, _c03, "url(" + ctx.loginBanner + ")"));
    }
  }, dependencies: [CommonModule, NgStyle, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormControlDirective, FormGroupDirective], styles: ["\n\n#logo[_ngcontent-%COMP%] {\n  width: 45%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  padding: 0px 10%;\n}\n.formContainer[_ngcontent-%COMP%] {\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n}\n.formElement[_ngcontent-%COMP%] {\n  margin-bottom: 2%;\n}\n/*# sourceMappingURL=support.css.map */", "\n\n#LoginDiv[_ngcontent-%COMP%] {\n  height: 100vh;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text[_ngcontent-%COMP%] {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #090350;\n}\n/*# sourceMappingURL=auth-pages.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Support2, [{
    type: Component,
    args: [{ selector: "app-support", imports: [CommonModule, ReactiveFormsModule], standalone: true, template: `<div id="LoginDiv">\r
    <div id="LoginContainer">\r
        <div class="formContainer flex flex-col relative h-[70vh] w-full justify-center px-10 rounded-md gap-[3%]">\r
            <h2 class="text-3xl font-bold text-[var(--TEXT_COLOR_BLACK)]  flex items-center ">\r
                <i class="fa-solid fa-arrow-left pr-2 cursor-pointer text-[var(--TEXT_COLOR_BLACK)]" (click)="redirectToLogin()"></i>Need Help?\r
            </h2>\r
            <p class="text-sm text-[var(--FOOTER_PARA_TEXT_COLOR)]">\r
                If you're having trouble signing in, you can reach out to your admin below.\r
            </p>\r
            <form class="w-full" [formGroup]="issueForm">\r
                <div class="formElement">\r
                    <label class="block text-sm font-semibold text-[var(--TEXT_COLOR_BLACK)] pb-2">Name</label>\r
                    <input\r
                    type="text"\r
                    [formControl]="name"\r
                    placeholder="Enter your name"\r
                    class="placeholder-[var(--FOOTER_PARA_TEXT_COLOR)] w-full px-4 py-2 rounded-lg border border-[var(--BORDER_TOP_COLOR)] focus:ring-2 focus:ring-[var(--THEME_COLOR_RED)]"\r
                    />\r
                    <div [hidden]="name.valid || name.untouched" >\r
                        <h5 class="text-[var(--ERROR_TEXT_COLOR)] text-sm" >\r
                            Valid name is required\r
                        </h5>\r
                    </div>\r
                </div>\r
                <div class="formElement">\r
                    <label class="block text-sm font-semibold text-[var(--TEXT_COLOR_BLACK)] pb-2">Email</label>\r
                    <input\r
                    type="text"\r
                    [formControl]="email"\r
                    placeholder="Enter your work email"\r
                    class="placeholder-[var(--FOOTER_PARA_TEXT_COLOR)] w-full px-4 py-2 rounded-lg border border-[var(--BORDER_TOP_COLOR)] focus:ring-2 focus:ring-[var(--THEME_COLOR_RED)]"\r
                    />\r
                    <div [hidden]="email.valid || email.untouched" >\r
                        <h5 class="text-[var(--ERROR_TEXT_COLOR)] text-sm" >\r
                            Valid email is required\r
                        </h5>\r
                    </div>\r
                </div>\r
                <div class="formElement">\r
                    <label class="block text-sm font-semibold text-[var(--TEXT_COLOR_BLACK)] pb-2">Issue Description</label>\r
                    <textarea\r
                        rows="3"\r
                        [formControl]="description"\r
                        placeholder="Please describe the issue you\u2019re experiencing..."\r
                        class="placeholder-[var(--FOOTER_PARA_TEXT_COLOR)] w-full px-4 py-2 rounded-lg border border-[var(--BORDER_TOP_COLOR)] focus:ring-2 focus:ring-[var(--THEME_COLOR_RED)] resize-none"\r
                        ></textarea>\r
                    <div [hidden]="description.valid || description.untouched" >\r
                        <h5 class="text-[var(--ERROR_TEXT_COLOR)] text-sm" >\r
                            Description is required\r
                        </h5>\r
                    </div>\r
                </div>\r
                <button\r
                    [disabled]="!issueForm.valid"\r
                    (click)="sendIssue()"\r
                    type="submit"\r
                    class="w-full py-2 mb-2\r
                    rounded-lg bg-gradient-to-r from-[var(--THEME_COLOR_RED)] to-[var(--THEME_COLOR_RED)] text-[var(--THEME_COLOR_WHITE)] font-semibold \r
                     shadow hover:from-[var(--THEME_COLOR_RED)] hover:to-[var(--ACTION_BUTTON_HOVER_COLOR)] transition-all duration-200 cursor-pointer"\r
                >\r
                    Send Message\r
                </button>\r
            </form>\r
        </div>\r
    </div>\r
    <div id="LoginPosterContainer" [ngStyle]="{ 'background-image': 'url(' + loginBanner + ')' }">\r
        <div class="fade-out"></div>\r
        <div class="quote">\r
      <div class="quote-text">\u201CDon\u2019t aim for success if you want it; just do what you love and believe in, and it will come naturally.\u201D</div>\r
      <div class="quote-author">\u2014 David Frost</div>\r
    </div>\r
\r
    </div>\r
</div>`, styles: ["/* src/components/support/support.css */\n#logo {\n  width: 45%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n#LoginContainer {\n  padding: 0px 10%;\n}\n.formContainer {\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n}\n.formElement {\n  margin-bottom: 2%;\n}\n/*# sourceMappingURL=support.css.map */\n", "/* src/assets/css/auth-pages.css */\n#LoginDiv {\n  height: 100vh;\n}\n#LoginContainer {\n  display: flex;\n  position: relative;\n  align-items: center;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author {\n  font-weight: 600;\n  color: #090350;\n}\n/*# sourceMappingURL=auth-pages.css.map */\n"] }]
  }], () => [{ type: Router }, { type: Support }, { type: ToastrService }, { type: FetchResource }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Support2, { className: "Support", filePath: "src/components/support/support.ts", lineNumber: 19 });
})();

// src/app/app.routes.ts
var routes = [
  { path: "login", component: Login },
  { path: "choose-role", component: RoleLanding },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-K7F5WWR6.js").then((m) => m.Dashboard),
    children: [
      { path: "", redirectTo: "/dashboard/home", pathMatch: "full" },
      { path: "home", loadComponent: () => import("./chunk-OHICZ4KU.js").then((m) => m.Home) },
      { path: "employee", loadComponent: () => import("./chunk-4PZAWEG5.js").then((m) => m.EmployeeManagement) }
    ]
  },
  { path: "support", component: Support2 },
  { path: "", redirectTo: "/dashboard", pathMatch: "full" },
  { path: "Error", component: Error2 },
  { path: "**", component: Error2 }
];

// src/shared/services/authentication/interceptors/service-interceptor.ts
var serviceInterceptor = (req, next) => {
  const authService = inject(Authentication);
  const token = authService.getLoggedInUserToken();
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
  return next(authReq);
};

// src/shared/services/authentication/interceptors/error-interceptor.ts
var errorInterceptor = (req, next) => {
  const authService = inject(Authentication);
  const toastr = inject(ToastrService);
  const router = inject(Router);
  return next(req).pipe(catchError((err) => {
    if ([400, 401].includes(err.status)) {
      toastr.error(err.error.errorMessage, "Error");
      authService.logout();
    } else if ([500, 501, 503].includes(err.status)) {
      router.navigateByUrl("Error");
    }
    const error = err.error?.message || err.statusText;
    return throwError(() => error);
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([serviceInterceptor, errorInterceptor])),
    provideAnimationsAsync(),
    provideToastr()
  ]
};

// src/app/app.ts
var App = class _App {
  title = "AL-LMS";
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 1, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [RouterOutlet], template: "<router-outlet />  " }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 10 });
})();

// src/main.ts
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
/*! Bundled license information:

@angular/platform-browser/fesm2022/animations/async.mjs:
  (**
   * @license Angular v20.0.4
   * (c) 2010-2025 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=main.js.map
