import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { forkJoin, finalize } from 'rxjs';
import { ServiceCmsService } from '../../core/services/service.service';
import { ServiceItem, ServicePage } from '../../core/models/content.models';

@Component({
  standalone:true,
  imports:[CommonModule,RouterLink],
  templateUrl:'./services.html',
  styleUrl:'./services.scss'
})
export class ServicesComponent implements OnInit {
  page?: ServicePage; items: ServiceItem[] = []; loading=true; error=false; expanded = new Set<number>();
  activeCategory = 'All';
  get categories(){return ['All',...Array.from(new Set(this.items.map(x=>x.category).filter((x):x is string=>!!x)))]}
  get visibleItems(){return this.activeCategory==='All'?this.items:this.items.filter(x=>x.category===this.activeCategory)}
  constructor(private cms:ServiceCmsService, private title:Title, private meta:Meta){}
  ngOnInit(){
    this.title.setTitle('Nexa — Services'); this.meta.updateTag({name:'description',content:'Explore Nexa services.'});
    forkJoin({page:this.cms.getPage(),items:this.cms.getServices()}).pipe(finalize(()=>this.loading=false)).subscribe({next:v=>{this.page=v.page;this.items=v.items},error:()=>this.error=true});
  }
  media(media:unknown){return this.cms.mediaUrl(media)}
  toggle(item:ServiceItem){ const id=item.id??0; this.expanded.has(id)?this.expanded.delete(id):this.expanded.add(id)}
  isExpanded(item:ServiceItem){return this.expanded.has(item.id??0)}
  retry(){this.error=false;this.loading=true;this.ngOnInit()}
}
