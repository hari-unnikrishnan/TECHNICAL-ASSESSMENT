import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { finalize, forkJoin } from 'rxjs';
import { HomeService } from '../../core/services/home.service';
import { HomePage, ServiceItem } from '../../core/models/content.models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {
  home?: HomePage;
  services: ServiceItem[] = [];
  loading = true;
  error = false;
  constructor(private cms: HomeService, private title: Title, private meta: Meta) {}
  ngOnInit() {
    this.title.setTitle('Nexa — Home'); this.meta.updateTag({name:'description',content:'Nexa digital services and strategic solutions.'});
    forkJoin({home:this.cms.getHome(), services:this.cms.getFeaturedServices()}).pipe(finalize(() => this.loading = false)).subscribe({
      next:v=>{this.home=v.home;this.services=v.services.slice(0,3)},
      error:()=>this.error=true
    });
  }
  media(media: unknown) { return this.cms.mediaUrl(media); }
  retry() { this.error=false; this.loading=true; this.ngOnInit(); }
}
