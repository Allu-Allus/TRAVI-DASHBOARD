import { Component } from '@angular/core';
import { SidebarComponent } from "../../common/sidebar/sidebar.component";
import { HighchartsChartModule } from 'highcharts-angular';
import * as Highcharts from 'highcharts';
import HighchartsMore from 'highcharts/highcharts-more';
import { HeaderComponent } from "../../common/header/header.component";

HighchartsMore(Highcharts); // <-- IMPORTANT
@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [SidebarComponent, HighchartsChartModule, HeaderComponent],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.css'
})
export class AnalyticsComponent {
  Highcharts: typeof Highcharts = Highcharts; 
    chartOptions: any = {}
    chartOptions1: any = {}

    constructor(){
      this.chartOptions={
        chart: {
        type: 'spline'
    },
    title: {
        text: 'Monthly Sales Report'
    },
    // subtitle: {
    //     text: 'Source: ' +
    //         '<a href="https://en.wikipedia.org/wiki/List_of_cities_by_average_temperature" ' +
    //         'target="_blank">Wikipedia.com</a>'
    // },
    xAxis: {
        categories: [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ],
        accessibility: {
            description: 'Months of the year'
        }
    },
    yAxis: {
        title: {
            text: 'Statistics'
        },
        labels: {
            format: '{value}k'
        }
    },
    tooltip: {
        crosshairs: true,
        shared: true
    },
    plotOptions: {
        spline: {
            marker: {
                radius: 4,
                lineColor: '#666666',
                lineWidth: 1
            }
        }
    },
    series: [{
        name: 'Tokyo',
        marker: {
            symbol: 'square'
        },
        data: [5.2, 5.7, 8.7, 13.9, 18.2, 21.4, 25.0, {
            y: 26.4,
            marker: {
                symbol: 'url(https://www.highcharts.com/samples/graphics/sun.png)'
            },
            accessibility: {
                description: 'Sunny symbol, this is the warmest point in the ' +
                    'chart.'
            }
        }, 22.8, 17.5, 12.1, 7.6]

    }, {
        name: 'Bergen',
        marker: {
            symbol: 'diamond'
        },
        data: [{
            y: 1.5,
            marker: {
                symbol: 'url(https://www.highcharts.com/samples/graphics/snow.png)'
            },
            accessibility: {
                description: 'Snowy symbol, this is the coldest point in the ' +
                    'chart.'
            }
        }, 1.6, 3.3, 5.9, 10.5, 13.5, 14.5, 14.4, 11.5, 8.7, 4.7, 2.6]
    }]
    
      }
      this.chartOptions1={
         chart: {
        type: 'column',
        inverted: true,
        polar: true
    },
    title: {
        text: 'New Users'
    },
    // subtitle: {
    //     text: 'Source: ' +
    //         '<a href="https://en.wikipedia.org/wiki/All-time_Olympic_Games_medal_table"' +
    //         'target="_blank">Wikipedia</a>'
    // },
    tooltip: {
        outside: true
    },
    pane: {
        size: '85%',
        innerSize: '20%',
        endAngle: 270
    },
    xAxis: {
        tickInterval: 1,
        labels: {
            align: 'right',
            allowOverlap: true,
            step: 1,
            y: 3,
            style: {
                fontSize: '13px'
            }
        },
        lineWidth: 0,
        gridLineWidth: 0,
        categories: [
            'Web Development' +
            '</span></span>',
            'UI/UX Design' +
            '</span></span>',
            'Data Science' +
            '</span></span>',
            'Programming' +
            '</span></span>',
            'Photography' +
            '</span></span>'
        ]
    },
    yAxis: {
        lineWidth: 0,
        tickInterval: 25,
        reversedStacks: false,
        endOnTick: true,
        showLastLabel: true,
        gridLineWidth: 0
    },
    plotOptions: {
        column: {
            stacking: 'normal',
            borderWidth: 0,
            pointPadding: 0,
            groupPadding: 0.15,
            borderRadius: {
                radius: '50%',
                where: 'all'
            }
        }
    },
    series: [{
        name: 'Beginner',
        data: [148, 113, 104, 71, 77]
    }, {
        name: 'Intermediate',
        data: [113, 122, 98, 88, 72]
    }, {
        name: 'Advanced',
        data: [124, 95, 65, 91, 76]
    }]
      }
    }
// 


}
