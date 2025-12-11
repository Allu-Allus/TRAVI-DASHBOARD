import { Component } from '@angular/core';
import { SidebarComponent } from "../../common/sidebar/sidebar.component";
import { HeaderComponent } from "../../common/header/header.component";

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [SidebarComponent, HeaderComponent],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent {

}
