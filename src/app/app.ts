
import {
  Component,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  signal
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

interface Product {
  name: string;
  price: string;
  description: string;
  tag: string;
  image: string;
}

interface Category {
  number: string;
  title: string;
  description: string;
  collection: string;
  products: Product[];
}

interface Banner {
  name: string;
  subtitle: string;
  description: string;
  price: string;
  image: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy {

  private platformId = inject(PLATFORM_ID);
  private timer: ReturnType<typeof setInterval> | undefined;

  protected activeBanner = signal(0);

  // ==========================================
  // BANNIÈRES PROMOTIONNELLES
  // ==========================================

  protected banners: Banner[] = [
    {
      name: 'Pack Réveillon',
      subtitle: 'FRAÎCHEUR ET SAVEURS POUR VOS FÊTES',
      description: '4 bouteilles : Citron, Fraise, Kiwi Banane et Ananas.',
      price: '25 DT',
      image: '/image/pack-reveillon-25dt.png'
    },
    {
      name: 'Pack Réveillon Premium',
      subtitle: '5 SAVEURS POUR VOS FÊTES',
      description: 'Fraise, Citron, Pêche Banane, Exotique et Tutti Fruiti.',
      price: '35 DT',
      image: '/image/pack-reveillon-35dt.png'
    },
    {
      name: 'Citron',
      subtitle: 'LA FRAÎCHEUR À CHAQUE GORGÉE',
      description: 'Un jus citronné, frais et plein de vitalité.',
      price: '3,5 DT',
      image: '/image/citron.png'
    },
    {
      name: 'Fraise',
      subtitle: 'UNE EXPLOSION DE SAVEURS',
      description: 'La douceur et la gourmandise de la fraise.',
      price: '6 DT',
      image: '/image/Fraise.png'
    },
    {
      name: 'Cocktail Exotique',
      subtitle: 'UN VOYAGE TROPICAL',
      description: 'Mangue, ananas, banane et kiwi.',
      price: '9 DT',
      image: '/image/Cocktail Exotique.png'
    },
    {
      name: 'Tutti Fruiti',
      subtitle: 'UN MÉLANGE DE FRUITS',
      description: 'Une explosion de saveurs fruitées.',
      price: '9 DT',
      image: '/image/Tutti Fruiti.png'
    },
    {
      name: 'La Vie en Rose',
      subtitle: 'DOUCEUR ET FRAÎCHEUR',
      description: 'Une création fruitée et délicatement colorée.',
      price: '9 DT',
      image: '/image/lavieenrose.png'
    }
  ];

  // ==========================================
  // CATALOGUE DES PRODUITS
  // ==========================================

  protected categories: Category[] = [

    {
      number: '01',
      title: 'Nos jus simples',
      description: 'La fraîcheur naturelle des fruits.',
      collection: 'JUSITA COLLECTION',
      products: [
        {
          name: 'Citron',
          price: '3,500 DT',
          description: 'Une boisson citronnée et rafraîchissante.',
          tag: 'Frais',
          image: '/image/citron.png'
        },
        {
          name: 'Mojito traditionnel',
          price: '5 DT',
          description: 'Menthe et citron pour une fraîcheur intense.',
          tag: 'Populaire',
          image: '/image/Mojito traditionnel.png'
        },
        {
          name: 'Fraise',
          price: '6 DT',
          description: 'Une saveur fruitée et délicieusement colorée.',
          tag: 'Fruitée',
          image: '/image/Fraise.png'
        },
        {
          name: 'Kiwi Banane',
          price: '9 DT',
          description: 'Un mélange fruité aux saveurs généreuses.',
          tag: 'Gourmand',
          image: '/image/kiwibannane.png'
        },
        {
          name: 'Mangue',
          price: '9 DT',
          description: 'Une douceur tropicale pleine de caractère.',
          tag: 'Exotique',
          image: '/image/mangue.png'
        },
        {
          name: 'Ananas',
          price: '9 DT',
          description: 'Une saveur tropicale et ensoleillée.',
          tag: 'Tropical',
          image: '/image/anans.png'
        },
        {
          name: 'Pêche Banane',
          price: '9 DT',
          description: 'Un mélange doux et fruité de pêche et de banane.',
          tag: 'Fruitée',
          image: ''
        },
        {
          name: 'Citronnade amande',
          price: '5 DT',
          description: 'Une citronnade fraîche et délicatement parfumée à l’amande.',
          tag: 'Fraîche',
          image: ''
        }
      ]
    },

    {
      number: '02',
      title: 'Nos cocktails',
      description: 'Des associations fruitées et originales.',
      collection: 'COCKTAIL JUSITA',
      products: [
        {
          name: 'Exotique',
          price: '9 DT',
          description: 'Mangue, ananas, banane et kiwi.',
          tag: 'Exotique',
          image: '/image/Cocktail Exotique.png'
        },
        {
          name: 'Tutti Fruiti',
          price: '9 DT',
          description: 'Ananas, fraise, mangue et kiwi.',
          tag: 'Coloré',
          image: '/image/Tutti Fruiti.png'
        },
        {
          name: 'La Vie en Rose',
          price: '9 DT',
          description: 'Une création fruitée de la maison JUSITA.',
          tag: 'Signature',
          image: '/image/lavieenrose.png'
        },
        {
          name: 'Framboise',
          price: '12 DT',
          description: 'Fraise, banane et framboise.',
          tag: 'Fruité',
          image: ''
        },
        {
          name: 'Canaris',
          price: '12 DT',
          description: 'Orange, ananas et banane.',
          tag: 'Tropical',
          image: '/image/orange.png'
        }
      ]
    },

    {
      number: '03',
      title: 'Saveurs gourmandes',
      description: 'Des plaisirs riches et généreux.',
      collection: 'GOURMAND JUSITA',
      products: [
        {
          name: 'Pistache',
          price: '35 DT',
          description: 'Une saveur gourmande à la pistache.',
          tag: 'Premium',
          image: ''
        },
        {
          name: 'Noisette',
          price: '28 DT',
          description: 'Une délicieuse saveur de noisette.',
          tag: 'Gourmand',
          image: ''
        },
        {
          name: 'Nutella',
          price: '25 DT',
          description: 'Une pause intensément chocolatée.',
          tag: 'Favori',
          image: ''
        },
        {
          name: 'Lotus',
          price: '25 DT',
          description: 'Une saveur biscuitée et gourmande.',
          tag: 'Délicieux',
          image: ''
        },
        {
          name: 'Zgougou',
          price: '20 DT',
          description: 'Une spécialité aux graines de pin d’Alep.',
          tag: 'Tradition',
          image: ''
        }
      ]
    },

    {
      number: '04',
      title: 'Nos spécialités',
      description: 'Les créations originales JUSITA.',
      collection: 'SPÉCIALITÉ JUSITA',
      products: [
        {
          name: 'Sweet Sahara',
          price: '20 DT',
          description: 'Banane, dattes Degla et amande.',
          tag: 'Signature',
          image: ''
        },
        {
          name: 'ZazZaz3',
          price: '18 DT',
          description: 'Avocat, amande, noix de cajou et banane.',
          tag: 'Original',
          image: ''
        },
        {
          name: 'Piña Colada',
          price: '15 DT',
          description: 'Eau gazeuse, noix de coco et ananas.',
          tag: 'Tropical',
          image: ''
        },
        {
          name: 'Red Berry',
          price: '15 DT',
          description: 'Fraise, framboise, cassis et eau gazeuse.',
          tag: 'Rouge fruité',
          image: ''
        },
        {
          name: 'Verdi',
          price: '15 DT',
          description: 'Kiwi, pomme verte et eau gazeuse.',
          tag: 'Vert frais',
          image: ''
        },
        {
          name: 'Virgin Blue Sky',
          price: 'Prix à confirmer',
          description: 'Curaçao bleu et eau gazeuse.',
          tag: 'Bleu tropical',
          image: ''
        }
      ]
    }
  ];

  // ==========================================
  // COMMANDES WHATSAPP
  // ==========================================

  protected orderLink(productName: string, price: string): string {

    const message =
      `Bonjour JUSITA ! Je souhaite commander : ${productName}. Prix : ${price}. Merci !`;

    return `https://wa.me/21624010202?text=${encodeURIComponent(message)}`;
  }

  // ==========================================
  // DÉFILEMENT AUTOMATIQUE
  // ==========================================

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {
      this.startBannerTimer();
    }

  }

  private startBannerTimer(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (this.timer) {
      clearInterval(this.timer);
    }

    this.timer = setInterval(() => {
      this.nextBanner();
    }, 120000);

  }

  // Bannière suivante
  protected nextBanner(): void {

    this.activeBanner.update(index =>
      (index + 1) % this.banners.length
    );

  }

  // Bannière précédente
  protected previousBanner(): void {

    this.activeBanner.update(index =>
      (index - 1 + this.banners.length) % this.banners.length
    );

    this.startBannerTimer();

  }

  // Sélection d'une bannière
  protected selectBanner(index: number): void {

    if (index < 0 || index >= this.banners.length) {
      return;
    }

    this.activeBanner.set(index);
    this.startBannerTimer();

  }

  // ==========================================
  // NETTOYAGE DU TIMER
  // ==========================================

  ngOnDestroy(): void {

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
    }

  }

}
