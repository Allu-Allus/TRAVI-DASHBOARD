import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router,  RouterModule } from "@angular/router";

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, CommonModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {
  profileForm :any
constructor(private router:Router, private fb:FormBuilder){}

ngOnInit():void{
  this.profileForm=this.fb.group({
username:['',Validators.required],
    password:['',Validators.required]
  })

}

navigateToPage(page:string){
  this.router.navigate([page])
}
login(){
  if (this.profileForm.invalid) {
    alert("Please fill all required fields")
    this.profileForm.markAllAsTouched()
    return
  }
  alert("Login Successful")
  this.router.navigate([""])
}

}
