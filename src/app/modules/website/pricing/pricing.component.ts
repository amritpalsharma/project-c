import { Component } from '@angular/core';
import { WebPages } from '../../../services/webpages.service';
import { GlobalSettingsService } from '../../../services/global-settings.service';
import { Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ssrDebug } from '../../../services/ssr-debug';
import { Title, Meta } from '@angular/platform-browser';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent {
  isActive1 = true; // Premium Plan
  isActive2 = true; // Multi-Country Plan
  isActive3 = true; // Boost Profile Plan
  selectedTab: string = 'monthly';
  pageData: any; // To hold the API response data
  advertisemnet_base_url: string = '';
  advertisemnet_new_base_url: string = '';
  isLoading: boolean = true;
  btnLoading: boolean = false;
  countdown: number = 10;
  // advertisemnet_base_url: string = '';
  base_url: string = '';
  // isLoading: boolean = true;

  premiumMonthlyPrice: string = '';
  Currency: string = '';
  premiumPackageName: string = '';
  priceArr: any;
  premiumPrice: string = '';
  premiumYearlyPrice: string = '';

  boostPrice: string = '';
  boostYearlyPrice: string = '';


  countryPrice: string = '';
  countryYearlyPrice: string = '';
  pricing_banner_img: string = '/assets/images/banner_images/pricing_banner_img.png';
  // pricing_banner_img_dark: string = '../../../../assets/images/pricing-banner-image-light.png';

  // adVisible: boolean[] = [true, true, true, true, true, true, true]; // Array to manage ad visibility
  adVisible: boolean[] = [false, false, false, false, false, false, false];

  constructor(private webPages: WebPages,
    private globalSettings: GlobalSettingsService,
    private metaService: Meta,
    private titleService: Title,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    ssrDebug(this.platformId, 'PricingComponent');

  }
  plansPageLink: any = this.globalSettings.getPlansLink();
  ngOnInit() {
    // Retrieve the states from local storage
    if (isPlatformBrowser(this.platformId)) {
      const savedState1 = localStorage.getItem('toggleState1');
      const savedState2 = localStorage.getItem('toggleState2');
      const savedState3 = localStorage.getItem('toggleState3');

      // Set isActive for each toggle based on the saved states or default to false
      this.isActive1 = savedState1 === 'true' ? true : false;
      this.isActive2 = savedState2 === 'true' ? true : false;
      this.isActive3 = savedState3 === 'true' ? true : false;
    }

    this.webPages.languageId$.subscribe((data) => {
      this.getPageData(data);
      // this.getCurrencyandMonthlyPrice('monthly');
      // this.getCurrencyandYearlyPrice('yearly');
      this.getCurrencyPrice('monthly');
      this.getCurrencyPrice('yearly');
    });
  }


  advertisementList: any = null;


  isActive: any = {
    skyscraper: true,
    wide_skyscraper: true,
    leaderboard: true,
    large_leaderboard: true,
    banner: true,
    square: true,
    small_square: true,
    large_rectangle: true,
    inline_rectangle: true,
  }

  advertisementData: any = {
    skyscraper: {
      id: '1',
      featured_image: "leaderboard.png"
    },
    wide_skyscraper: {
      id: '1',
      featured_image: "leaderboard.png"
    },
    leaderboard: {
      id: '1',
      featured_image: "leaderboard.png"
    },
    large_leaderboard: {
      id: '1',
      featured_image: "leaderboard.png"
    },
    banner: {
      id: '1',
      featured_image: "leaderboard.png"
    },
    square: {
      id: '1',
      featured_image: "leaderboard.png"
    },
    small_square: {
      id: '1',
      featured_image: "leaderboard.png"
    },
    large_rectangle: {
      id: '1',
      featured_image: "leaderboard.png"
    },
    inline_rectangle: {
      id: '1',
      featured_image: "leaderboard.png"
    },
  }

  toggle1() {

    this.isActive1 = !this.isActive1;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('toggleState1', this.isActive1.toString());
    }
  }

  toggle2() {
    this.isActive2 = !this.isActive2;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('toggleState2', this.isActive2.toString());
    }
  }

  toggle3() {
    this.isActive3 = !this.isActive3;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('toggleState3', this.isActive3.toString());
    }
  }

  getPageData(languageId: any) {
    this.webPages.getDynamicContentPage('pricing', languageId).subscribe((res) => {
      if (res.status) {
        /*### Meta Tags ###*/
        this.metaService.updateTag({
          name: 'description',
          content: res.data.pageData.meta_description
        });


        this.metaService.updateTag({
          property: 'og:title',
          content: res.data.pageData.meta_title
        });

        this.metaService.updateTag({
          property: 'twitter:title',
          content: res.data.pageData.meta_title
        });


        this.metaService.updateTag({
          property: 'og:description',
          content: res.data.pageData.meta_description
        });

        const metaTitle = res.data.pageData.meta_title;
        const metaDescription = res.data.pageData.meta_description;

        this.titleService.setTitle(metaTitle);

        this.metaService.updateTag({
          name: 'description',
          content: metaDescription
        });

        this.metaService.updateTag({
          property: 'og:title',
          content: metaTitle
        });

        this.metaService.updateTag({
          property: 'og:description',
          content: metaDescription
        });

        this.metaService.updateTag({
          property: 'og:type',
          content: 'website'
        });

        this.metaService.updateTag({
          property: 'og:site_name',
          content: 'SoccerYou'
        });

        this.metaService.updateTag({
          property: 'og:url',
          content: environment.currentDomain + '/ueber-uns/'
        });

        this.metaService.updateTag({
          property: 'og:image',
          content: environment.currentDomain + '/assets/images/soccerYoushare.png'
        });

        this.metaService.updateTag({
          name: 'twitter:card',
          content: 'summary_large_image'
        });

        this.metaService.updateTag({
          name: 'twitter:title',
          content: metaTitle
        });

        this.metaService.updateTag({
          name: 'twitter:description',
          content: metaDescription
        });

        this.metaService.updateTag({
          name: 'twitter:image',
          content: environment.currentDomain + '/assets/images/soccerYoushare.png'
        });

        /*### Meta Tags ###*/
        this.pageData = res.data.pageData; // Store the page data in the component
        this.advertisemnet_base_url = res.data.advertisemnet_base_url;
        this.advertisemnet_new_base_url = res.data.advertisemnet_new_base_url;
        this.advertisementData = res?.data?.advertisementData;
        this.advertisementList = res?.data?.allAdsList;
        this.priceArr = this.pageData.pricing_tab;
        console.info('pageData', this.pageData);
        this.base_url = res.data.base_url;
        this.isLoading = false;
        this.startCountdown();
      }
    });
  }

  startCountdown() {
    this.countdown = 5; // Reset countdown
    const interval = setInterval(() => {
      this.countdown--;
      if (this.countdown === 0) {
        clearInterval(interval);
        this.btnLoading = false; // Stop loading when countdown reaches 0
      }
    }, 1000);
  }

  closeAd(object: any) {

    this.isActive[object] = false;

  }


  isEmptyObject(obj: any) {
    if (typeof obj != 'undefined') {
      return (obj && (Object.keys(obj).length === 0));
    }
    return true;
  }

  openModal(modalId: string) {
    console.log(`Open modal: ${modalId}`);
    // Implement modal opening logic here
  }
  checkActive(obj: any) {
    if (this.isExists(obj) && this.isFeaturedImageExists(obj) && this.isActive[obj]) {
      return true;
    }
    return false;
  }

  isExists(key: any): boolean {
    return (this.advertisementData && key in this.advertisementData) || this.advertisementList.includes(key);
  }


  isFeaturedImageExists(key: any): boolean {
    return this.advertisementData && this.advertisementData[key] && 'featured_image' in this.advertisementData[key];
  }

  premiumTalentYearlyPrice: string = '';
  premiumTalentPrice: string = '';
  getCurrencyPrice(interval: string) {
    this.webPages.getPriceAndCurrency(interval).subscribe((res) => {
      if (res.status) {
        if (res.status && res.data?.premium?.plans?.length > 0) {
          this.Currency = res.data.premium.plans[0].currency;
          // this.Currency = res.data.premium.plans[0].currency;
          if (interval == 'yearly') {
            this.premiumYearlyPrice = parseInt(res.data.premium.plans[0].price, 10) + '';
            this.premiumTalentYearlyPrice = parseInt(res.data.premium_talent.plans[0].price, 10) + '';
            this.boostYearlyPrice = parseInt(res.data.booster.plans[0].price, 10) + '';
            this.countryYearlyPrice = parseInt(res.data.country.plans[0].price, 10) + '';
          }
          if (interval == 'monthly') {
            this.premiumPrice = parseInt(res.data.premium.plans[0].price, 10) + '';
            this.premiumTalentPrice = parseInt(res.data.premium_talent.plans[0].price, 10) + '';
            this.boostPrice = parseInt(res.data.booster.plans[0].price, 10) + '';
            this.countryPrice = parseInt(res.data.country.plans[0].price, 10) + '';
          }
        }
      }
    })
  }
  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  setActiveTab(currentTab: any) {
    this.selectedTab = currentTab;
  }

  getDynamicPlanName(planName: string) {
    const lowerPlanName = planName.toLowerCase();
    if (lowerPlanName.includes('premium')) {
      // return this.priceArr[0].plan_name;
    }
    if (lowerPlanName.includes('country')) {
      // return this.priceArr[1].plan_name;
    }
    if (lowerPlanName.includes('boost')) {
      // return this.priceArr[2].plan_name;
    }
  }
  getDescByPlanName(planName: string) {
    const lowerPlanName = planName.toLowerCase();
    if (lowerPlanName.includes('premium_talent')) {
      return this.priceArr[0].plan_feature_desc;
    }
    if (lowerPlanName.includes('premium')) {
      return this.priceArr[0].plan_feature_desc;
    }
    if (lowerPlanName.includes('country')) {
      return this.priceArr[1].plan_feature_desc;
    }
    if (lowerPlanName.includes('boost')) {
      return this.priceArr[2].plan_feature_desc;
    }
  }
  getPlanPriceByName(planName: string) {
    if (!planName) return 0;
    let isMonthly;
    if (this.selectedTab == 'yearly') {
      isMonthly = true;
    } else {
      isMonthly = false;
    }

    const lowerPlanName = planName.toLowerCase();

    if (lowerPlanName.includes('premium')) {
      return !isMonthly ? this.premiumPrice : this.premiumYearlyPrice;
    }
    if (lowerPlanName.includes('country') || lowerPlanName.includes('multi') || lowerPlanName.includes('flera')) {
      return !isMonthly ? this.countryPrice : this.countryYearlyPrice;
    }
    if (lowerPlanName.includes('boost') || lowerPlanName.includes('perfil')) {
      return !isMonthly ? this.boostPrice : this.boostYearlyPrice;
    }
    return 0;
  }


}
