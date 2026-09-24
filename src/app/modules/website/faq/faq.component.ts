import { Component, ChangeDetectorRef } from '@angular/core';
import { WebPages } from '../../../services/webpages.service';
import { Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
  // encapsulation: ViewEncapsulation.None
})
export class FaqComponent {
  selectedTab: string = 'talent'; // Default tab
  faq_banner_title: string = '';
  faq_collapse_titile: string = '';
  faq_first_btn_txt: string = '';
  faq_sec_btn_txt: string = '';
  faq_third_btn_txt: string = '';
  advertisemnet_base_url: string = '';
  advertisemnet_new_base_url: string = '';

  isLoading: boolean = true;
  btnLoading: boolean = false;
  countdown: number = 10;


  isOpen: { [key: string]: boolean[] } = {
    talent: [],
    club: [],
    scout: []
  };

  constructor(private webPages: WebPages,
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: Meta,
    private titleService: Title,
    private cdRef: ChangeDetectorRef) {
    this.initializeIsOpen();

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

  ngOnInit() {
    // this.adVisible = [true, true, true, true, true, true, true];

    this.adVisible = [false, false, false, false, false, false, false];

    this.webPages.languageId$.subscribe((data) => {
      this.getPageData(data)
    });
  }

  getPageData(languageId: any) {
    this.webPages.getDynamicContentPage('faq', languageId).subscribe((res) => {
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
        this.faq_banner_title = res.data.pageData.faq_banner_title;
        this.faq_collapse_titile = res.data.pageData.faq_collapse_titile;
        this.faq_first_btn_txt = res.data.pageData.faq_first_btn_txt;
        this.faq_sec_btn_txt = res.data.pageData.faq_sec_btn_txt;
        this.faq_third_btn_txt = res.data.pageData.faq_third_btn_txt;
        this.talentSections = res.data.pageData.faq_first_btn_content; //this.faq_first_btn_content
        this.clubSections = res.data.pageData.faq_sec_btn_content;
        this.scoutSections = res.data.pageData.faq_third_btn_content;
        this.advertisementData = res?.data?.advertisementData;
        this.advertisementList = res?.data?.allAdsList;

        this.advertisemnet_base_url = res.data.advertisemnet_base_url;
        this.advertisemnet_new_base_url = res.data.advertisemnet_new_base_url;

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
  // Sections for each tab
  talentSections: any = [

  ];

  clubSections: any = [

  ];

  scoutSections: any = [

  ];



  // Initialize isOpen array based on the number of sections in each tab
  initializeIsOpen() {
    this.isOpen['talent'] = new Array(this.talentSections.length).fill(false);
    this.isOpen['club'] = new Array(this.clubSections.length).fill(false);
    this.isOpen['scout'] = new Array(this.scoutSections.length).fill(false);
  }

  // Toggle the visibility of content for a specific section
  toggleContent(index: number) {
    const currentSections = this.getCurrentSections();
    this.isOpen[this.selectedTab][index] = !this.isOpen[this.selectedTab][index];
  }

  // Get the current sections based on the selected tab
  getCurrentSections() {
    switch (this.selectedTab) {
      case 'club':
        return this.clubSections;
      case 'scout':
        return this.scoutSections;
      case 'talent':
      default:
        return this.talentSections;
    }
  }

  // Change the selected tab and reinitialize isOpen array
  selectTab(tab: string): void {
    this.selectedTab = tab;
    this.initializeIsOpen();
  }

  adVisible: boolean[] = [true, true, true, true, true, true, true]; // Array to manage ad visibility

  // closeAd(index: number) {
  //   this.adVisible[index] = false; // Set the specific ad to not visible based on index
  // }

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

  // isExists(key: any): boolean {
  //   return key in this.advertisementData;
  // }

  isFeaturedImageExists(key: any): boolean {
    return this.advertisementData && this.advertisementData[key] && 'featured_image' in this.advertisementData[key];
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      // window.scrollTo({ top: 0, behavior: 'smooth' });
      this.cdRef.detectChanges();

      document.querySelectorAll<HTMLElement>('.collapse').forEach(collapseEl => {
        collapseEl.addEventListener('shown.bs.collapse', (event) => {
          const collapse = event.currentTarget as HTMLElement;
          const card = collapse.closest('.card') as HTMLElement;
          if (!card) return;

          const resizeObserver = new ResizeObserver(() => {
            resizeObserver.disconnect();
          });

          resizeObserver.observe(collapse);
        });
      });
    }

  }

}
