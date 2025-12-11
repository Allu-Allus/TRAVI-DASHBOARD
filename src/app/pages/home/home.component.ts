import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router, RouterModule } from '@angular/router';
import { HighchartsChartModule } from 'highcharts-angular';
import * as Highcharts from 'highcharts';
import {MatCardModule} from '@angular/material/card';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { SidebarComponent } from "../../common/sidebar/sidebar.component";
import { HeaderComponent } from "../../common/header/header.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HighchartsChartModule, MatCardModule, MatDatepickerModule, MatNativeDateModule, SidebarComponent, RouterModule, HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
 title = 'dashboard-app';
    Highcharts: typeof Highcharts = Highcharts; 
    chartOptions: any = {}
    selected : any=new Date()

    constructor( private router:Router) {
        this.chartOptions = {

            chart: {
                type: 'column'
            },
            title: {
                text: '',
                align: 'left',
                x: 20,

            },
            // subtitle: {
            //     text:
            //         'Source: <a target="_blank" ' +
            //         'href="https://www.indexmundi.com/agriculture/?commodity=corn">indexmundi</a>'
            // },
            xAxis: {
                categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                crosshair: true,
                accessibility: {
                    // description: 'Countries'
                }
            },
            yAxis: {
                min: 0,
                title: {
                    // text: '1000 metric tons (MT)'
                }
            },
            tooltip: {
                // valueSuffix: ' (1000 MT)'
            },
            plotOptions: {
                column: {
                    pointPadding: 0.2,
                    borderWidth: 0
                }
            },
            series: [
                {
                    name: 'Rev',
                    color: ' #0F172A',
                    data: [387749, 280000, 129000, 64300, 54000, 34300]
                },
                {
                    name: 'Users',
                    color: '#22C55E',
                    data: [45321, 140000, 10000, 140500, 19500, 113500]
                }
            ]
        }
    }
   
    navigateToLogin(){
        this.router.navigate(['/auth'])
    }
}
