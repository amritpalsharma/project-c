import { Component, HostListener, ViewChild, ElementRef, OnInit } from '@angular/core';
import { Inject, AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { AuthService } from '../../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { ThemeService } from '../../../services/theme.service';
import { environment } from '../../../../environments/environment';
import { ConfirmPasswordComponent } from '../SetPassword/confirmPassword.component';
import { MatDialog } from '@angular/material/dialog';
import { CommonDataService } from '../../../services/common-data.service';
import { ToastrService } from 'ngx-toastr';
import { SharedService } from '../../../services/shared.service';
declare var bootstrap: any; // Declare bootstrap
declare var google: any; // Declare google
import { WebPages } from '../../../services/webpages.service';
import { SocketService } from '../../../services/socket.service';
import { GlobalSettingsService } from '../../../services/global-settings.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TalentService } from '../../../services/talent.service';
import { DomainSlugService } from '../../../services/domain-slug.service';
import { MatSelectChange } from '@angular/material/select';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ssrDebug } from '../../../services/ssr-debug';
import { RecaptchaComponent } from 'ng-recaptcha';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @ViewChild('invalidCredMessage') invalidCredMessage!: ElementRef;
  @ViewChild('registerForm') registerForm!: NgForm;
  @ViewChild('registerCaptcha') registerCaptcha?: RecaptchaComponent;
  captchaKey: string = environment.captchaKey;
  registerCaptchaToken: string | null = null;
  showRegisterCaptchaError: boolean = false;
  isPageLoaded: boolean = false;
  //default language
  isHideClubSection: boolean = false;
  slug: string = 'en';
  isThisPlayer: string = 'en';
  lang_id: any = 1;
  isUserLoggedIn: boolean = false;
  showRequiredErrors: boolean = false;
  LoggedInUserDashboardLink: string = '';
  isNavbarExpanded = false;
  isDarkMode: boolean = true;
  activeIndex: number = 1; // Default active tab
  role: number = 4; // Initialize role to 4 (Player)
  username: string = '';
  password: string = '';
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  team_id: string = '';
  teamsArr: any = '';
  language: string = '1';
  newsletter: boolean = false;
  noClub: boolean = false;
  userDomain: string = '1';
  confirmPassword: string = '';
  privacyPolicy: boolean = false;
  loginButtonClicked: boolean = false;
  registerButtonClicked: boolean = false;
  isLoading: boolean = false;
  invalidCred: string = '';
  registerFormSubmitted: boolean = false;
  registerError: string = '';
  errorTxt: string = '';
  forgotPasswordEmail: string = '';
  forgotPasswordMessage: string = '';
  requiredMessage: string = '';
  lang: string = '';
  token: string = '';
  tokenVerified: boolean = false;
  languages: any = environment.langs;
  selectedClub: number | null = null;
  selectedCountry: string | number = ''; // or initialize with a default country ID
  selectedTeam: number | null = null;
  companyName: string = '';
  registerationErrorHtml: string = '';
  verifyToken: any = null;
  verifyTime: any = null;
  successMessage: string = '';
  requiredFieldsMessage: string = '';



  //this is get by the domain
  countries: Array<{ code: string; name: string, country_id: any }> = [];
  clubs: Array<{ id: number; club_name: string }> = [];
  langs: any = environment.langs;
  pleaseWait: string = '';
  registrationInProcess: string = '';
  successTxt: string = '';
  registrationFailed: string = '';
  Processing: string = '';
  EmailVerified: string = '';
  duplicateCreditionals: boolean = false;
  isShowErrors: boolean = false;
  duplicateCreditionalsError: any = '';

  firstNameRequired: string = '';
  lastNameRequired: string = '';
  usernameRequired: string = '';
  emailRequiredError: string = '';
  passwordRequiredError: string = '';
  passwordRulesError: string = '';
  confirmPasswordError: string = '';

  allLanguage = [];
  selectedLanguageId = null;
  //clubs
  // clubs = [
  //   { id: 1, name: 'Club A' },
  //   { id: 2, name: 'Club B' },
  //   { id: 3, name: 'Club C' },
  //   { id: 4, name: 'Club D' },
  //   { id: 5, name: 'Club E' },
  // ];

  teams = [
    { id: 1, name: 'Team Alpha' },
    { id: 2, name: 'Team Bravo' },
    { id: 3, name: 'Team Charlie' },
    { id: 4, name: 'Team Delta' },
    { id: 5, name: 'Team Echo' },
  ];
  countrie: any[] = [];

  // English Country Names
  countrie_en = [
    { name: 'Switzerland', slug: "ch", id: 1, flag: "Switzerland.svg", url: 'https://www.socceryou.ch' },
    { name: 'Germany', slug: 'de', id: 2, flag: 'Germany.svg', url: 'https://www.socceryou.de' },
    { name: 'Italy', slug: 'it', id: 3, flag: 'Italy.svg', url: 'https://www.socceryou.it' },
    { name: 'France', slug: 'fr', id: 4, flag: 'France.svg', url: 'https://www.socceryou.fr' },
    { name: 'England', slug: 'en', id: 5, flag: 'England.svg', url: 'https://www.socceryou.co.uk' },
    { name: 'Spain', slug: 'es', id: 6, flag: 'Spain.svg', url: 'https://www.socceryou.es' },
    { name: 'Portugal', slug: 'pt', id: 7, flag: 'Portugal.svg', url: 'https://www.socceryou.pt' },
    { name: 'Belgium', slug: "be", id: 8, flag: "Belgium.svg", url: 'https://www.socceryou.be' },
    { name: 'Denmark', slug: 'dk', id: 9, flag: 'Denmark.svg', url: 'https://www.socceryou.dk' },
    { name: 'Sweden', slug: 'se', id: 10, flag: 'Sweden-sweden.svg', url: 'https://www.socceryou.se' },
    { name: 'Austria', slug: 'at', id: 11, flag: 'Austria.svg', url: 'https://www.socceryou.at' },
    { name: 'Kosovo', slug: 'org', id: 12, flag: 'Kosovo.svg', url: 'https://www.socceryou.org' },
    { name: 'Albanien', slug: 'al', id: 13, flag: 'Albanien.svg', url: 'https://www.socceryou.al' },
  ];

  // German Country Names
  countrie_de = [
    { name: 'Schweiz', slug: "ch", id: 1, flag: "Switzerland.svg", url: 'https://www.socceryou.ch' },
    { name: 'Deutschland', slug: 'de', id: 2, flag: 'Germany.svg', url: 'https://www.socceryou.de' },
    { name: 'Italien', slug: 'it', id: 3, flag: 'Italy.svg', url: 'https://www.socceryou.it' },
    { name: 'Frankreich', slug: 'fr', id: 4, flag: 'France.svg', url: 'https://www.socceryou.fr' },
    { name: 'England', slug: 'en', id: 5, flag: 'England.svg', url: 'https://www.socceryou.co.uk' },
    { name: 'Spanien', slug: 'es', id: 6, flag: 'Spain.svg', url: 'https://www.socceryou.es' },
    { name: 'Portugal', slug: 'pt', id: 7, flag: 'Portugal.svg', url: 'https://www.socceryou.pt' },
    { name: 'Belgien', slug: "be", id: 8, flag: "Belgium.svg", url: 'https://www.socceryou.be' },
    { name: 'Dänemark', slug: 'dk', id: 9, flag: 'Denmark.svg', url: 'https://www.socceryou.dk' },
    { name: 'Schweden', slug: 'se', id: 10, flag: 'Sweden-sweden.svg', url: 'https://www.socceryou.se' },
    { name: 'Österreich', slug: 'at', id: 11, flag: 'Austria.svg', url: 'https://www.socceryou.at' },
    { name: 'Kosovo', slug: 'org', id: 12, flag: 'Kosovo.svg', url: 'https://www.socceryou.org' },
    { name: 'Albanien', slug: 'al', id: 13, flag: 'Albanien.svg', url: 'https://www.socceryou.al' },
  ];

  // Italian Country Names
  countrie_it = [
    { name: 'Svizzera', slug: "ch", id: 1, flag: "Switzerland.svg", url: 'https://www.socceryou.ch' },
    { name: 'Germania', slug: 'de', id: 2, flag: 'Germany.svg', url: 'https://www.socceryou.de' },
    { name: 'Italia', slug: 'it', id: 3, flag: 'Italy.svg', url: 'https://www.socceryou.it' },
    { name: 'Francia', slug: 'fr', id: 4, flag: 'France.svg', url: 'https://www.socceryou.fr' },
    { name: 'Inghilterra', slug: 'en', id: 5, flag: 'England.svg', url: 'https://www.socceryou.co.uk' },
    { name: 'Spagna', slug: 'es', id: 6, flag: 'Spain.svg', url: 'https://www.socceryou.es' },
    { name: 'Portogallo', slug: 'pt', id: 7, flag: 'Portugal.svg', url: 'https://www.socceryou.pt' },
    { name: 'Belgio', slug: "be", id: 8, flag: "Belgium.svg", url: 'https://www.socceryou.be' },
    { name: 'Danimarca', slug: 'dk', id: 9, flag: 'Denmark.svg', url: 'https://www.socceryou.dk' },
    { name: 'Svezia', slug: 'se', id: 10, flag: 'Sweden-sweden.svg', url: 'https://www.socceryou.se' },
    { name: 'Austria', slug: 'at', id: 11, flag: 'Austria.svg', url: 'https://www.socceryou.at' },
    { name: 'Kosovo', slug: 'org', id: 12, flag: 'Kosovo.svg', url: 'https://www.socceryou.org' },
    { name: 'Albania', slug: 'al', id: 13, flag: 'Albanien.svg', url: 'https://www.socceryou.al' },
  ];

  // French Country Names
  countrie_fr = [
    { name: 'Suisse', slug: "ch", id: 1, flag: "Switzerland.svg", url: 'https://www.socceryou.ch' },
    { name: 'Allemagne', slug: 'de', id: 2, flag: 'Germany.svg', url: 'https://www.socceryou.de' },
    { name: 'Italie', slug: 'it', id: 3, flag: 'Italy.svg', url: 'https://www.socceryou.it' },
    { name: 'France', slug: 'fr', id: 4, flag: 'France.svg', url: 'https://www.socceryou.fr' },
    { name: 'Angleterre', slug: 'en', id: 5, flag: 'England.svg', url: 'https://www.socceryou.co.uk' },
    { name: 'Suède', slug: 'es', id: 6, flag: 'Spain.svg', url: 'https://www.socceryou.es' },
    { name: 'Portugal', slug: 'pt', id: 7, flag: 'Portugal.svg', url: 'https://www.socceryou.pt' },
    { name: 'Belgique', slug: "be", id: 8, flag: "Belgium.svg", url: 'https://www.socceryou.be' },
    { name: 'Danemark', slug: 'dk', id: 9, flag: 'Denmark.svg', url: 'https://www.socceryou.dk' },
    { name: 'Suède', slug: 'se', id: 10, flag: 'Sweden-sweden.svg', url: 'https://www.socceryou.se' },
    { name: 'Autriche', slug: 'at', id: 11, flag: 'Austria.svg', url: 'https://www.socceryou.at' },
    { name: 'Kosovo', slug: 'org', id: 12, flag: 'Kosovo.svg', url: 'https://www.socceryou.org' },
    { name: 'Albanie', slug: 'al', id: 13, flag: 'Albanien.svg', url: 'https://www.socceryou.al' },
  ];

  // Spanish Country Names
  countrie_es = [
    { name: 'Suiza', slug: "ch", id: 1, flag: "Switzerland.svg", url: 'https://www.socceryou.ch' },
    { name: 'Alemania', slug: 'de', id: 2, flag: 'Germany.svg', url: 'https://www.socceryou.de' },
    { name: 'Italia', slug: 'it', id: 3, flag: 'Italy.svg', url: 'https://www.socceryou.it' },
    { name: 'Francia', slug: 'fr', id: 4, flag: 'France.svg', url: 'https://www.socceryou.fr' },
    { name: 'Inglaterra', slug: 'en', id: 5, flag: 'England.svg', url: 'https://www.socceryou.co.uk' },
    { name: 'España', slug: 'es', id: 6, flag: 'Spain.svg', url: 'https://www.socceryou.es' },
    { name: 'Portugal', slug: 'pt', id: 7, flag: 'Portugal.svg', url: 'https://www.socceryou.pt' },
    { name: 'Bélgica', slug: "be", id: 8, flag: "Belgium.svg", url: 'https://www.socceryou.be' },
    { name: 'Dinamarca', slug: 'dk', id: 9, flag: 'Denmark.svg', url: 'https://www.socceryou.dk' },
    { name: 'Suecia', slug: 'se', id: 10, flag: 'Sweden-sweden.svg', url: 'https://www.socceryou.se' },
    { name: 'Austria', slug: 'at', id: 11, flag: 'Austria.svg', url: 'https://www.socceryou.at' },
    { name: 'Kosovo', slug: 'org', id: 12, flag: 'Kosovo.svg', url: 'https://www.socceryou.org' },
    { name: 'Albania', slug: 'al', id: 13, flag: 'Albanien.svg', url: 'https://www.socceryou.al' },
  ];

  // Portuguese Country Names
  countrie_pt = [
    { name: 'Suíça', slug: "ch", id: 1, flag: "Switzerland.svg", url: 'https://www.socceryou.ch' },
    { name: 'Alemanha', slug: 'de', id: 2, flag: 'Germany.svg', url: 'https://www.socceryou.de' },
    { name: 'Itália', slug: 'it', id: 3, flag: 'Italy.svg', url: 'https://www.socceryou.it' },
    { name: 'França', slug: 'fr', id: 4, flag: 'France.svg', url: 'https://www.socceryou.fr' },
    { name: 'Inglaterra', slug: 'en', id: 5, flag: 'England.svg', url: 'https://www.socceryou.co.uk' },
    { name: 'Espanha', slug: 'es', id: 6, flag: 'Spain.svg', url: 'https://www.socceryou.es' },
    { name: 'Portugal', slug: 'pt', id: 7, flag: 'Portugal.svg', url: 'https://www.socceryou.pt' },
    { name: 'Bélgica', slug: "be", id: 8, flag: "Belgium.svg", url: 'https://www.socceryou.be' },
    { name: 'Dinamarca', slug: 'dk', id: 9, flag: 'Denmark.svg', url: 'https://www.socceryou.dk' },
    { name: 'Suécia', slug: 'se', id: 10, flag: 'Sweden-sweden.svg', url: 'https://www.socceryou.se' },
    { name: 'Áustria', slug: 'at', id: 11, flag: 'Austria.svg', url: 'https://www.socceryou.at' },
    { name: 'Kosovo', slug: 'org', id: 12, flag: 'Kosovo.svg', url: 'https://www.socceryou.org' },
    { name: 'Albânia', slug: 'al', id: 13, flag: 'Albanien.svg', url: 'https://www.socceryou.al' },
  ];


  // Danish Country Names
  countrie_dk = [
    { name: 'Schweiz', slug: "ch", id: 1, flag: "Switzerland.svg", url: 'https://www.socceryou.ch' },
    { name: 'Tyskland', slug: 'de', id: 2, flag: 'Germany.svg', url: 'https://www.socceryou.de' },
    { name: 'Italien', slug: 'it', id: 3, flag: 'Italy.svg', url: 'https://www.socceryou.it' },
    { name: 'Frankrig', slug: 'fr', id: 4, flag: 'France.svg', url: 'https://www.socceryou.fr' },
    { name: 'England', slug: 'en', id: 5, flag: 'England.svg', url: 'https://www.socceryou.co.uk' },
    { name: 'Spanien', slug: 'es', id: 6, flag: 'Spain.svg', url: 'https://www.socceryou.es' },
    { name: 'Portugal', slug: 'pt', id: 7, flag: 'Portugal.svg', url: 'https://www.socceryou.pt' },
    { name: 'Belgien', slug: "be", id: 8, flag: "Belgium.svg", url: 'https://www.socceryou.be' },
    { name: 'Danmark', slug: 'dk', id: 9, flag: 'Denmark.svg', url: 'https://www.socceryou.dk' },
    { name: 'Sverige', slug: 'se', id: 10, flag: 'Sweden-sweden.svg', url: 'https://www.socceryou.se' },
    { name: 'Østrig', slug: 'at', id: 11, flag: 'Austria.svg', url: 'https://www.socceryou.at' },
    { name: 'Kosovo', slug: 'org', id: 12, flag: 'Kosovo.svg', url: 'https://www.socceryou.org' },
    { name: 'Albanië', slug: 'al', id: 13, flag: 'Albanien.svg', url: 'https://www.socceryou.al' },
  ];

  // Swedish Country Names
  countrie_se = [
    { name: 'Schweiz', slug: "ch", id: 1, flag: "Switzerland.svg", url: 'https://www.socceryou.ch' },
    { name: 'Tyskland', slug: 'de', id: 2, flag: 'Germany.svg', url: 'https://www.socceryou.de' },
    { name: 'Italien', slug: 'it', id: 3, flag: 'Italy.svg', url: 'https://www.socceryou.it' },
    { name: 'Frankrike', slug: 'fr', id: 4, flag: 'France.svg', url: 'https://www.socceryou.fr' },
    { name: 'England', slug: 'en', id: 5, flag: 'England.svg', url: 'https://www.socceryou.co.uk' },
    { name: 'Spanien', slug: 'es', id: 6, flag: 'Spain.svg', url: 'https://www.socceryou.es' },
    { name: 'Portugal', slug: 'pt', id: 7, flag: 'Portugal.svg', url: 'https://www.socceryou.pt' },
    { name: 'Belgien', slug: "be", id: 8, flag: "Belgium.svg", url: 'https://www.socceryou.be' },
    { name: 'Danmark', slug: 'dk', id: 9, flag: 'Denmark.svg', url: 'https://www.socceryou.dk' },
    { name: 'Sverige', slug: 'se', id: 10, flag: 'Sweden-sweden.svg', url: 'https://www.socceryou.se' },
    { name: 'Österrike', slug: 'at', id: 11, flag: 'Austria.svg', url: 'https://www.socceryou.at' },
    { name: 'Kosovo', slug: 'org', id: 12, flag: 'Kosovo.svg', url: 'https://www.socceryou.org' },
    { name: 'Albanien', slug: 'al', id: 13, flag: 'Albanien.svg', url: 'https://www.socceryou.al' },
  ];


  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: { items: 1 },
      400: { items: 2 },
      740: { items: 3 },
      940: { items: 6 }
    },
    nav: true
  };


  isViewPassword = false;
  isViewPassword1 = false;
  isViewPassword2 = false;

  // headerRoutes: string[] = ['/contact', '/terms', '/imprint', '/player-list', '/news', '/privacy', '/news/:slug'];
  // 
  headerRoutes: string[] = ['/contact',
    '/kontakt',
    '/kontakt',
    '/contacto',
    '/contato',
    '/contatto',

    '/terms-conditions',
    '/agb',
    '/conditions-generales',
    '/terminos-condiciones',
    '/termos-e-condicoees',
    '/vilkaer-og-betingelser',
    '/allmaenna-villkor',
    '/termini-condizioni',
    '/imprint',
    '/impressum',
    '/mentions-legales',
    '/aviso-legal',
    '/mentions-legales',
    '/impronta',

    '/explore',
    '/news',
    '/news/:slug',
    '/privacy',
    '/datenschutz',
    '/politique-de-confidentialite',
    '/politica-de-privacidad',
    '/política-de-privacidade',
    '/privatlivspolitik',
    '/integritetspolicy',
    '/politique-de-confidentialite',
    '/politica-sulla-privacy'];
  currentRoute: string = '';


  // Dynamic Routes For Footer
  privacySlug: string = '';
  pricing: string = '';
  faq: string = '';
  talent: string = '';
  clubAndScout: string = '';
  about: string = '';
  imprint: string = '';
  terms: string = '';
  contact: string = '';
  gender: string = 'm';

  nationFilterCtrl: FormControl = new FormControl('');
  clubFilterCtrl: FormControl = new FormControl('');
  displayedCountries: any = [];
  displayedClubs: any = [];

  clubSearching = new FormControl('');
  constructor(
    private sharedservice: SharedService,
    private themeService: ThemeService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private translateService: TranslateService,
    public dialog: MatDialog,
    private commonDataService: CommonDataService,
    private http: HttpClient,
    private toastr: ToastrService,
    private webpage: WebPages,
    private socketService: SocketService,
    private globalSettings: GlobalSettingsService,
    private sanitizer: DomSanitizer,
    private talentService: TalentService,
    public domainSlugService: DomainSlugService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {

      ssrDebug(this.platformId, 'HeaderComponent');
    this.privacySlug = this.domainSlugService.getRouteSlug('privacy');
    this.pricing = this.domainSlugService.getRouteSlug('pricing');
    this.faq = this.domainSlugService.getRouteSlug('faq');
    this.talent = this.domainSlugService.getRouteSlug('talent');
    this.clubAndScout = this.domainSlugService.getRouteSlug('clubAndScout');
    this.about = this.domainSlugService.getRouteSlug('about');
    this.imprint = this.domainSlugService.getRouteSlug('imprint');
    this.terms = this.domainSlugService.getRouteSlug('terms');
    this.contact = this.domainSlugService.getRouteSlug('contact');
    this.language = translateService.currentLang || 'en';  // Get current language
    this.loadCountries();  // Load countries based on selected language
    translateService.onLangChange.subscribe(() => {
      this.language = translateService.currentLang;
      this.loadCountries();
      this.loadToasterMsg();
    });

    this.router.events.subscribe(() => {
      this.currentRoute = this.router.url; // Update current route
    });
    let themeFirst = this.themeService.getTheme();
    if (themeFirst !== undefined && themeFirst !== null && themeFirst !== '') {
      // console.log("Theme is valid and not empty.");
      // Perform your logic here
      // set dark theme as first time
      // this.themeService.setDarkTheme(true);
    }
  }

  isActiveRoute(): boolean {
    if (this.currentRoute.includes('/news/')) {
      // For News Detail Page
      return true;
    }
    return this.headerRoutes.includes(this.currentRoute);
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    this.isPageLoaded = true;
  }
  loadCountries() {
    if (this.language === 'en') {
      this.countrie = this.countrie_en;
    } else if (this.language === 'de') {
      this.countrie = this.countrie_de;
    } else if (this.language === 'it') {
      this.countrie = this.countrie_it;
    } else if (this.language === 'fr') {
      this.countrie = this.countrie_fr;
    } else if (this.language === 'es') {
      this.countrie = this.countrie_es;
    } else if (this.language === 'pt') {
      this.countrie = this.countrie_pt;
    } else if (this.language === 'dk') {
      this.countrie = this.countrie_dk;
    } else if (this.language === 'se') {
      this.countrie = this.countrie_se;
    }
    this.displayedCountries = this.countrie;
  }

  isScrolled = false;
  serverBusy = false;
  isEmailError = false;
  isPasswordError = false;
  @HostListener('window:scroll', [])

  onWindowScroll() {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled = window.scrollY > 50; // Adjust the scroll value as needed
    }
  }
  searchedClubsPlayer: any = [];
  ngOnInit(): void {
    this.loadToasterMsg();
    if (isPlatformBrowser(this.platformId)) {
      this.route.queryParams.subscribe(params => {
        this.token = params['token'] || '';
        this.verifyTime = params['time'];
        if (this.token && !this.verifyTime) {
          this.toastr.info(this.Processing, this.pleaseWait);

          this.authService.magicLogin(this.token).subscribe(
            response => {
              if (response.status && response.data) {
                const token = response.data.token;
                const userData = response.data.user;
                const userRole = userData.role;

                localStorage.setItem('authToken', token);
                localStorage.setItem('userRole', userRole);
                localStorage.setItem('userData', JSON.stringify(userData));
                this.tokenVerified = true;
                this.openModal();

              } else {
                this.tokenVerified = false;
                this.router.navigate(['/expired-link']);
              }
            },
            error => {
              console.error('Error verifying token:', error);
              this.tokenVerified = false;
              this.router.navigate(['/expired-link']);
            }
          );
        }

        this.verifyToken = params['token'];
        this.verifyTime = params['time'];

        setTimeout(() => {
          if (this.verifyToken && this.verifyTime) {
            this.toastr.info(this.Processing, this.pleaseWait);

            this.authService.verifyEmail(this.verifyToken, this.verifyTime).subscribe(
              response => {
                if (response.status) {
                  // this.toastr.clear();
                  if (response.message != '') {
                    this.toastr.success(this.emailVerifiedSuccessfully, this.EmailVerified);
                  } else {
                    this.toastr.success('Email is verified. You can login now...', this.EmailVerified);
                  }

                  const loginModal = new bootstrap.Modal(document.getElementById('exampleModal-login'));
                  loginModal.show();

                } else {
                  this.toastr.clear();

                  this.router.navigate(['/expired-link']);
                }
              },
              error => {
                this.toastr.clear();

                this.router.navigate(['/expired-link']);
              }
            );
          }
        }, 1000);


      });
      this.isUserLoggedIn = this.authService.isLoggedIn();
      this.LoggedInUserDashboardLink = this.authService.getDashboardLink();
      // Ensure language is set to 'en' if it's not already in localStorage
      this.lang = this.globalSettings.getLanguage(); // Default to 'en' if no language is set
      if (typeof localStorage !== 'undefined') {
        if (localStorage.getItem('lang') != null || localStorage.getItem('lang') != undefined) {
          this.slug = '' + localStorage.getItem('lang');
          // console.warn('Selected Lang in LocalStoroage ' + localStorage.getItem('lang'));
        } else {
          // console.warn('No Selected Lang in LocalStoroage');
          this.slug = this.lang;
        }
        document.body.classList.add(this.slug);

        this.lang_id = this.globalSettings.getLanguageId();
        if (localStorage.getItem('lang_id') == '' || localStorage.getItem('lang_id') == null) {
          localStorage.setItem('lang_id', this.lang_id);
        }
        if (this.lang_id == null) {
          this.lang_id = environment.targetDomain.default_lang;
          localStorage.setItem('lang_id', this.lang_id); // Store default language in localStorage
        }
      }

      // Apply dark mode from localStorage
      this.themeService.isDarkTheme.subscribe((isDarkTheme: boolean) => {
        this.isDarkMode = isDarkTheme;
      });
      // this.applyTheme();

      // Initialize Google Sign-In if available
      if (typeof google !== 'undefined' && google.accounts) {
        //  this.initializeGoogleSignIn();
      }
      if (typeof localStorage !== 'undefined') {
        let isFrontendDarkMode = localStorage.getItem('theme');
        if (isFrontendDarkMode != '' && isFrontendDarkMode == 'dark') {
          this.isDarkMode = true;
        }  
      }
      this.getAllCountries();
      // this.getAllClubs();
      this.getAllLanguage();
      // console.log('Header Last updated language localstorage ' + localStorage.getItem('lang'));


      this.clubSearching.valueChanges.subscribe(() => {
        const search = this.clubSearching.value?.toLowerCase() || '';
        this.searchedClubsPlayer = this.displayedClubs.filter(
          (club: any) => club.club_name.toLowerCase().includes(search)
        );
      });


      // alert(this.router.url)
      if (this.router.url === '/login') {
        let modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('exampleModal-login'));
        // let modal = bootstrap.Modal.getInstance(document.getElementById('exampleModal-login'));
        // console.info('modalmodal', modal)
        if (modal) {
          setTimeout(() => {
            modal.show();
          }, 3000);
        }
      }
    }
  }


  setActive(index: number): void {
    this.activeIndex = index; // Set the active index
    this.role = index === 1 ? 4 : index === 2 ? 2 : 3; // Update role based on activeIndex
    if (this.role == 4 || this.role == 2) {
      this.clubs = [];
    }
    if (this.role == 4) {
      this.isThisPlayer = 'player';
    } else {
      this.isThisPlayer = 'd-none';
    }

  }

  toggleNavbar() {
    this.isNavbarExpanded = !this.isNavbarExpanded;
    if (typeof document === 'undefined') {
      return;
    }
    if (isPlatformBrowser(this.platformId)) {
      document.body.classList.toggle('navbar-expanded', this.isNavbarExpanded);
      document.body.classList.toggle('body-overflow', this.isNavbarExpanded);
    }
  }

  toggleTheme(event: any) {
    this.themeService.setDarkTheme(event.target.checked);
    this.globalSettings.callIndexComponentFunction();
  }

  applyTheme() {
    if (typeof document === 'undefined') {
      return;
    }
    if (isPlatformBrowser(this.platformId)) {
      document.body.classList.toggle('dark-mode', this.isDarkMode);
    }
  }

  ChangeLang(newSlug: string, lang_id: any, event: Event): void {
    if (isPlatformBrowser(this.platformId)) {
      this.translateService.use(newSlug);  // Switch translation language
      // console.log('working', newSlug);
      this.slug = newSlug;  // Update the slug to the selected language
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('lang', newSlug);
        localStorage.setItem('lang_id', lang_id);
      }

      event.preventDefault(); // Prevent default action (e.g., preventing link navigation)
      this.selectedLanguageId = lang_id;
      // Retrieve the selected language code from localStorage
      const selectedLanguageSlug = newSlug;
      // Find the corresponding language ID from the langs array
      const selectedLanguageObj = this.langs.find(
        (lang: any) => lang.slug === selectedLanguageSlug
      );
      this.webpage.updateData(lang_id);
      // console.log('selectedLanguageId', lang_id);
      this.sharedservice.updateData({
        action: 'updatedLang',
        id: lang_id
      });
      this.sharedservice.data$.subscribe((data: any) => {
        if (data.action == 'updatedLang') {
          this.lang_id = data.id;
          this.getAllCountries();
          // this.getAllClubs();
          this.getAllLanguage();
        }
      });
      this.getContentForLanguage(this.lang);
      this.globalSettings.callIndexComponentFunction();
      // Define the array of classes to remove
      const MyClassesArray = ['en', 'de', 'it', 'fr', 'es', 'pt', 'da', 'sv'];  // Example array, adjust it as needed
      // Get the body element
      const body = document.getElementsByTagName('body')[0];
      // Remove all classes that are in the MyClassesArray
      Array.from(body.classList).forEach(className => {
        if (MyClassesArray.includes(className)) {
          body.classList.remove(className);
        }
      });
      // Add the new class
      body.classList.add(selectedLanguageSlug);
    }
  }

  getContentForLanguage(lang: string): void {
    let currentLang = '2';
    if (typeof localStorage !== 'undefined') {
      currentLang = localStorage.getItem('lang_id') + '';
    }

    const apiUrl = `${environment.apiUrl}get-languages/${currentLang}`;  // Use the API URL from the environment file
    this.http.get(apiUrl).subscribe({
      next: (response: any) => {
        // Handle the API response based on the selected language
        console.log(response);
        // You can update the UI or internal state with the response data
      },
      error: (error) => {
        console.error('Error fetching language content', error);
      }
    });
  }


  login() {
    if (isPlatformBrowser(this.platformId)) {
      this.loginButtonClicked = true;
      this.isLoading = true;

      // isEmailError = false;
      // isPasswordError = false;
      if (!this.email) {
        this.isEmailError = true;
        this.isLoading = false;
      } else {
        this.isEmailError = false;
      }

      if (!this.password) {
        this.isPasswordError = true;
        this.isLoading = false;
      } else {
        this.isPasswordError = false;
      }

      if (!this.email || !this.password) {
        console.error('Please fill in all required fields.');
        this.isLoading = false;
        return;
      }

      let selectedLanguage = String(environment.targetDomain?.default_lang);

      const domain = environment.targetDomain?.domain || this.globalSettings.getdomainId();
      if (typeof localStorage !== 'undefined') {
        selectedLanguage = localStorage.getItem('lang') + '' || environment.targetDomain?.default_lang + '';


        let localStorageLang = localStorage.getItem('lang_id');
        if (localStorageLang != '' && localStorageLang != undefined) {
          selectedLanguage = localStorageLang;
        }
      }


      const loginData = {
        email: this.email,
        password: this.password,
        lang: selectedLanguage,
        domain: domain,
        user_domain: this.globalSettings.getdomainId()
        // user_domain:8
      };

      this.authService.login(loginData).subscribe(
        response => {
          if (response.status === false) {
            this.invalidCred = response.message;
            if (response.message != '' && response.message != undefined) {
              this.toastr.error(response.message);
            }
            else if (response.data.error != '' && response.data.error != undefined) {
              this.toastr.error(response.data.error);
            }

            this.showInvalidCredMessage();
            this.isLoading = false;
          } else {
            const token = response.data.token;
            const userData = response.data.user_data;

            let langId = '1';
            console.log("socket connected with user: ", response.data.user_data.id)
            if (typeof localStorage !== 'undefined') {
              langId = localStorage.getItem("lang_id") + '';
            }
            // code by  amrit
            const userRole = userData.role;
            let navigationRoute = '';
            switch (userRole) {
              case "1":
                navigationRoute = '/admin/dashboard';
                break;
              case "2":
                navigationRoute = '/club/dashboard';
                break;
              case "3":
                navigationRoute = '/scout/dashboard';
                break;
              case "4":
                navigationRoute = '/talent/dashboard';
                break;
              case "5":
                navigationRoute = '/admin/dashboard';
                break;
              case "6":
                navigationRoute = '/club/dashboard';
                break;
              case "7":
                navigationRoute = '/scout/dashboard';
                break;
              default:
                navigationRoute = '';
                break;
            }

            let modal = bootstrap.Modal.getInstance(document.getElementById('exampleModal-login'));
            if (modal) {
              modal.hide();
            }

            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('authToken', token);
              localStorage.setItem('userRole', userRole);
              localStorage.setItem('userData', JSON.stringify(userData));
            }

            // console.info('navigationRoute',navigationRoute)
            this.router.navigate([navigationRoute]).then(() => {
              // Delay non-essential operations (WebSocket, etc.)
              setTimeout(() => {
                this.socketService.connectUser({ userId: response.data.user_data.id, langId });
              }, 0);
            });

            this.isLoading = false;
            // this.router.navigate([navigationRoute]);
          }
        },
        error => {
          this.isLoading = false;
          console.error('An error occurred while logging in:', error);
        }
      );
    }
  }

  private showInvalidCredMessage() {
    if (this.invalidCredMessage) {
      this.invalidCredMessage.nativeElement.style.display = 'block';
    }
  }

  validateEmail() {
    if (!this.email) {
      // this.forgotPasswordMessage = 'Email is required';
      this.successMessage = '';
      return;
    }

    if (this.isEmailValid(this.email)) {
      this.forgotPasswordMessage = '';
      this.successMessage = 'Email is correct';
    } else {
      this.forgotPasswordMessage = 'Please enter a valid email';
      this.successMessage = '';
    }
  }

  isEmailValid(email: string): boolean {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  }

  /**
   * Returns true when the registration fields are valid, otherwise the error message to show.
   */
  isValidated(): true | string {
    // Names: letters of any language (Müller, Zoë, Çelik), spaces, hyphens, apostrophes, dots
    const nameRe = /^[\p{L}\p{M}][\p{L}\p{M}\s'’.-]{1,49}$/u;
    const firstNameValid = nameRe.test((this.firstName || '').trim());
    const lastNameValid = nameRe.test((this.lastName || '').trim());
    // const usernameValid = /^[a-zA-Z0-9._-]{3,20}$/.test(this.username);
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test((this.email || '').trim());
    // Password: 8-64 characters with a lowercase and an uppercase letter, a digit and any special character
    const pwd = this.password || '';
    const passwordValid = pwd.length >= 8 && pwd.length <= 64
      && /\p{Ll}/u.test(pwd) && /\p{Lu}/u.test(pwd) && /\d/.test(pwd) && /[^\p{L}\p{N}]/u.test(pwd);
    const confirmPasswordValid = this.password === this.confirmPassword;

    if (!firstNameValid) return this.firstNameRequired;
    if (!lastNameValid) return this.lastNameRequired;
    // if (!usernameValid) return this.usernameRequired;
    if (!emailValid) return this.emailRequiredError;
    if (!pwd) return this.passwordRequiredError;
    if (!passwordValid) return this.passwordRulesError || this.passwordRequiredError;
    if (!confirmPasswordValid) return this.confirmPasswordError;

    return true;
  }

  onNoClubChange(value: boolean) {
    // alert(value); // true if checked, false if unchecked
    this.isHideClubSection = value;
  }

  onRegisterCaptchaResolved(token: string | null): void {
    this.registerCaptchaToken = token;
    this.showRegisterCaptchaError = !token;
  }

  private resetRegisterCaptcha(): void {
    this.registerCaptchaToken = null;
    this.registerCaptcha?.reset();
  }

  register() {
    if (typeof window === 'undefined') {
      return;
    }
    if (!this.registerCaptchaToken) {
      this.showRegisterCaptchaError = true;
      this.toastr.warning(this.translateService.instant('fillCaptcha'), this.errorTxt);
      return;
    }
    this.showRegisterCaptchaError = false;
    // this.isFormValid();
    this.registerButtonClicked = true;
    // console.log(this.role);
    if (this.role === 4) {
      if (this.isHideClubSection === true) {

      } else {
        if (!this.selectedClub) {
          console.info('selectedClub Empty ', this.selectedClub)
          this.toastr.warning(this.requiredFieldsMessage, this.errorTxt);
          return;
        } else if (!this.team_id) {
          console.info('team_id Empty ', this.team_id)
          this.toastr.warning(this.requiredFieldsMessage, this.errorTxt);
          return;
        }
      }
    }
    if (this.role === 2) {
      if (!this.selectedCountry) {
        console.info('selectedClub Empty ', this.selectedCountry)
        this.toastr.warning(this.requiredFieldsMessage, this.errorTxt);
        return;
      } else if (!this.selectedClub) {
        console.info('team_id Empty ', this.selectedClub)
        this.toastr.warning(this.requiredFieldsMessage, this.errorTxt);
        return;
      }
    }

    this.serverBusy = true;
    this.registerFormSubmitted = true;
    this.showRequiredErrors = true;

    if (!this.isFormValid()) {
      this.serverBusy = false;
      console.info('isFormValid Empty ', this.isFormValid())
      this.toastr.warning(this.requiredFieldsMessage, this.errorTxt);
      return;
    } else {
      this.duplicateCreditionals = false;
    }

    // isValidated() returns true when the form is valid, else the message to show.
    // (Before, this was inverted: valid forms were blocked with "FEHLER / true".)
    const validation = this.isValidated();
    if (validation !== true) {
      this.isShowErrors = false;
      this.serverBusy = false;
      this.toastr.error(validation, this.errorTxt);
      return;
    } else {
      this.isShowErrors = true;
    }

    // const selectedLanguage = localStorage.getItem('lang') || '';
    const domain = this.globalSettings.getdomainExtension();
    this.userDomain = '' + this.globalSettings.getdomainId();
    // const domain = ;

    // Retrieve the selected language code from localStorage
    let selectedLanguageSlug = '';
    if (typeof localStorage !== 'undefined') {
      selectedLanguageSlug = localStorage.getItem('lang') + '';
    }

    // Find the corresponding language ID from the langs array
    const selectedLanguageObj = this.languages.find(
      (lang: any) => lang.slug === selectedLanguageSlug
    );

    // Default to a specific language ID if none is found (e.g., English)
    const selectedLanguageId = selectedLanguageObj ? selectedLanguageObj.id : 1;
    let verification_link = '';
    if (isPlatformBrowser(this.platformId)) {
      verification_link = window.location.origin + '/home';
    }
    // Custom Validation By Amrit
    const registrationData = {
      first_name: this.firstName,
      last_name: this.lastName,
      // username: this.username,
      username: this.email,
      role: this.role,
      email: this.email,
      newsletter: this.newsletter,
      user_domain: this.userDomain,
      password: this.password,
      password_confirm: this.confirmPassword,
      privacy_policy: this.privacyPolicy,
      lang: selectedLanguageId,
      domain: domain,
      club_id: this.selectedClub,
      verification_link: verification_link,
      company_name: this.companyName,
      team_id: this.team_id,
      country: this.selectedCountry,
      team_type: this.gender,
      have_no_club: this.isHideClubSection === true ? '1' : '0',
      captchaToken: this.registerCaptchaToken
      // company_name:this.selectedCountry
    };
    if (this.privacyPolicy === false) {
      this.toastr.error(this.requiredFieldsMessage);
      return;
    }
    this.toastr.info(this.registrationInProcess, this.pleaseWait, { disableTimeOut: true });

    this.authService.register(registrationData).subscribe(
      (response) => {
        console.log('Registration response:', response);
        if (response.status === true) {
          // sending registration notification to admin
          let senderId = response.data.userInfo?.id;
          if (senderId) {
            this.socketService.emit('userRegistered', { senderId: senderId, receiverId: "1" });
            console.log("work done");
          }

          this.toastr.clear();

          this.serverBusy = false;
          if (response.message != '') {
            this.toastr.success(response.message, this.successTxt);
          } else {
            this.toastr.success('Registration successful! Thank you.', 'Success');
          }
          const registerModal = bootstrap.Modal.getInstance(document.getElementById('exampleModal1'));
          if (registerModal) {
            registerModal.hide();
          }

          if (registerModal) {
            registerModal.hide();
          }
          this.resetRegisterCaptcha();
          this.router.navigate(['/email-verify']);

          // const loginModal = new bootstrap.Modal(document.getElementById('exampleModal-login'));
          // loginModal.show();
        } else {
          this.toastr.clear();

          let errorMessage = '';
          this.registerationErrorHtml = '';
          if (typeof response.message === 'object') {
            Object.keys(response.message).forEach((key) => {
              errorMessage += response.message[key] + ' ';
              this.registerationErrorHtml += response.message[key] + '<br>';
              if (key == 'first_name') {
                this.updateInputClass('firstName');
              } else if (key == 'last_name') {
                this.updateInputClass('lastName');
              } else {
                this.updateInputClass(key);
              }
            });
          } else {
            errorMessage = response.message;
          }
          this.duplicateCreditionalsError = '';
          // if (response.message.username != '' && response.message.username != undefined) {
          //   this.duplicateCreditionals = true;
          //   this.toastr.error(response.message.username);
          //   //this.duplicateCreditionalsError += response.message.username + '<br>';
          // }
          if (response.message.email != '' && response.message.email != undefined) {
            this.duplicateCreditionals = true;
            this.toastr.error(response.message.email);
            // this.duplicateCreditionalsError += response.message.email + '<br>';
          }
          // this.toastr.error(errorMessage.trim(), this.registrationFailed);
          this.registerError = errorMessage.trim();
          this.registerFormSubmitted = false;
          this.resetRegisterCaptcha(); // tokens are single-use
        }
      },
      (error) => {
        this.toastr.clear();

        console.error('Registration failed:', error);
        let errorMessage = 'An error occurred during registration. Please try again.';
        if (error && error.status === 400 && error.error && error.error.data) {
          const errorData = error.error.data;
          // if (errorData.username) {
          //   this.registerForm.controls['username'].setErrors({ usernameExists: true });
          // }
          if (errorData.email) {
            this.registerForm.controls['email'].setErrors({ emailExists: true });
          }
          errorMessage = errorData.message || errorMessage;
        }
        this.toastr.error(errorMessage, 'Registration Failed');
        this.registerError = errorMessage;
        this.registerFormSubmitted = false;
        this.resetRegisterCaptcha(); // tokens are single-use
      }
    );
  }

  private handleRegistrationError(error: any) {
    console.error('Registration failed:', error);
    if (error && error.status === 400 && error.error && error.error.data) {
      const errorData = error.error.data;
      // if (errorData.username) {
      //   this.registerForm.controls['username'].setErrors({ usernameExists: true });
      // }
      if (errorData.email) {
        this.registerForm.controls['email'].setErrors({ emailExists: true });
      }
      this.registerError = errorData.message || 'An error occurred during registration.';
    } else {
      this.registerError = 'An error occurred during registration. Please try again.';
    }
    this.registerFormSubmitted = false;
  }


  isFormValid(): boolean {
    // this.toastr.info(this.registrationInProcess, this.pleaseWait, { disableTimeOut: true });
    let fieldType = ['string', 'boolean'];
    return [
      this.firstName,
      this.lastName,
      // this.username,
      this.email,
      this.password,
      this.confirmPassword,
      this.privacyPolicy
    ].every(field => fieldType.includes(typeof field)) &&
      this.role > 0 && // Assuming role should be a positive number
      this.language.trim() !== '' && // Ensure language is a non-empty string
      this.userDomain.trim() !== ''; // Assuming userDomain is a string
  }


  isForgotPasswordClicked: boolean = false;
  isForgotPasswordDisable: boolean = false;
  forgotPassword() {
    if (!this.forgotPasswordEmail?.trim()) {
      this.translateService.get('forgotPassword.provideValidEmail').subscribe((res: string) => {
        this.forgotPasswordMessage = ''; // Clear previous messages
        this.requiredMessage = res; // Show required message
      });
      return;
    }

    this.requiredMessage = '';


    // Email validation regex
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailPattern.test(this.forgotPasswordEmail)) {
      this.translateService.get('forgotPassword.provideValidEmail').subscribe((res: string) => {
        this.forgotPasswordMessage = res; // Show invalid email message
      });
      return;
    }

    this.isForgotPasswordClicked = true;
    this.forgotPasswordMessage = ''; // Clear error message before API call

    this.authService.forgotPassword(this.forgotPasswordEmail).subscribe(
      response => {
        const translationKey = response.status ? 'forgotPassword.successMessage' : 'forgotPassword.errorMessage';
        this.forgotPasswordMessage = response.message;
        this.isForgotPasswordDisable = true;
        // this.translateService.get(translationKey, { message: response.message }).subscribe((res: string) => {
        //   this.forgotPasswordMessage = res;
        // });
      },
      () => {
        this.translateService.get('forgotPassword.generalError').subscribe((res: string) => {
          this.forgotPasswordMessage = res;
        });
      }

    );
  }


  initializeGoogleSignIn(): void {
    google.accounts.id.initialize({
      client_id: 'YOUR_CLIENT_ID',
      callback: (response: any) => this.handleGoogleSignIn(response)
    });
    google.accounts.id.renderButton(
      document.getElementById('googleSignInButton'),
      {
        theme: 'outline',
        size: 'large',
        prompt: 'select_account'
      }
    );
  }

  handleGoogleSignIn(response: any): void {
    const idToken = response.credential;
    if (idToken) {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('authToken', idToken);
      }
      let modal = bootstrap.Modal.getInstance(document.getElementById('exampleModal-login'));
      if (modal) {
        modal.hide();
      }
      this.router.navigate(['/Admin/Dashboard']);
    } else {
      this.invalidCred = 'Failed to log in with Google';
      this.showInvalidCredMessage();
    }
  }

  openModal() {
    this.dialog.open(ConfirmPasswordComponent, { width: '500px' });
  }

  onCountryChange(event: MatSelectChange): void {
    // const selectElement = event.target as HTMLSelectElement;
    // console.log('Selected country:', selectElement.value);
    this.selectedCountry = event.value;
    // let clubs = this.getClugById(this.selectedCountry);
    console.info('current selected country is ', this.selectedCountry);
    this.loadClubs(this.selectedCountry);
  }

  onClubChange(event: MatSelectChange): void {
    // const selectElement = event.target as HTMLSelectElement;
    this.selectedClub = event.value; // Convert to number
    console.log('Selected Club ID:', this.selectedClub);
    this.loadLeagues(this.selectedClub);
  }

  onTeamChange(event: MatSelectChange): void {
    // const selectElement = event.target as HTMLSelectElement;
    this.selectedTeam = event.value; // Convert to number
    console.log('Selected Team ID:', this.selectedTeam);
    this.team_id = String(this.selectedTeam);
  }
  onCompanyNameChange(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.companyName = inputElement.value;
    console.log('Company Name:', this.companyName);
  }

  // isNavbarExpanded = false;

  // toggleNavbar() {
  //   this.isNavbarExpanded = !this.isNavbarExpanded;
  // }

  closeNavbar() {
    this.isNavbarExpanded = false;
    if (isPlatformBrowser(this.platformId)) {
      document.body.classList.remove('body-overflow');
    }
  }


  getAllCountries() {
    this.commonDataService.getAllCountries().subscribe((resp) => {
      // this.displayedCountries = resp.data.domains;
      let test = 'noting';
      if (resp.data && Array.isArray(resp.data.domains)) {
        // If `domains` is already an array, assign directly
        this.displayedCountries = resp.data.domains;
        test = 'array';
      } else if (resp.data && typeof resp.data.domains === 'object') {
        // If `domains` is an object, convert to array
        this.displayedCountries = Object.keys(resp.data.domains).map(key => resp.data.domains[key]);
        test = 'Object';
      } else {
        test = 'elsePart';
        // If no valid domains, fallback to empty array
        this.displayedCountries = [];
      }
      console.info('displayedCountries', this.displayedCountries, 'TypeOf', typeof this.displayedCountries, 'testtesttest', test)
      this.countries = resp.data.domains.map((country: any) => ({
        code: country.country_id || '',
        name: country.location || ''
      }));
    });
  }

  getClugById(id: any) {
    if (id) {
      this.commonDataService.getAllClubsbyId(id).subscribe((resp) => {
        this.clubs = resp.data.clubs.map((club: any) => ({
          id: club.id || '',
          name: club.club_name || ''
        }));
        return this.clubs;
        console.log(resp, 'club-resp');
      });

    }
  }
  getAllClubs() {
    this.commonDataService.getAllClubs().subscribe((resp) => {
      // this.clubs = resp.data.clubs.map((club: any) => ({
      //   id: club.id || '',
      //   name: club.club_name || ''
      // }));
      console.log(resp, 'club-resp');
    });
  }


  getAllLanguage() {

    this.webpage.getAllLanguage().subscribe((response) => {
      if (response.status) {
        this.languages = response.data.languages;
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('languages', JSON.stringify(this.languages));
        }
      }
    });
  }
  emailVerifiedSuccessfully: string = '';
  loadToasterMsg() {
    this.translateService.get(['pleaseWait', 'registrationInProcess', 'success!', 'registrationFailed', 'error', 'Processing', 'EmailVerified', 'requiredFieldsMessage', 'emailVerifiedSuccessfully']).subscribe((translations) => {
      this.pleaseWait = translations['pleaseWait'];
      this.registrationInProcess = translations['registrationInProcess'];
      this.successTxt = translations['success!'];
      this.errorTxt = translations['error'];
      this.registrationFailed = translations['registrationFailed'];
      this.Processing = translations['Processing'];
      this.EmailVerified = translations['EmailVerified'];
      this.requiredFieldsMessage = translations['requiredFieldsMessage'];
      this.emailVerifiedSuccessfully = translations['emailVerifiedSuccessfully'];
    });

    this.translateService.get(['firstNameRequired', 'lastNameRequired', 'usernameRequired', 'emailRequiredError', 'passwordRequiredError', 'passwordRulesError', 'confirmPasswordError']).subscribe((translations) => {
      this.firstNameRequired = translations['firstNameRequired'];
      this.lastNameRequired = translations['lastNameRequired'];
      this.usernameRequired = translations['usernameRequired'];
      this.emailRequiredError = translations['emailRequiredError'];
      this.passwordRequiredError = translations['passwordRequiredError'];
      this.passwordRulesError = translations['passwordRulesError'];
      this.confirmPasswordError = translations['confirmPasswordError'];
    })

  }

  updateInputClass(inputName: string): void {
    if (isPlatformBrowser(this.platformId)) {
      // Select all input elements with the given name inside the modal form
      let inputFields = document.querySelectorAll<HTMLInputElement>(`#exampleModal1 form input[name="${inputName}"]`);

      inputFields.forEach(input => {
        // Remove "empty-field" class first
        input.classList.remove("empty-field");

        // Check if the input is empty and add "empty-field" class dynamically
        if (input.value.trim() === "") {
          input.classList.add("empty-field");
        }
      });
    }
  }

  get sanitizedError(): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(this.registerationErrorHtml);
  }

  togglePassword() {
    this.isViewPassword = !this.isViewPassword;
  }

  togglePassword1() {
    this.isViewPassword1 = !this.isViewPassword1;
  }
  togglePassword2() {
    this.isViewPassword2 = !this.isViewPassword2;
  }

  setGender(gender: string) {
    this.gender = gender;
    this.loadLeagues(this.selectedClub);
  }

  loadLeagues(country_id: any): void {

    this.talentService.getClubTeamsByGroup(country_id, this.gender).subscribe(
      (response: any) => {
        if (response.status) {
          this.teamsArr = response.data.teams;
        } else {
          this.teamsArr = [];
          console.error('No data found');
        }
      },
      (error: any) => {
        console.error('Error fetching leagues:', error);
      }
    );
  }

  loadClubs(test: any): void {
    // Prepare query parameters

    let lang_id = '2';
    if (typeof localStorage !== 'undefined') {
      lang_id = localStorage.getItem('lang_id') + '';
    }
    let params: any = {
      lang: lang_id,
    };

    if (this.selectedCountry != '' && this.selectedCountry != undefined) {
      if (this.activeIndex == 1) {
        params = {
          lang: lang_id,
          country: this.selectedCountry,
        }
      } else {
        params = {
          lang: lang_id,
          country: this.selectedCountry,
          is_taken: 'no'
        }
      }

    }
    this.talentService.getClubs(params).subscribe(
      (response: any) => {
        if (response.status) {
          this.clubs = this.sortClubsByName(response.data.clubs);
          console.info(this.clubs)
          this.displayedClubs = response.data.clubs;
        } else {
          console.error('No data found');
        }
      },
      (error: any) => {
        console.error('Error fetching clubs:', error);
      }
    );
  }


  sortClubsByName(clubs: any[]): any[] {
    return clubs.sort((a, b) => {
      const nameA = a.club_name.trim().toLowerCase();
      const nameB = b.club_name.trim().toLowerCase();
      return nameA.localeCompare(nameB);
    });
  }


  checkSlug(slug: string) {
    if (slug == 'se') {
      slug = 'sv';
    }
    slug = slug.toUpperCase();
    return slug;
  }
}
