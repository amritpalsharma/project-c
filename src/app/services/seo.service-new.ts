import { Injectable, Inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SeoService {

  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.setOrganizationSchema();
  }

  updateMetaData(
    title: string,
    description: string,
    image?: string,
    url?: string
  ): void {

    // TITLE
    this.title.setTitle(title);

    // DESCRIPTION
    this.meta.updateTag({
      name: 'description',
      content: description
    });

    // OG TITLE
    this.meta.updateTag(
      {
        property: 'og:title',
        content: title
      },
      'property="og:title"'
    );

    // OG DESCRIPTION
    this.meta.updateTag(
      {
        property: 'og:description',
        content: description
      },
      'property="og:description"'
    );

    // OG TYPE
    this.meta.updateTag(
      {
        property: 'og:type',
        content: 'website'
      },
      'property="og:type"'
    );

    // OG URL
    if (url) {
      this.meta.updateTag(
        {
          property: 'og:url',
          content: url
        },
        'property="og:url"'
      );
    }

    // OG IMAGE
    if (image) {
      this.meta.updateTag(
        {
          property: 'og:image',
          content: image
        },
        'property="og:image"'
      );

      this.meta.updateTag(
        {
          property: 'og:image:width',
          content: '1200'
        },
        'property="og:image:width"'
      );

      this.meta.updateTag(
        {
          property: 'og:image:height',
          content: '630'
        },
        'property="og:image:height"'
      );

      this.meta.updateTag(
        {
          property: 'og:image:type',
          content: 'image/png'
        },
        'property="og:image:type"'
      );
    }

    // TWITTER
    this.meta.updateTag(
      {
        name: 'twitter:card',
        content: 'summary_large_image'
      },
      'name="twitter:card"'
    );

    this.meta.updateTag(
      {
        name: 'twitter:title',
        content: title
      },
      'name="twitter:title"'
    );

    this.meta.updateTag(
      {
        name: 'twitter:description',
        content: description
      },
      'name="twitter:description"'
    );

    if (image) {
      this.meta.updateTag(
        {
          name: 'twitter:image',
          content: image
        },
        'name="twitter:image"'
      );
    }
  }


  setCanonical(url: string): void {

    if (!url) {
      return;
    }

    let link = this.document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement;

    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }

    link.href = url;
  }


  setHreflangs(pageConfig: any): void {

    this.document
      .querySelectorAll('link[rel="alternate"]')
      .forEach(x => x.remove());

    Object.entries(pageConfig).forEach(([lang, url]) => {

      const link = this.document.createElement('link');

      link.rel = 'alternate';
      link.hreflang = lang;
      link.href = url as string;

      this.document.head.appendChild(link);
    });
  }


  setOrganizationSchema(): void {

    const schema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "SoccerYou",
      "legalName": "Soccer You Sports AG",
      "url": environment.currentDomain,
      "logo": `${environment.currentDomain}/assets/images/light-logo.svg`,
      "foundingLocation": {
        "@type": "Place",
        "addressLocality": "Winterthur",
        "addressCountry": "CH"
      },
      "sameAs": [
        "https://www.instagram.com/socceryou_football/",
        "https://www.linkedin.com/company/socceryou-football/",
        "https://www.tiktok.com/@socceryou_football"
      ]
    };

    const script = this.document.createElement('script');

    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);

    this.document.head.appendChild(script);
  }
}