import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { WebPages } from '../../../services/webpages.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ssrDebug } from '../../../services/ssr-debug';
import { Title, Meta } from '@angular/platform-browser';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-imprint',
  templateUrl: './imprint.component.html',
  styleUrl: './imprint.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class ImprintComponent implements OnInit {
  banner_title: any = null;
  // advertisementData:any;
  page_content: any = null;
  advertisemnet_base_url: string = '';
  advertisemnet_new_base_url: string = '';
  banner_img: any = null;
  base_url: any = null;

  isLoading: boolean = true;
  btnLoading: boolean = false;
  countdown: number = 10;

  // advertisemnet_base_url:string= '';
  adVisible: boolean[] = [true, true, true]; // Array to manage ad visibility
  constructor(private webPages: WebPages,
    @Inject(PLATFORM_ID) private platformId: Object,
    private metaService: Meta,
    private titleService: Title,
    private sanitizer: DomSanitizer) {
    ssrDebug(this.platformId, 'ImprintComponent');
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
    // Initially, all ads are visible
    this.adVisible = [true, true, true];
    this.webPages.languageId$.subscribe((data) => {
      this.getPageData(data)

    });

  }

  getPageData(languageId: any) {
    this.webPages.getDynamicContentPage('imprint', languageId).subscribe((res) => {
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
        this.banner_title = res.data.pageData.banner_title;
        this.page_content = res.data.pageData.page_content;

        this.advertisemnet_base_url = res.data.advertisemnet_base_url;
        this.advertisemnet_new_base_url = res.data.advertisemnet_new_base_url;

        this.banner_img = res.data.pageData.banner_img;
        this.base_url = res.data.base_url;


        this.advertisementData = res?.data?.advertisementData;
        this.advertisementList = res?.data?.allAdsList;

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
  // isEmptyObject(obj:any) {
  //   if(typeof obj != 'undefined'){
  //     return (obj && (Object.keys(obj).length === 0));
  //   }
  //   return true;
  // }
  // closeAd(object: any) {

  //   switch(object){
  //     case 'skyscraper':
  //         this.advertisementData.skyscraper = [];
  //         break;
  //     case 'small_square':
  //         this.advertisementData.small_square = [];
  //         break;
  //     case 'leaderboard':
  //         this.advertisementData.leaderboard = [];
  //         break;
  //     case 'large_leaderboard':
  //         this.advertisementData.large_leaderboard = [];
  //         break;
  //     case 'large_rectangle':
  //         this.advertisementData.large_rectangle = [];
  //         break;

  //     case 'inline_rectangle':
  //         this.advertisementData.inline_rectangle = [];
  //         break;
  //     case 'square':
  //         this.advertisementData.square = [];
  //         break;
  //     default:
  //         //when no case is matched, this block will be executed;
  //         break;  //optional
  //     }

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
    }
  }


}
