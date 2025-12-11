import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HighchartsChartModule } from 'highcharts-angular';
import * as Highcharts from 'highcharts';
import {MatCardModule} from '@angular/material/card';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { SidebarComponent } from "./common/sidebar/sidebar.component";
@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, 
        // HighchartsChartModule, MatCardModule, MatDatepickerModule, MatNativeDateModule, SidebarComponent
    ],

    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
    title = 'dashboard-app';
    // Highcharts: typeof Highcharts = Highcharts; 
    // chartOptions: any = {}
    // selected : any=new Date()

    // constructor() {
    //     this.chartOptions = {

    //         chart: {
    //             type: 'column'
    //         },
    //         title: {
    //             text: '',
    //             align: 'left',
    //             x: 20,

    //         },
            // subtitle: {
            //     text:
            //         'Source: <a target="_blank" ' +
            //         'href="https://www.indexmundi.com/agriculture/?commodity=corn">indexmundi</a>'
            // },
            // xAxis: {
            //     categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            //     crosshair: true,
            //     accessibility: {
            //         // description: 'Countries'
            //     }
            // },
            // yAxis: {
            //     min: 0,
            //     title: {
                    // text: '1000 metric tons (MT)'
            //     }
            // },
            // tooltip: {
                // valueSuffix: ' (1000 MT)'
//             },
//             plotOptions: {
//                 column: {
//                     pointPadding: 0.2,
//                     borderWidth: 0
//                 }
//             },
//             series: [
//                 {
//                     name: 'Rev',
//                     color: 'black',
//                     data: [387749, 280000, 129000, 64300, 54000, 34300]
//                 },
//                 {
//                     name: 'Users',
//                     color: 'grey',
//                     data: [45321, 140000, 10000, 140500, 19500, 113500]
//                 }
//             ]
//         }
//     }
}
