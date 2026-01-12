import { Component, OnInit } from '@angular/core';
import { EvtService } from 'src/services/evt.service';
import { MemberServiceService } from 'src/services/member-service.service';
import { ArticleService } from 'src/services/article.service';
import { ToolService } from 'src/services/tool.service';
import { ChartDataset, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  Nb_Members: number = 0;
  Nb_Events: number = 0;
  Nb_Tools: number = 0;
  Nb_Articles: number = 0;

  chartData: ChartDataset[] = [
    {
      label: 'Nombre par catégorie',
      data: [],
      backgroundColor: ['#3f51b5', '#e91e63', '#ff9800', '#4caf50'] // couleurs pour chaque catégorie
    }
  ];

  chartLabels: string[] = ['Membres', 'Événements', 'Outils', 'Articles'];

  constructor(
    private Ms: MemberServiceService,
    private Es: EvtService,
    private Ts: ToolService,
    private As: ArticleService
  ) {}

  ngOnInit(): void {
    // Récupérer tous les counts
    this.Ms.GetAllMembers().subscribe(res => {
      this.Nb_Members = res.length;
      this.updateChart();
    });

    this.Es.GetAllEvents().subscribe(res => {
      this.Nb_Events = res.length;
      this.updateChart();
    });

    this.Ts.getAllTools().subscribe(res => {
      this.Nb_Tools = res.length;
      this.updateChart();
    });

    this.As.GetAllArticles().subscribe(res => {
      this.Nb_Articles = res.length;
      this.updateChart();
    });
  }

  // Mettre à jour le graphique avec les données actuelles
  updateChart(): void {
    this.chartData[0].data = [
      this.Nb_Members,
      this.Nb_Events,
      this.Nb_Tools,
      this.Nb_Articles
    ];
  }
}
