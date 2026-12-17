import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { finalize } from 'rxjs';
import { AboutCmsService } from '../../core/services/about.service';
import { AboutPage } from '../../core/models/content.models';

@Component({
  standalone:true, imports:[CommonModule,RouterLink], templateUrl:'./about.html', styleUrl:'./about.scss'
})
export class AboutComponent implements OnInit {
  about?:AboutPage; loading=true; error=false;
  constructor(private cms:AboutCmsService, private title:Title, private meta:Meta){}
  ngOnInit(){this.title.setTitle('Nexa — About Us');this.meta.updateTag({name:'description',content:'Learn about Nexa, our mission, vision and team.'});this.load()}
  load(){this.cms.getAbout().pipe(finalize(()=>this.loading=false)).subscribe({next:v=>this.about=v,error:()=>this.error=true})}
  media(media:unknown){return this.cms.mediaUrl(media)}
  retry(){this.error=false;this.loading=true;this.load()}
}
