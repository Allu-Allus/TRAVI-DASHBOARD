import { Component } from '@angular/core';
import { SidebarComponent } from "../../common/sidebar/sidebar.component";
import { HeaderComponent } from "../../common/header/header.component";

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [SidebarComponent, HeaderComponent],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent {

}
