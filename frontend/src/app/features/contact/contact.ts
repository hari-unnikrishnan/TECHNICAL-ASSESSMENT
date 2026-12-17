import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Title, Meta } from '@angular/platform-browser';
import { finalize } from 'rxjs';
import { ContactCmsService } from '../../core/services/contact.service';
import { InquiryService } from '../../core/services/inquiry.service';
import { ContactPage } from '../../core/models/content.models';

@Component({
  standalone:true,
  imports:[CommonModule,ReactiveFormsModule],
  templateUrl:'./contact.html',
  styleUrl:'./contact.scss'
})
export class ContactComponent implements OnInit {
  contact?:ContactPage; loading=true; error=false; sending=false; submitted=false; submitError=false; success=false;
  form;
  constructor(private cms:ContactCmsService, private inquiry:InquiryService, fb:FormBuilder, private title:Title, private meta:Meta){
    this.form=fb.nonNullable.group({
      fullName:['',[Validators.required,Validators.minLength(2),Validators.maxLength(100)]],
      email:['',[Validators.required,Validators.email,Validators.maxLength(254)]],
      phone:['',[Validators.maxLength(30)]],
      subject:['',[Validators.required,Validators.minLength(3),Validators.maxLength(150)]],
      message:['',[Validators.required,Validators.minLength(10),Validators.maxLength(2000)]]
    });
  }
  ngOnInit(){this.title.setTitle('Nexa — Contact Us');this.meta.updateTag({name:'description',content:'Contact Nexa to discuss your next project.'});this.load()}
  load(){this.cms.getContact().pipe(finalize(()=>this.loading=false)).subscribe({next:v=>this.contact=v,error:()=>this.error=true})}
  invalid(name:keyof typeof this.form.controls){const c=this.form.controls[name];return c.invalid&&(c.touched||this.submitted)}
  submit(){
    if(this.sending||this.success)return;
    this.submitted=true;this.submitError=false;
    if(this.form.invalid){this.form.markAllAsTouched();return}
    this.sending=true;
    this.inquiry.submit(this.form.getRawValue()).pipe(finalize(()=>this.sending=false)).subscribe({
      next:()=>{this.success=true;this.form.reset();this.submitted=false},
      error:()=>this.submitError=true
    });
  }
  retry(){this.error=false;this.loading=true;this.load()}
}
