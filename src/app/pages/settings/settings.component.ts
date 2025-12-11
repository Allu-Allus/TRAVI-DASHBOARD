import { Component } from '@angular/core';
import { SidebarComponent } from "../../common/sidebar/sidebar.component";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from "../../common/header/header.component";

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [SidebarComponent, ReactiveFormsModule, CommonModule, HeaderComponent],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
profileForm:any
  constructor(private fb:FormBuilder){}

ngOnInit():void{ 
  this.profileForm = this.fb.group({
    firstName:['',Validators.required],
    lastName:['',Validators.required],
    email    :['',[Validators.required,Validators.email]],
    phone    :['',[Validators.required,Validators.pattern(/^\d{10}$/)]],
    address :['',Validators.required],
    dob     :['',Validators.required],
    location :['',Validators.required], 
  })}
  submitForm(){
    if (this.profileForm.valid) {
      console.log('Form Submitted',this.profileForm.value);
      alert("Profile Updated Successfully!")
    }
  }
  cancel(){
    this.profileForm.reset()
  }
}
