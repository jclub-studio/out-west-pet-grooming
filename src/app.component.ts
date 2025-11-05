import { Component, ChangeDetectionStrategy, signal, computed, inject, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Service {
  icon: string;
  name: string;
  description: string;
  price: string;
}

interface Testimonial {
  quote: string;
  author: string;
  rating: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
})
export class AppComponent implements AfterViewInit {
  private sanitizer = inject(DomSanitizer);
  private elementRef = inject(ElementRef);

  businessName = signal('Out West Pet Grooming');
  phone = signal('(509) 781-6067');
  address = signal('329 Wine Country Road, Prosser, WA 99350');
  telLink = computed(() => `tel:${this.phone().replace(/\D/g, '')}`);
  logoUrl = signal('https://i.imgur.com/G5nB2GE.png');

  navLinks = signal([
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ]);

  services = signal<Service[]>([
    {
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>`,
      name: 'Full Groom',
      description: 'Bath, brush, haircut, ear cleaning, and nail trim. Personalized for your pet\'s needs.',
      price: '$45 - $95'
    },
    {
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>`,
      name: 'Bath and Brush',
      description: 'A refreshing shampoo, blow-dry, thorough brushing, and a nail trim for a clean coat.',
      price: '$35 - $70'
    },
    {
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>`,
      name: 'Nail Trimming',
      description: 'A quick and gentle trim to keep your pet\'s nails healthy and comfortable.',
      price: '$10 - $15'
    },
    {
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>`,
      name: 'De-shedding Treatment',
      description: 'An add-on service to significantly reduce shedding and improve coat health.',
      price: '$15 - $25 Add-on'
    }
  ]);
  
  sanitizedServices = computed(() => {
    return this.services().map(service => ({
      ...service,
      safeIcon: this.sanitizer.bypassSecurityTrustHtml(service.icon)
    }));
  });

  portfolioImages = signal<string[]>([
    'https://i.imgur.com/7Z5g6Xk.jpg',
    'https://i.imgur.com/oW0M4JB.jpg',
    'https://i.imgur.com/Vb8i2Nf.jpg',
    'https://i.imgur.com/wS0kCgD.jpg',
    'https://i.imgur.com/3Z6S1mU.jpg',
    'https://i.imgur.com/1nL8gZQ.jpg',
  ]);

  testimonials = signal<Testimonial[]>([
    { quote: "They are very friendly and good at what they do! Spoil the dogs!! Keep up the good work you guys are the best!", author: "Mike G.", rating: 5 },
    { quote: "We are new to town and we needed a groomer for our boy. They got him in and out and he looked amazing! He had a bath and nail trim. Cute place, not crazy with other loud dogs. He’s already looking forward to his next pampering day!", author: "Suzie D.", rating: 5 },
    { quote: "10/10 will not take my dog anywhere else now, absolutely AMAZING! My German shepherd isn’t the easiest when it comes to getting his nails trimmed, but they had him in and out in a breeze, and treated him so well! LOVE LOVE LOVE them! They were such a blessing.", author: "Nikayla M.", rating: 5 }
  ]);
  
  mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl("https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2757.514749454157!2d-119.76100568441541!3d46.20235997911681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x549816223126f259%3A0xe54e2d31a541785!2s329%20Wine%20Country%20Rd%2C%20Prosser%2C%20WA%2099350!5e0!3m2!1sen!2sus!4v1672874136894!5m2!1sen!2sus");

  ngAfterViewInit(): void {
    const sections = this.elementRef.nativeElement.querySelectorAll('.fade-in-section');
    if (sections.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, {
        threshold: 0.1
      });

      sections.forEach((section: Element) => {
        observer.observe(section);
      });
    }
  }

  scrollTo(elementId: string): void {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  handleFormSubmit(event: Event): void {
    event.preventDefault();
    // In a real application, you would handle the form data here,
    // e.g., send it to a server or an email service.
    console.log('Form submitted!');
    alert('Thank you for your message! We will get back to you shortly.');
    (event.target as HTMLFormElement).reset();
  }
}