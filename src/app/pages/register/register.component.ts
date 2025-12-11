import { Component } from '@angular/core';
import { SidebarComponent } from "../../common/sidebar/sidebar.component";
import { FormBuilder, ReactiveFormsModule, Validators,  } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
profileForm:any
constructor(private fb:FormBuilder,private router:Router){}
ngOnInit():void{
  this.profileForm=this.fb.group({
    firstName:['',Validators.required],
    userName:['',Validators.required],
    password:['',Validators.required],
    phone :['',Validators.required],
    gender :['',Validators.pattern(/^(male|female|other)$/i)],
    lastName :['',Validators.required],
    email :['',[Validators.required,Validators.email]],
    cpassword:['',[Validators.required,Validators.pattern(/^\d{10}$/)]],
    dob :['',Validators.required],
    district :[''],
    address    :['',Validators.required],

  })
}
submitForm(){
  if (this.profileForm.valid) {
    console.log('Form Submitted',this.profileForm.value);
    
  }
}
navigateToLogin(){
  this.router.navigate(["/auth"])
}
}
