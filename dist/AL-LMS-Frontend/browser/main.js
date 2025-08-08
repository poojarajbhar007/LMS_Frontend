import {
  LeavePolicyConfig,
  LeaveTypes
} from "./chunk-XNXA3EID.js";
import "./chunk-6IPS3YWG.js";
import {
  COMPANY_BANNER,
  LOGIN_BANNER
} from "./chunk-INDIXEVP.js";
import "./chunk-7Q7OMA4L.js";
import {
  CookieService
} from "./chunk-3CYZYI2Z.js";
import "./chunk-XG54EVU5.js";
import {
  ActivatedRoute,
  Router,
  RouterOutlet,
  provideRouter
} from "./chunk-MZWXCUPA.js";
import "./chunk-36RF2Y5F.js";
import "./chunk-UN2J7ZDC.js";
import "./chunk-7BJ4YD7U.js";
import "./chunk-KFU36WNR.js";
import {
  Role
} from "./chunk-WIQJWY42.js";
import {
  FetchResource,
  apiResponseHandler
} from "./chunk-3K47ZHXT.js";
import {
  LOGIN_URL,
  ROLE_SELECTION,
  SUPPORT_URL
} from "./chunk-JZXJ4XA6.js";
import {
  ToastrService,
  provideToastr
} from "./chunk-YZKQBCFX.js";
import {
  DomRendererFactory2,
  bootstrapApplication
} from "./chunk-R3EPSYKJ.js";
import {
  HttpClient,
  provideHttpClient,
  withInterceptors
} from "./chunk-NTXSY4GD.js";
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
} from "./chunk-VPLOUCWB.js";
import {
  CommonModule,
  Location,
  NgStyle
} from "./chunk-WFZDCTH6.js";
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
  inject,
  makeEnvironmentProviders,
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
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-B4KHZMIM.js";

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
    const loadFn = () => this.moduleImpl ?? import("./chunk-SD4XYLJQ.js").then((m) => m);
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
var Error = class _Error {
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
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Error, [{
    type: Component,
    args: [{ selector: "app-error", imports: [], template: "<p>error works!</p>\r\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Error, { className: "Error", filePath: "src/components/error/error.ts", lineNumber: 9 });
})();

// src/components/authentication/login/login.ts
var _c0 = (a0) => ({ "background-image": a0 });
function Login_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "div", 9);
    \u0275\u0275elementStart(2, "div", 10);
    \u0275\u0275text(3, "Welcome to Leave Manager");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 11);
    \u0275\u0275text(5, "Apply for and approve leaves securely with Acelucid\u2019s official HR portal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "button", 12);
    \u0275\u0275listener("click", function Login_Conditional_2_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.login());
    });
    \u0275\u0275elementStart(8, "div", 13);
    \u0275\u0275element(9, "img", 14);
    \u0275\u0275elementStart(10, "p");
    \u0275\u0275text(11, "Log in with Google");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(12, "div", 15);
    \u0275\u0275text(13, "Having trouble signing in? ");
    \u0275\u0275elementStart(14, "span", 16);
    \u0275\u0275listener("click", function Login_Conditional_2_Template_span_click_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.redirectToSupport());
    });
    \u0275\u0275text(15, "Contact your admin");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 17)(17, "p");
    \u0275\u0275text(18, "For Acelucid Technologies employees and admin only");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(1, _c0, "url(" + ctx_r1.companyBanner + ")"));
  }
}
function Login_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 18);
    \u0275\u0275element(2, "img", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 20);
    \u0275\u0275text(4, "Access Denied");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 21);
    \u0275\u0275text(6, " You are not currently registered in the Leave Management System. Please contact your administrator to request access. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 22)(8, "button", 23);
    \u0275\u0275listener("click", function Login_Conditional_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.backToLogin());
    });
    \u0275\u0275text(9, "Back to Login");
    \u0275\u0275elementEnd()()();
  }
}
var Login = class _Login {
  fetchResource;
  router;
  toastr;
  route;
  loginBanner = "";
  companyBanner = "";
  isRegistered = signal(true);
  constructor(fetchResource, router, toastr, route) {
    this.fetchResource = fetchResource;
    this.router = router;
    this.toastr = toastr;
    this.route = route;
  }
  ngOnInit() {
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;
    this.route.queryParams.subscribe((params) => {
      const error = params["error"];
      const message = params["message"];
      if (error && message) {
        this.toastr.error("You are not currently registered in the Leave Management System", "Access Denied");
        this.router.navigate(["/login"]);
      } else {
        this.isRegistered.set(true);
      }
    });
  }
  login() {
    window.location.href = LOGIN_URL;
  }
  redirectToSupport() {
    this.router.navigate(["/support"]);
  }
  backToLogin() {
    this.isRegistered.set(true);
    this.router.navigate([], {
      queryParams: { error: null, message: null },
      queryParamsHandling: "merge",
      replaceUrl: true
    });
  }
  static \u0275fac = function Login_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Login)(\u0275\u0275directiveInject(FetchResource), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(ActivatedRoute));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Login, selectors: [["app-login"]], decls: 11, vars: 4, consts: [["id", "LoginDiv"], ["id", "LoginContainer"], [1, "flex", "flex-col", "gap-3"], ["id", "AccessDeniedBlock"], ["id", "LoginPosterContainer", 3, "ngStyle"], [1, "fade-out"], [1, "quote"], [1, "quote-text"], [1, "quote-author"], ["id", "logo", 3, "ngStyle"], [1, "welcome"], [1, "description"], ["id", "login-button", 2, "width", "50%", 3, "click"], [1, "login-button"], ["src", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg", "alt", "Google", 1, "google-icon"], [1, "help-text"], [1, "contact-admin", "cursor-pointer", 3, "click"], [1, "note"], ["id", "access-denied-icon", 2, "padding", "4%", "background-color", "#FEE2E2", "border-radius", "53%", "width", "15%"], ["src", "assets/images/accessDenied.svg", "alt", "Access Denied", 2, "width", "100%", "height", "3vh", "position", "relative"], [1, "text-xl", "font-bold", "text-[var(--TEXT_COLOR_BLACK)]", 2, "margin-top", "5%", "margin-bottom", "2% !important"], [1, "text-[var(--TEXT_COLOR_GRAY)]", "text-sm", 2, "text-align", "center", "width", "65%"], [1, "login-button", "text-[var(--ACTION_BUTTON_TEXT_COLOR)]", 2, "background-color", "var(--ACTION_BUTTON_BACKGROUND_COLOR)", "width", "75%", "border-radius", "15px", "box-shadow", "0px 3px 1px 0px var(--BOX_SHADOW_COLOR)"], [3, "click"]], template: function Login_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275conditionalCreate(2, Login_Conditional_2_Template, 19, 3, "div", 2)(3, Login_Conditional_3_Template, 10, 0, "div", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 4);
      \u0275\u0275element(5, "div", 5);
      \u0275\u0275elementStart(6, "div", 6)(7, "div", 7);
      \u0275\u0275text(8, "\u201CDon\u2019t aim for success if you want it; just do what you love and believe in, and it will come naturally.\u201D");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 8);
      \u0275\u0275text(10, "\u2014 David Frost");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.isRegistered() ? 2 : 3);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(2, _c0, "url(" + ctx.loginBanner + ")"));
    }
  }, dependencies: [CommonModule, NgStyle], styles: ['\n\n#logo[_ngcontent-%COMP%] {\n  width: 25%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n.welcome[_ngcontent-%COMP%] {\n  font-size: xx-large;\n  font-weight: 700;\n}\n.description[_ngcontent-%COMP%] {\n  font-size: medium;\n  color: #6F6C8F;\n  font-weight: 400;\n  width: 55%;\n}\n.google-icon[_ngcontent-%COMP%] {\n  height: 3vh;\n}\n.help-text[_ngcontent-%COMP%] {\n  width: 50%;\n  text-align: center;\n  font-weight: 500;\n  font-size: 90%;\n  color: #757575;\n}\n.contact-admin[_ngcontent-%COMP%] {\n  color: var(--THEME_COLOR_RED);\n  text-decoration: none;\n}\n.note[_ngcontent-%COMP%] {\n  font-size: medium;\n  color: #BCBCBC;\n  border-top: 2px solid var(--BORDER_TOP_COLOR);\n  padding-top: 3%;\n  width: 50%;\n  text-align: center;\n}\n.login-button[_ngcontent-%COMP%] {\n  border: solid 1px #BDBDBD;\n  width: 100%;\n  height: 6vh;\n  display: flex;\n  gap: 2%;\n  justify-content: center;\n  align-items: center;\n  border-radius: 10px;\n  cursor: pointer;\n  background-color: #F6F6F6;\n}\n.login-button[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 95%;\n  font-weight: 500;\n  margin-bottom: 0%;\n}\n#helpContainer[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  width: 50%;\n  height: 20vh;\n}\n#AccessDeniedBlock[_ngcontent-%COMP%] {\n  margin: 0px 20%;\n  border-radius: 10px;\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 3% 1%;\n  position: relative;\n  right: 19%;\n}\n.custom-error-popup[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 20px;\n  left: 50%;\n  transform: translateX(-50%);\n  background-color: #ffe5b4;\n  color: #d32f2f;\n  border: 1px solid #d32f2f;\n  padding: 16px 24px;\n  border-radius: 8px;\n  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);\n  z-index: 9999;\n  max-width: 90%;\n  text-align: center;\n  font-family: "Segoe UI", sans-serif;\n}\n.custom-error-popup[_ngcontent-%COMP%]   .error-content[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  margin-bottom: 6px;\n  display: block;\n}\n.custom-error-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #d32f2f;\n  font-size: 20px;\n  cursor: pointer;\n  position: absolute;\n  top: 8px;\n  right: 16px;\n}\n.custom-error-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  color: #b71c1c;\n}\n@media (min-width: 992px) and (max-width: 1399.98px) {\n  #logo[_ngcontent-%COMP%] {\n    width: 38%;\n    height: 6vh;\n  }\n  .welcome[_ngcontent-%COMP%] {\n    margin-top: 1%;\n    font-size: x-large;\n  }\n  .description[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n}\n@media (min-width: 768px) and (max-width: 991.98px) {\n  #LoginContainer[_ngcontent-%COMP%] {\n    left: 8% !important;\n  }\n  #logo[_ngcontent-%COMP%] {\n    width: 38%;\n    height: 6vh;\n  }\n  .welcome[_ngcontent-%COMP%] {\n    margin-top: 1%;\n    font-size: x-large;\n  }\n  .description[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n  .help-text[_ngcontent-%COMP%] {\n    font-size: 80%;\n  }\n}\n@media (min-width: 500px) and (max-width: 767.98px) {\n  #LoginContainer[_ngcontent-%COMP%] {\n    left: 8% !important;\n  }\n  #logo[_ngcontent-%COMP%] {\n    width: 38%;\n    height: 6vh;\n  }\n  .welcome[_ngcontent-%COMP%] {\n    font-size: large;\n    width: 80%;\n  }\n  .description[_ngcontent-%COMP%] {\n    font-size: x-small;\n  }\n  .help-text[_ngcontent-%COMP%] {\n    font-size: 80%;\n  }\n  .note[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n  .login-button[_ngcontent-%COMP%] {\n    font-size: small;\n  }\n  #AccessDeniedBlock[_ngcontent-%COMP%] {\n    width: 70%;\n  }\n  #AccessDeniedBlock[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n    width: 100% !important;\n  }\n}\n/*# sourceMappingURL=login.css.map */', "\n\n#LoginDiv[_ngcontent-%COMP%] {\n  height: 100vh;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  left: 10%;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text[_ngcontent-%COMP%] {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #090350;\n}\n@media (min-width: 801px) and (max-width: 1228px) {\n  .quote[_ngcontent-%COMP%] {\n    top: 80%;\n  }\n}\n@media (min-width: 500px) and (max-width: 800.98px) {\n  .quote[_ngcontent-%COMP%] {\n    top: 70%;\n  }\n}\n/*# sourceMappingURL=auth-pages.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Login, [{
    type: Component,
    args: [{ selector: "app-login", imports: [CommonModule], standalone: true, template: `<div id="LoginDiv">\r
    <div id="LoginContainer">\r
        @if (isRegistered()) {\r
            <div class="flex flex-col gap-3">\r
                <div id="logo" [ngStyle]="{ 'background-image': 'url(' + companyBanner + ')' }">\r
                </div>\r
                <div class="welcome">Welcome to Leave Manager</div>\r
                <div class="description">Apply for and approve leaves securely with Acelucid\u2019s official HR portal</div>\r
                <div>\r
                    <button (click)="login()" style="width: 50%;" id="login-button">\r
                        <div class="login-button">\r
                            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google" class="google-icon" />\r
                            <p>Log in with Google</p>\r
                        </div>\r
                    </button>\r
                </div>\r
                <div class="help-text">Having trouble signing in? <span class="contact-admin cursor-pointer" (click)="redirectToSupport()">Contact your admin</span></div>\r
                <div class="note"><p>For Acelucid Technologies employees and admin only</p></div>\r
            </div>\r
        }\r
        @else{\r
            <div id="AccessDeniedBlock">\r
                <div style="padding: 4%; background-color: #FEE2E2; border-radius: 53%;width: 15%;" id="access-denied-icon">\r
                    <img src="assets/images/accessDenied.svg" alt="Access Denied" style="width: 100%; height: 3vh; position: relative;" />\r
                </div>\r
                <h2 class="text-xl font-bold text-[var(--TEXT_COLOR_BLACK)]" style="margin-top: 5%; margin-bottom: 2% !important;">Access Denied</h2>\r
                <p class="text-[var(--TEXT_COLOR_GRAY)] text-sm " style="text-align: center; width: 65%;">\r
                    You are not currently registered in the Leave Management System. Please contact your administrator to request access.\r
                </p>\r
                <div class="login-button text-[var(--ACTION_BUTTON_TEXT_COLOR)]" style="background-color: var(--ACTION_BUTTON_BACKGROUND_COLOR);width: 75%; border-radius: 15px;box-shadow: 0px 3px 1px 0px var(--BOX_SHADOW_COLOR);">\r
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
</div>`, styles: ['/* src/components/authentication/login/login.css */\n#logo {\n  width: 25%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n.welcome {\n  font-size: xx-large;\n  font-weight: 700;\n}\n.description {\n  font-size: medium;\n  color: #6F6C8F;\n  font-weight: 400;\n  width: 55%;\n}\n.google-icon {\n  height: 3vh;\n}\n.help-text {\n  width: 50%;\n  text-align: center;\n  font-weight: 500;\n  font-size: 90%;\n  color: #757575;\n}\n.contact-admin {\n  color: var(--THEME_COLOR_RED);\n  text-decoration: none;\n}\n.note {\n  font-size: medium;\n  color: #BCBCBC;\n  border-top: 2px solid var(--BORDER_TOP_COLOR);\n  padding-top: 3%;\n  width: 50%;\n  text-align: center;\n}\n.login-button {\n  border: solid 1px #BDBDBD;\n  width: 100%;\n  height: 6vh;\n  display: flex;\n  gap: 2%;\n  justify-content: center;\n  align-items: center;\n  border-radius: 10px;\n  cursor: pointer;\n  background-color: #F6F6F6;\n}\n.login-button p {\n  font-size: 95%;\n  font-weight: 500;\n  margin-bottom: 0%;\n}\n#helpContainer {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  width: 50%;\n  height: 20vh;\n}\n#AccessDeniedBlock {\n  margin: 0px 20%;\n  border-radius: 10px;\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 3% 1%;\n  position: relative;\n  right: 19%;\n}\n.custom-error-popup {\n  position: fixed;\n  top: 20px;\n  left: 50%;\n  transform: translateX(-50%);\n  background-color: #ffe5b4;\n  color: #d32f2f;\n  border: 1px solid #d32f2f;\n  padding: 16px 24px;\n  border-radius: 8px;\n  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);\n  z-index: 9999;\n  max-width: 90%;\n  text-align: center;\n  font-family: "Segoe UI", sans-serif;\n}\n.custom-error-popup .error-content strong {\n  font-size: 1.1rem;\n  margin-bottom: 6px;\n  display: block;\n}\n.custom-error-popup .close-btn {\n  background: none;\n  border: none;\n  color: #d32f2f;\n  font-size: 20px;\n  cursor: pointer;\n  position: absolute;\n  top: 8px;\n  right: 16px;\n}\n.custom-error-popup .close-btn:hover {\n  color: #b71c1c;\n}\n@media (min-width: 992px) and (max-width: 1399.98px) {\n  #logo {\n    width: 38%;\n    height: 6vh;\n  }\n  .welcome {\n    margin-top: 1%;\n    font-size: x-large;\n  }\n  .description {\n    font-size: small;\n  }\n}\n@media (min-width: 768px) and (max-width: 991.98px) {\n  #LoginContainer {\n    left: 8% !important;\n  }\n  #logo {\n    width: 38%;\n    height: 6vh;\n  }\n  .welcome {\n    margin-top: 1%;\n    font-size: x-large;\n  }\n  .description {\n    font-size: small;\n  }\n  .help-text {\n    font-size: 80%;\n  }\n}\n@media (min-width: 500px) and (max-width: 767.98px) {\n  #LoginContainer {\n    left: 8% !important;\n  }\n  #logo {\n    width: 38%;\n    height: 6vh;\n  }\n  .welcome {\n    font-size: large;\n    width: 80%;\n  }\n  .description {\n    font-size: x-small;\n  }\n  .help-text {\n    font-size: 80%;\n  }\n  .note {\n    font-size: small;\n  }\n  .login-button {\n    font-size: small;\n  }\n  #AccessDeniedBlock {\n    width: 70%;\n  }\n  #AccessDeniedBlock p {\n    width: 100% !important;\n  }\n}\n/*# sourceMappingURL=login.css.map */\n', "/* src/assets/css/auth-pages.css */\n#LoginDiv {\n  height: 100vh;\n}\n#LoginContainer {\n  display: flex;\n  position: relative;\n  left: 10%;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author {\n  font-weight: 600;\n  color: #090350;\n}\n@media (min-width: 801px) and (max-width: 1228px) {\n  .quote {\n    top: 80%;\n  }\n}\n@media (min-width: 500px) and (max-width: 800.98px) {\n  .quote {\n    top: 70%;\n  }\n}\n/*# sourceMappingURL=auth-pages.css.map */\n"] }]
  }], () => [{ type: FetchResource }, { type: Router }, { type: ToastrService }, { type: ActivatedRoute }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Login, { className: "Login", filePath: "src/components/authentication/login/login.ts", lineNumber: 17 });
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
  roleService;
  fetchResource;
  toastr;
  router;
  cookieService;
  loginBanner = "";
  companyBanner = "";
  Role = Role;
  AdminCategory;
  roles = [];
  token = null;
  firstName = "User";
  constructor(location, route, roleService, fetchResource, toastr, router, cookieService) {
    this.location = location;
    this.route = route;
    this.roleService = roleService;
    this.fetchResource = fetchResource;
    this.toastr = toastr;
    this.router = router;
    this.cookieService = cookieService;
  }
  async ngOnInit() {
    this.route.queryParamMap.subscribe((params) => {
      const rolesParam = params.get("roles");
      const userParam = params.get("user");
      this.firstName = userParam ? userParam.split(" ")[0] : "User";
      localStorage.setItem("roleFirstName", JSON.stringify(this.firstName));
      this.token = this.route.snapshot.queryParamMap.get("session_token");
      if (rolesParam) {
        try {
          const decoded = decodeURIComponent(rolesParam);
          const rolesArray = JSON.parse(decoded);
          localStorage.setItem("roles", JSON.stringify(rolesArray));
          if (Array.isArray(rolesArray) && rolesArray.length === 3) {
            this.AdminCategory = "Super Admin";
          } else {
            this.AdminCategory = "Admin";
          }
        } catch (err) {
          console.error("Invalid roles format:", err);
          this.AdminCategory = "Admin";
        }
      } else if (localStorage.getItem("roles")) {
        const rolesArray = JSON.parse(localStorage.getItem("roles") || "[]");
        this.roles = rolesArray;
        if (rolesArray.length === 3) {
          this.AdminCategory = "Super Admin";
        } else {
          this.AdminCategory = "Admin";
        }
      } else {
        this.AdminCategory = "Admin";
      }
      if (!this.token) {
        if (this.cookieService.check("session_token")) {
          this.token = this.cookieService.get("session_token");
        }
      }
      if (localStorage.getItem("firstName") && this.firstName === "User") {
        this.firstName = JSON.parse(localStorage.getItem("firstName") || "{}");
      }
    });
    this.loginBanner = LOGIN_BANNER;
    this.companyBanner = COMPANY_BANNER;
    if (!this.token) {
      this.toastr.error("Session token not found");
      return Promise.reject("Session token not found");
    }
    this.cookieService.set("session_token", this.token, { expires: 1 });
    this.location.replaceState(this.router.url.split("?")[0]);
    this.toastr.success("Select role to continue", "Success");
    return Promise.resolve();
  }
  get adminRole() {
    return this.AdminCategory === "Super Admin" ? Role.SuperAdmin : Role.Admin;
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
          role: result.user.roles[0]?.name ?? "",
          designation: result.user.designation,
          status: result.user.status,
          joining_date: result.user.joining_date,
          phone_number: result.user.phone_number,
          dob: result.user.dob,
          gender: result.user.gender,
          bloodgroup: result.user.bloodgroup,
          address: result.user.address,
          work_location: result.user.work_location,
          created_at: result.user.created_at,
          updated_at: result.user.updated_at
        };
        localStorage.setItem("adminToken", loggedInUser.token);
        this.cookieService.set("loggedInUser", JSON.stringify(loggedInUser));
        this.toastr.success("Welcome " + loggedInUser.name, "Success");
        if (role == Role.SuperAdmin) {
          this.router.navigate(["/dashboard"]);
        }
        if (role == Role.Employee) {
          this.router.navigate(["/employee-dashboard"]);
        }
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
    return new (__ngFactoryType__ || _RoleLanding)(\u0275\u0275directiveInject(Location), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(RoleService), \u0275\u0275directiveInject(FetchResource), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(CookieService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RoleLanding, selectors: [["app-role-landing"]], decls: 35, vars: 7, consts: [["id", "LoginDiv"], ["id", "LoginContainer", 2, "left", "0px", "margin-top", "8%", "height", "70vh"], ["id", "logo", 3, "ngStyle"], [1, "text-2xl", "font-semibold", "text-gray-900", 2, "margin-bottom", "0px", "font-weight", "700"], [1, "text-[#6F6C8F]", 2, "font-weight", "500"], [3, "click"], [1, "group", "bg-[var(--NEUTRAL_BUTTON_BACKGROUND_COLOR)]", "text-[var(--NEUTRAL_BUTTON_TEXT_COLOR)]", "border", "rounded-xl", "flex", "items-center", "gap-2", "cursor-pointer", "hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)]", "transition", 2, "padding", "0px 3%"], ["id", "shield", 1, "bg-[var(--USER_ICON_BACKGROUND_COLOR)]", "bg-opacity-20", "rounded-xl", "p-2", "w-[22%]", "group-hover:bg-[var(--ADMIN_ICON_BACKGROUND_COLOR)]"], ["src", "assets/images/GreyShield.svg", "alt", "Shield", 1, "shield-icon", "group-hover-shield"], [1, "text-left"], [1, "font-bold", "text-lg", "group-hover:text-white", 2, "margin-top", "3%", "font-size", "1.3rem", "margin-bottom", "0px", "font-weight", "700"], [1, "text-sm", "group-hover:text-white", 2, "color", "#A0A3BD", "font-weight", "500"], [1, "group", "border", "rounded-xl", "flex", "items-center", "gap-2", "text-left", "cursor-pointer", "hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)]", "transition", 2, "padding", "0px 3%", "margin-bottom", "4%"], ["id", "emp-icon", 1, "bg-[var(--USER_ICON_BACKGROUND_COLOR)]", "bg-opacity-20", "rounded-xl", "p-2", "w-[22%]", "group-hover:bg-[var(--ADMIN_ICON_BACKGROUND_COLOR)]"], ["src", "assets/images/GreyEmp.svg", "alt", "Employee", 1, "emp-icon", "group-hover-emp"], [1, "w-full", "text-[var(--FOOTER_PARA_TEXT_COLOR)]", "text-center", 2, "border-top", "2px solid #BDBDBD", "padding-top", "5%", "color", "#BCBCBC"], ["id", "LoginPosterContainer", 3, "ngStyle"], [1, "fade-out"], [1, "quote"], [1, "quote-text"], [1, "quote-author"]], template: function RoleLanding_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "div", 2);
      \u0275\u0275elementStart(3, "div")(4, "h2", 3);
      \u0275\u0275text(5, "Welcome, User!");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 4);
      \u0275\u0275text(7, "Please choose your role to continue:");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 5);
      \u0275\u0275listener("click", function RoleLanding_Template_button_click_8_listener() {
        return ctx.selectRole(ctx.Role.SuperAdmin);
      });
      \u0275\u0275elementStart(9, "div", 6)(10, "div", 7);
      \u0275\u0275element(11, "img", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 9)(13, "h4", 10);
      \u0275\u0275text(14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "p", 11);
      \u0275\u0275text(16, "Set leave policies, manage employees, and handle all leave approvals across the organization.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(17, "button", 5);
      \u0275\u0275listener("click", function RoleLanding_Template_button_click_17_listener() {
        return ctx.selectRole(ctx.Role.Employee);
      });
      \u0275\u0275elementStart(18, "div", 12)(19, "div", 13);
      \u0275\u0275element(20, "img", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div")(22, "h4", 10);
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
      \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(3, _c02, "url(" + ctx.companyBanner + ")"));
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate(ctx.AdminCategory);
      \u0275\u0275advance(14);
      \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(5, _c02, "url(" + ctx.loginBanner + ")"));
    }
  }, dependencies: [CommonModule, NgStyle], styles: ["\n\n#logo[_ngcontent-%COMP%] {\n  width: 45%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  padding: 0px 10%;\n  align-items: self-start !important;\n  gap: 3%;\n}\n.shield-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  transition: filter 0.2s;\n  margin-left: 2%;\n}\n.group[_ngcontent-%COMP%]:hover   .group-hover-shield[_ngcontent-%COMP%] {\n  content: url(/assets/images/WhiteShield.svg);\n}\n.emp-icon[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  transition: filter 0.2s;\n  margin-left: 4%;\n}\n.group[_ngcontent-%COMP%]:hover   .group-hover-emp[_ngcontent-%COMP%] {\n  content: url(/assets/images/WhiteEmp.svg);\n}\n@media (hover: hover) {\n  .group-hover\\:text-white[_ngcontent-%COMP%]:is(:where(.group):hover *) {\n    color: var(--color-white) !important;\n  }\n}\n@media (min-width: 992px) and (max-width: 1024px) {\n  #logo[_ngcontent-%COMP%] {\n    width: 65%;\n    height: 5vh;\n  }\n}\n@media (min-width: 500px) and (max-width: 991.98px) {\n  #logo[_ngcontent-%COMP%] {\n    width: 65%;\n    height: 5vh;\n  }\n  h4[_ngcontent-%COMP%] {\n    font-size: 120%;\n  }\n  p[_ngcontent-%COMP%] {\n    font-size: 80%;\n  }\n  #LoginContainer[_ngcontent-%COMP%] {\n    padding: 0px 5%;\n    height: 65vh;\n  }\n  #shield[_ngcontent-%COMP%], \n   #emp-icon[_ngcontent-%COMP%] {\n    width: 38%;\n  }\n}\n/*# sourceMappingURL=role-landing.css.map */", "\n\n#LoginDiv[_ngcontent-%COMP%] {\n  height: 100vh;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  left: 10%;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text[_ngcontent-%COMP%] {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #090350;\n}\n@media (min-width: 801px) and (max-width: 1228px) {\n  .quote[_ngcontent-%COMP%] {\n    top: 80%;\n  }\n}\n@media (min-width: 500px) and (max-width: 800.98px) {\n  .quote[_ngcontent-%COMP%] {\n    top: 70%;\n  }\n}\n/*# sourceMappingURL=auth-pages.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RoleLanding, [{
    type: Component,
    args: [{ selector: "app-role-landing", imports: [CommonModule], standalone: true, template: `<div id="LoginDiv">\r
    <div id="LoginContainer" style="left: 0px;margin-top: 8%; height: 70vh;">\r
        <div id="logo" [ngStyle]="{ 'background-image': 'url(' + companyBanner + ')' }">\r
        </div>\r
        <div>\r
            <h2 class="text-2xl font-semibold text-gray-900" style="margin-bottom: 0px;font-weight: 700">Welcome, User!</h2>\r
            <p class="text-[#6F6C8F]" style="font-weight: 500;">Please choose your role to continue:</p>\r
        </div>\r
        <button (click)="selectRole(Role.SuperAdmin)">\r
            <div class="group bg-[var(--NEUTRAL_BUTTON_BACKGROUND_COLOR)] text-[var(--NEUTRAL_BUTTON_TEXT_COLOR)] border rounded-xl  flex items-center gap-2  cursor-pointer hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)] transition" style="padding: 0px 3%;">\r
                <div id="shield" class="bg-[var(--USER_ICON_BACKGROUND_COLOR)] bg-opacity-20 rounded-xl p-2 w-[22%] group-hover:bg-[var(--ADMIN_ICON_BACKGROUND_COLOR)]">\r
                    <img src="assets/images/GreyShield.svg" alt="Shield" class="shield-icon group-hover-shield"/>\r
                </div>\r
                <div class="text-left">\r
                    <h4 class="font-bold text-lg group-hover:text-white" style="margin-top: 3%; font-size: 1.3rem ; margin-bottom: 0px;font-weight: 700;">{{AdminCategory}}</h4>\r
                    <p class="text-sm group-hover:text-white" style="color: #A0A3BD; font-weight: 500;">Set leave policies, manage employees, and handle all leave approvals across the organization.</p>\r
                </div>\r
            </div>\r
        </button>\r
        <button (click)="selectRole(Role.Employee)">\r
            <div class="group border rounded-xl  flex items-center gap-2 text-left cursor-pointer hover:bg-[var(--ACTION_BUTTON_HOVER_COLOR)] transition" style="padding: 0px 3%; margin-bottom: 4%;">\r
                <div id="emp-icon" class="bg-[var(--USER_ICON_BACKGROUND_COLOR)] bg-opacity-20 rounded-xl p-2 w-[22%] group-hover:bg-[var(--ADMIN_ICON_BACKGROUND_COLOR)] ">\r
                    <img src="assets/images/GreyEmp.svg" alt="Employee" class="emp-icon group-hover-emp" />\r
                </div>\r
                <div>\r
                    <h4 class="font-bold text-lg group-hover:text-white" style="margin-top: 3%; font-size: 1.3rem; margin-bottom: 0px;font-weight: 700;">Employee</h4>\r
                    <p class="text-sm group-hover:text-white" style="color: #A0A3BD;font-weight: 500">Submit leave requests, check approval status, and view your leave balance and history.</p>\r
                </div>\r
            </div>\r
        </button>\r
        <p class="w-full  text-[var(--FOOTER_PARA_TEXT_COLOR)] text-center" style="border-top: 2px solid #BDBDBD; padding-top: 5%; color: #BCBCBC;">For Acelucid Technologies employees and admin only</p>\r
    </div>\r
    <div id="LoginPosterContainer" [ngStyle]="{ 'background-image': 'url(' + loginBanner + ')' }">\r
        <div class="fade-out"></div>\r
        <div class="quote">\r
      <div class="quote-text">\u201CDon\u2019t aim for success if you want it; just do what you love and believe in, and it will come naturally.\u201D</div>\r
      <div class="quote-author">\u2014 David Frost</div>\r
    </div>\r
\r
    </div>\r
</div>`, styles: ["/* src/components/role-landing/role-landing.css */\n#logo {\n  width: 45%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n#LoginContainer {\n  padding: 0px 10%;\n  align-items: self-start !important;\n  gap: 3%;\n}\n.shield-icon {\n  width: 48px;\n  height: 48px;\n  transition: filter 0.2s;\n  margin-left: 2%;\n}\n.group:hover .group-hover-shield {\n  content: url(/assets/images/WhiteShield.svg);\n}\n.emp-icon {\n  width: 48px;\n  height: 48px;\n  transition: filter 0.2s;\n  margin-left: 4%;\n}\n.group:hover .group-hover-emp {\n  content: url(/assets/images/WhiteEmp.svg);\n}\n@media (hover: hover) {\n  .group-hover\\:text-white:is(:where(.group):hover *) {\n    color: var(--color-white) !important;\n  }\n}\n@media (min-width: 992px) and (max-width: 1024px) {\n  #logo {\n    width: 65%;\n    height: 5vh;\n  }\n}\n@media (min-width: 500px) and (max-width: 991.98px) {\n  #logo {\n    width: 65%;\n    height: 5vh;\n  }\n  h4 {\n    font-size: 120%;\n  }\n  p {\n    font-size: 80%;\n  }\n  #LoginContainer {\n    padding: 0px 5%;\n    height: 65vh;\n  }\n  #shield,\n  #emp-icon {\n    width: 38%;\n  }\n}\n/*# sourceMappingURL=role-landing.css.map */\n", "/* src/assets/css/auth-pages.css */\n#LoginDiv {\n  height: 100vh;\n}\n#LoginContainer {\n  display: flex;\n  position: relative;\n  left: 10%;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author {\n  font-weight: 600;\n  color: #090350;\n}\n@media (min-width: 801px) and (max-width: 1228px) {\n  .quote {\n    top: 80%;\n  }\n}\n@media (min-width: 500px) and (max-width: 800.98px) {\n  .quote {\n    top: 70%;\n  }\n}\n/*# sourceMappingURL=auth-pages.css.map */\n"] }]
  }], () => [{ type: Location }, { type: ActivatedRoute }, { type: RoleService }, { type: FetchResource }, { type: ToastrService }, { type: Router }, { type: CookieService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RoleLanding, { className: "RoleLanding", filePath: "src/components/role-landing/role-landing.ts", lineNumber: 21 });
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Support, selectors: [["app-support"]], decls: 40, vars: 11, consts: [["id", "LoginDiv"], ["id", "LoginContainer"], [1, "formContainer", "flex", "flex-col", "relative", "pb-4", "w-full", "px-10", "rounded-md"], [1, "text-3xl", "font-bold", "text-[var(--TEXT_COLOR_BLACK)]", "flex", "items-center", 2, "font-weight", "600"], [1, "fa-solid", "fa-arrow-left", "text-xl", "pr-2", "pt-1", "cursor-pointer", "text-[var(--TEXT_COLOR_BLACK)]", 3, "click"], [1, "text-sm", "text-[#6F6C8F]", "mb-4", 2, "font-weight", "500"], [1, "w-full", 3, "formGroup"], [1, "formElement"], [1, "block", "text-sm", "font-semibold", "text-[var(--TEXT_COLOR_BLACK)]", "pb-2"], ["type", "text", "placeholder", "Enter your name", 1, "placeholder-[var(--FOOTER_PARA_TEXT_COLOR)]", "w-full", "px-3", "py-2", "rounded-lg", "border", "border-[var(--BORDER_TOP_COLOR)]", "focus:ring-2", "focus:ring-[var(--THEME_COLOR_RED)]", 3, "formControl"], [3, "hidden"], [1, "text-[var(--ERROR_TEXT_COLOR)]", "text-xs"], ["type", "text", "placeholder", "Enter your work email", 1, "placeholder-[var(--FOOTER_PARA_TEXT_COLOR)]", "w-full", "px-3", "py-2", "rounded-lg", "border", "border-[var(--BORDER_TOP_COLOR)]", "focus:ring-2", "focus:ring-[var(--THEME_COLOR_RED)]", 3, "formControl"], ["rows", "3", "placeholder", "Please describe the issue you\u2019re experiencing...", 1, "placeholder-[var(--FOOTER_PARA_TEXT_COLOR)]", "w-full", "px-3", "py-2", "rounded-lg", "border", "border-[var(--BORDER_TOP_COLOR)]", "focus:ring-2", "focus:ring-[var(--THEME_COLOR_RED)]", "resize-none", 3, "formControl"], ["type", "submit", 1, "w-full", "mb-2", "submitBtn", "bg-gradient-to-r", "from-[var(--THEME_COLOR_RED)]", "to-[var(--THEME_COLOR_RED)]", "text-[var(--THEME_COLOR_WHITE)]", "font-semibold", "hover:from-[var(--THEME_COLOR_RED)]", "hover:to-[var(--ACTION_BUTTON_HOVER_COLOR)]", "transition-all", "duration-200", "cursor-pointer", 2, "border-radius", "10px", "box-shadow", "0px 5px 2px var(--BOX_SHADOW_COLOR)", "padding", "3%", 3, "click", "disabled"], ["id", "LoginPosterContainer", 3, "ngStyle"], [1, "fade-out"], [1, "quote"], [1, "quote-text"], [1, "quote-author"]], template: function Support_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div")(4, "h2", 3)(5, "i", 4);
      \u0275\u0275listener("click", function Support_Template_i_click_5_listener() {
        return ctx.redirectToLogin();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275text(6, "Need Help? ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, " If you're having trouble signing in, you can reach out to your admin below. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "form", 6)(10, "div", 7)(11, "label", 8);
      \u0275\u0275text(12, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(13, "input", 9);
      \u0275\u0275elementStart(14, "div", 10)(15, "p", 11);
      \u0275\u0275text(16, " Valid name is required ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(17, "div", 7)(18, "label", 8);
      \u0275\u0275text(19, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275element(20, "input", 12);
      \u0275\u0275elementStart(21, "div", 10)(22, "p", 11);
      \u0275\u0275text(23, " Valid email is required ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(24, "div", 7)(25, "label", 8);
      \u0275\u0275text(26, "Issue Description");
      \u0275\u0275elementEnd();
      \u0275\u0275element(27, "textarea", 13);
      \u0275\u0275elementStart(28, "div", 10)(29, "p", 11);
      \u0275\u0275text(30, " Description is required ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "button", 14);
      \u0275\u0275listener("click", function Support_Template_button_click_31_listener() {
        return ctx.sendIssue();
      });
      \u0275\u0275text(32, " Send Message ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(33, "div", 15);
      \u0275\u0275element(34, "div", 16);
      \u0275\u0275elementStart(35, "div", 17)(36, "div", 18);
      \u0275\u0275text(37, "\u201CDon\u2019t aim for success if you want it; just do what you love and believe in, and it will come naturally.\u201D");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div", 19);
      \u0275\u0275text(39, "\u2014 David Frost");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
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
  }, dependencies: [CommonModule, NgStyle, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormControlDirective, FormGroupDirective], styles: ["\n\n#logo[_ngcontent-%COMP%] {\n  width: 45%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  padding: 0px 10%;\n}\n.formContainer[_ngcontent-%COMP%] {\n  position: relative;\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n  right: 30%;\n  padding-top: 2%;\n}\n.formElement[_ngcontent-%COMP%] {\n  margin-bottom: 5%;\n}\n.formElement[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  margin-bottom: -2%;\n}\n  input::placeholder, \n  textarea::placeholder {\n  color: #A0A3BD !important;\n}\n@media (min-width: 611px) and (max-width: 850px) {\n  #LoginContainer[_ngcontent-%COMP%] {\n    width: 65% !important;\n    left: 5% !important;\n  }\n}\n@media (max-width: 610.98px) {\n  #LoginContainer[_ngcontent-%COMP%] {\n    width: 70% !important;\n    left: 5% !important;\n  }\n}\n/*# sourceMappingURL=support.css.map */", "\n\n#LoginDiv[_ngcontent-%COMP%] {\n  height: 100vh;\n}\n#LoginContainer[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  left: 10%;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text[_ngcontent-%COMP%] {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #090350;\n}\n@media (min-width: 801px) and (max-width: 1228px) {\n  .quote[_ngcontent-%COMP%] {\n    top: 80%;\n  }\n}\n@media (min-width: 500px) and (max-width: 800.98px) {\n  .quote[_ngcontent-%COMP%] {\n    top: 70%;\n  }\n}\n/*# sourceMappingURL=auth-pages.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Support2, [{
    type: Component,
    args: [{ selector: "app-support", imports: [CommonModule, ReactiveFormsModule], standalone: true, template: `<div id="LoginDiv">\r
    <div id="LoginContainer">\r
        <div class="formContainer flex flex-col relative pb-4 w-full  px-10 rounded-md ">\r
            <div>\r
                <h2 class="text-3xl font-bold text-[var(--TEXT_COLOR_BLACK)]  flex items-center " style="font-weight: 600;">\r
                    <i class="fa-solid fa-arrow-left text-xl pr-2 pt-1 cursor-pointer text-[var(--TEXT_COLOR_BLACK)]" (click)="redirectToLogin()"></i>Need Help?\r
                </h2>\r
                <p class="text-sm text-[#6F6C8F] mb-4" style="font-weight: 500;">\r
                    If you're having trouble signing in, you can reach out to your admin below.\r
                </p>\r
                <form class="w-full" [formGroup]="issueForm">\r
                    <div class="formElement">\r
                        <label class="block text-sm font-semibold text-[var(--TEXT_COLOR_BLACK)] pb-2">Name</label>\r
                        <input\r
                        type="text"\r
                        [formControl]="name"\r
                        placeholder="Enter your name"\r
                        class="placeholder-[var(--FOOTER_PARA_TEXT_COLOR)] w-full px-3 py-2 rounded-lg border border-[var(--BORDER_TOP_COLOR)] focus:ring-2 focus:ring-[var(--THEME_COLOR_RED)]"\r
                        />\r
                        <div [hidden]="name.valid || name.untouched" >\r
                            <p class="text-[var(--ERROR_TEXT_COLOR)] text-xs" >\r
                                Valid name is required\r
                            </p>\r
                        </div>\r
                    </div>\r
                    <div class="formElement">\r
                        <label class="block text-sm font-semibold text-[var(--TEXT_COLOR_BLACK)] pb-2">Email</label>\r
                        <input\r
                        type="text"\r
                        [formControl]="email"\r
                        placeholder="Enter your work email"\r
                        class="placeholder-[var(--FOOTER_PARA_TEXT_COLOR)] w-full px-3 py-2 rounded-lg border border-[var(--BORDER_TOP_COLOR)] focus:ring-2 focus:ring-[var(--THEME_COLOR_RED)]"\r
                        />\r
                        <div [hidden]="email.valid || email.untouched" >\r
                            <p class="text-[var(--ERROR_TEXT_COLOR)] text-xs" >\r
                                Valid email is required\r
                            </p>\r
                        </div>\r
                    </div>\r
                    <div class="formElement">\r
                        <label class="block text-sm font-semibold text-[var(--TEXT_COLOR_BLACK)] pb-2">Issue Description</label>\r
                        <textarea\r
                            rows="3"\r
                            [formControl]="description"\r
                            placeholder="Please describe the issue you\u2019re experiencing..."\r
                            class="placeholder-[var(--FOOTER_PARA_TEXT_COLOR)] w-full px-3 py-2 rounded-lg border border-[var(--BORDER_TOP_COLOR)] focus:ring-2 focus:ring-[var(--THEME_COLOR_RED)] resize-none"\r
                            ></textarea>\r
                        <div [hidden]="description.valid || description.untouched" >\r
                            <p class="text-[var(--ERROR_TEXT_COLOR)] text-xs" >\r
                                Description is required\r
                            </p>\r
                        </div>\r
                    </div>\r
                    <button\r
                        [disabled]="!issueForm.valid"\r
                        (click)="sendIssue()"\r
                        type="submit"\r
                        class="w-full  mb-2 submitBtn\r
                         bg-gradient-to-r from-[var(--THEME_COLOR_RED)] to-[var(--THEME_COLOR_RED)] text-[var(--THEME_COLOR_WHITE)] font-semibold \r
                         hover:from-[var(--THEME_COLOR_RED)] hover:to-[var(--ACTION_BUTTON_HOVER_COLOR)] transition-all duration-200 cursor-pointer"\r
                        style="border-radius: 10px; box-shadow: 0px 5px 2px var(--BOX_SHADOW_COLOR); padding: 3%;"\r
                         >\r
                        Send Message\r
                    </button>\r
                </form>\r
            </div>\r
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
</div>`, styles: ["/* src/components/support/support.css */\n#logo {\n  width: 45%;\n  height: 10vh;\n  background-repeat: no-repeat;\n  background-size: contain;\n  position: relative;\n}\n#LoginContainer {\n  padding: 0px 10%;\n}\n.formContainer {\n  position: relative;\n  box-shadow: 0px 5px 10px var(--BOX_SHADOW_COLOR);\n  right: 30%;\n  padding-top: 2%;\n}\n.formElement {\n  margin-bottom: 5%;\n}\n.formElement label {\n  margin-bottom: -2%;\n}\n::ng-deep input::placeholder,\n::ng-deep textarea::placeholder {\n  color: #A0A3BD !important;\n}\n@media (min-width: 611px) and (max-width: 850px) {\n  #LoginContainer {\n    width: 65% !important;\n    left: 5% !important;\n  }\n}\n@media (max-width: 610.98px) {\n  #LoginContainer {\n    width: 70% !important;\n    left: 5% !important;\n  }\n}\n/*# sourceMappingURL=support.css.map */\n", "/* src/assets/css/auth-pages.css */\n#LoginDiv {\n  height: 100vh;\n}\n#LoginContainer {\n  display: flex;\n  position: relative;\n  left: 10%;\n  justify-content: center;\n  width: 50%;\n  height: 100%;\n  flex-direction: column;\n}\n#LoginPosterContainer {\n  position: fixed;\n  top: 0;\n  width: 50%;\n  height: 95vh;\n  display: flex;\n  background-repeat: no-repeat;\n  background-size: cover;\n  float: inline-end;\n  border-radius: 3%;\n  left: 48%;\n  margin: 1%;\n  padding: 0px 5%;\n}\n.fade-out {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 30%;\n  background:\n    linear-gradient(\n      to bottom,\n      rgba(255, 255, 255, 0) 0%,\n      rgba(255, 255, 255, 1) 100%);\n  pointer-events: none;\n}\n.quote {\n  position: relative;\n  width: 100%;\n  top: 85%;\n  left: 5%;\n}\n.quote-text {\n  width: 80%;\n  font-size: large;\n  color: #333;\n  margin-bottom: 10px;\n}\n.quote-author {\n  font-weight: 600;\n  color: #090350;\n}\n@media (min-width: 801px) and (max-width: 1228px) {\n  .quote {\n    top: 80%;\n  }\n}\n@media (min-width: 500px) and (max-width: 800.98px) {\n  .quote {\n    top: 70%;\n  }\n}\n/*# sourceMappingURL=auth-pages.css.map */\n"] }]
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
    loadComponent: () => import("./chunk-O3GKIPUM.js").then((m) => m.Dashboard),
    children: [
      { path: "", redirectTo: "/dashboard/home", pathMatch: "full" },
      {
        path: "home",
        loadComponent: () => import("./chunk-EK2LM6US.js").then((m) => m.Home)
      },
      {
        path: "employee",
        loadComponent: () => import("./chunk-NR2ARNSQ.js").then((m) => m.EmployeeManagement)
      },
      {
        path: "save",
        loadComponent: () => import("./chunk-H4CCV27X.js").then((m) => m.AddEmployee)
      },
      {
        path: "profile",
        loadComponent: () => import("./chunk-QYIMBGNG.js").then((m) => m.Profile)
      },
      {
        path: "admin",
        loadComponent: () => import("./chunk-YTGDELYM.js").then((m) => m.AdminManagement)
      },
      {
        path: "leave",
        loadComponent: () => import("./chunk-GV2RPPAA.js").then((m) => m.LeaveManagement)
      }
    ]
  },
  {
    path: "employee-dashboard",
    loadComponent: () => import("./chunk-M722MM5K.js").then((m) => m.EmployeeDashboard),
    children: [
      { path: "", redirectTo: "/employee-dashboard/home", pathMatch: "full" },
      {
        path: "home",
        loadComponent: () => import("./chunk-XKSQC5MA.js").then((m) => m.EmployeeHome)
      },
      {
        path: "leave",
        loadComponent: () => import("./chunk-CV76VR74.js").then((m) => m.LeaveTabs),
        children: [
          {
            path: "",
            redirectTo: "apply",
            pathMatch: "full"
          },
          {
            path: "apply",
            loadComponent: () => import("./chunk-BRRDPPJ3.js").then((m) => m.ApplyLeave)
          },
          {
            path: "pending",
            loadComponent: () => import("./chunk-6EJN6Q2B.js").then((m) => m.PendingLeave)
          },
          {
            path: "pending/:id",
            loadComponent: () => import("./chunk-M36F4I6K.js").then((m) => m.PendingLeaveDetail)
          },
          {
            path: "history",
            loadComponent: () => import("./chunk-BS5UYRZW.js").then((m) => m.HistoryLeave)
          },
          {
            path: "history/:id",
            loadComponent: () => import("./chunk-SEPPN3VN.js").then((m) => m.HistoryLeaveDetail)
          }
        ]
      },
      {
        path: "leave-balance",
        loadComponent: () => import("./chunk-WBLJB6KJ.js").then((m) => m.LeaveBalance)
      },
      {
        path: "team-leave",
        loadComponent: () => import("./chunk-NX6OHARA.js").then((m) => m.TeamOnLeave),
        children: [
          {
            path: "",
            redirectTo: "pending",
            pathMatch: "full"
          },
          {
            path: "pending",
            loadComponent: () => import("./chunk-7WUMXH7R.js").then((m) => m.TeamLeavePending)
          },
          {
            path: "history",
            loadComponent: () => import("./chunk-MCY3BQCZ.js").then((m) => m.TeamLeaveHistory)
          }
        ]
      }
    ]
  },
  { path: "support", component: Support2 },
  { path: "leave-type", component: LeaveTypes },
  { path: "leave-policy-config", component: LeavePolicyConfig },
  { path: "", redirectTo: "/login", pathMatch: "full" },
  { path: "Error", component: Error },
  { path: "**", component: Error }
];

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
    const isLoginRequest = req.url.includes("/auth/redirect/google");
    if ([400, 401].includes(err.status)) {
      if (!isLoginRequest) {
        toastr.error(err.error, "Error");
        authService.logout();
      }
    } else if ([500, 501, 503].includes(err.status)) {
      router.navigateByUrl("Error");
    }
    return throwError(() => err);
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
