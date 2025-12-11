import { Component } from '@angular/core';
import { SidebarComponent } from "../../common/sidebar/sidebar.component";
import { HeaderComponent } from "../../common/header/header.component";

@Component({
  selector: 'app-mentors',
  standalone: true,
  imports: [SidebarComponent, HeaderComponent],
  templateUrl: './mentors.component.html',
  styleUrl: './mentors.component.css'
})
export class MentorsComponent {

}
