import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UnverifiedUserComponent } from '../../shared/unverified-user/unverified-user.component';
import { SocketService } from '../../../services/socket.service';
import { GlobalSettingsService } from '../../../services/global-settings.service';
import { AuthService } from '../../../services/auth.service';
import { SharedDataService } from '../../shared/shared-data.service';
import { ChatComingSoonComponent } from '../../shared/chat-coming-soon/chat-coming-soon.component';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, Inject } from '@angular/core';

@Component({
  selector: 'scout-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  sidebarOpen: boolean = false;
  isUserVerified: boolean = false;
  isNum: Number = 1;
  loggedInUser: any = localStorage.getItem('userInfo');
  locksideBar: boolean = true;
  currentLoggedInPermission: string = this.sharedDataService.getCurrentStatus();
  isChatEnable: boolean = false;

  constructor(
    private authService: AuthService,
    private globalSettings: GlobalSettingsService,
    public dialog: MatDialog,
    private sharedDataService: SharedDataService,
    private socketService: SocketService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {

  }
  ngOnInit(): void {
    if (typeof document === 'undefined') {
      return;
    }
    if (isPlatformBrowser(this.platformId)) {
      // Add any initialization logic if needed
      if (this.isNum == 1 && window.innerWidth >= 992) {
        document.body.classList.remove('compact-sidebar');
        document.body.classList.add('mobile-sidebar-active');
        this.isNum = 0;
      }

      if (typeof this.loggedInUser !== 'undefined' && this.loggedInUser !== null && this.loggedInUser !== '') {
        // Do something
        this.loggedInUser = JSON.parse(this.loggedInUser);
      } else {
        // window.location.reload();
      }

      this.sharedDataService.sharedText$.subscribe(text => {
        this.currentLoggedInPermission = text;
      });
    }
    this.getUserStatus();
    this.getChatStatus();
  }
  isLoadingStatus: boolean = true;
  getChatStatus() {
    this.socketService.getLoggedInUserChatStatus().then((result) => {
      if (result === true) {
        this.isChatEnable = true;
      } else {
        this.isChatEnable = false;
      }
      // this.isChatEnable = false;
    });
  }
  getUserStatus() {
    this.socketService.getLoggedInUserStatus().then((result) => {
      if (result == 2) {
        this.isUserVerified = true;
        // alert('User is verified');
      } else {
        this.isUserVerified = false;
      }
      this.locksideBar = false;
      this.isLoadingStatus = false;
    });
  }


  toggleState() {
    this.sidebarOpen = !this.sidebarOpen;
    if (typeof document === 'undefined') {
      return;
    }
    if (isPlatformBrowser(this.platformId)) {
      // Toggle classes on body element
      if (!this.sidebarOpen) {
        document.body.classList.remove('compact-sidebar');
        document.body.classList.add('mobile-sidebar-active');
      } else {
        document.body.classList.add('compact-sidebar');
        document.body.classList.remove('mobile-sidebar-active');
      }
    }
  }

  closeSidebar(isMobile: any): void {
    if (typeof document === 'undefined') {
      return;
    }
    if (isPlatformBrowser(this.platformId)) {
      if (!isMobile) {
        this.sidebarOpen = false;
        document.body.classList.remove('mobile-sidebar-active');
        document.body.classList.add('compact-sidebar');
      }
      else {
        if (window.innerWidth < 992) {
          this.sidebarOpen = false;
          document.body.classList.remove('mobile-sidebar-active');
          document.body.classList.add('compact-sidebar');
        }
      }
    }
  }
  showVerificationPopup(event: Event) {
    event.preventDefault();
    const messageDialog = this.dialog.open(UnverifiedUserComponent, {
      width: '500px',
      position: {
        top: '150px'
      }
    })

    messageDialog.afterClosed().subscribe(result => {
      if (result !== undefined) {
        if (result.action == "delete-confirmed") {
          // this.deleteUser();
        }
      }
    });
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      const jsonData = localStorage.getItem("userData");
      let userId;
      if (jsonData) {
        const userData = JSON.parse(jsonData);
        userId = userData.id;
      }

      const lang_id = localStorage.getItem('lang_id');
      const cookieConsentTimestamp = localStorage.getItem('cookieConsentTimestamp');
      const cookiesent = localStorage.getItem('cookieConsent');
      const theme = localStorage.getItem('theme') || 'light';
      let lang = localStorage.getItem('lang') || this.globalSettings.getLanguage();
      const domainLang = this.globalSettings.getLanguage();

      if ((domainLang !== '') && (!localStorage.getItem('lang'))) {
        lang = domainLang;
      }

      // 🔌 Disconnect user socket
      this.socketService.disconnectUser(userId);

      // 🧹 Clear & Restore necessary values
      localStorage.clear();
      localStorage.setItem('cookieConsent', cookiesent + '');
      localStorage.setItem('cookieConsentTimestamp', cookieConsentTimestamp + '');
      localStorage.setItem('theme', theme);
      localStorage.setItem('lang', lang);
      localStorage.setItem('lang_id', lang_id + '');

      // ✅ Perform logout logic
      this.authService.logout();

      // 🔁 Navigate directly to homepage or login (choose your route)
      // this.router.navigate(['/']); // Or use '/login' or another route as needed

      // ✅ Finally, force hard redirect to base page
      window.location.href = '/';
    }
  }

  comingSoonPopup(event: Event) {
    event.preventDefault();
    this.dialog.open(ChatComingSoonComponent, {
      width: '500px',
      position: { top: '150px' },
      // hasBackdrop: true,         
      backdropClass: 'custom-backdrop'
    });
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      // Adding the click event listener to detect clicks anywhere in the document
      document.body.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;
        console.info('target', target.tagName)
        if (typeof document === 'undefined') {
          return;
        }
        // Check if the target is an svg or p tag (children inside the a tag)
        if (target && (target.tagName === 'SVG' || target.tagName === 'P' || target.tagName === 'A')) {
          // Find the closest parent <a> tag
          const parentLink = target.closest('a') as HTMLElement;

          // Check if the parent <a> tag has the "active" class
          if (parentLink && parentLink.classList.contains('active')) {
            console.log('Clicked on an active link!');
            // You can add custom logic here, like resetting scroll position
            // Example: Reset scroll when clicking on the active link
            const targetDiv = document.querySelector('.page-container');
            if (targetDiv) {
              targetDiv.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth'
              });
            }
          }
        }
      });
    }
  }
}
