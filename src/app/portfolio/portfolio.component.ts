import { Component, ChangeDetectionStrategy } from '@angular/core';

interface Tool {
  name: string;
  logo: string;
}

interface StackStage {
  verb: string;
  scope: string;
  tools: Tool[];
}

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioComponent {
  /** La stack, rangée dans l'ordre où la donnée la traverse. */
  readonly stages: StackStage[] = [
    {
      verb: 'Orchestrer',
      scope: 'ingestion et transformation',
      tools: [
        { name: 'Apache Airflow', logo: 'assets/logo/apache-airflow.png' },
        { name: 'Python', logo: 'assets/logo/icons8-python-100.png' }
      ]
    },
    {
      verb: 'Stocker',
      scope: 'entrepôt et bases de données',
      tools: [
        { name: 'StarRocks', logo: 'assets/logo/starrocks-1336519700468980692_128px.png' },
        { name: 'PostgreSQL', logo: 'assets/logo/icons8-postgresql-100.png' }
      ]
    },
    {
      verb: 'Restituer',
      scope: 'reporting et KPI',
      tools: [
        { name: 'Apache Superset', logo: 'assets/logo/apache-superset.png' },
        { name: 'Grafana', logo: 'assets/logo/icons8-grafana-100.png' }
      ]
    },
    {
      verb: 'Exécuter',
      scope: 'infrastructure et cloud',
      tools: [
        { name: 'Kubernetes', logo: 'assets/logo/icons8-kubernetes-100.png' },
        { name: 'Docker', logo: 'assets/logo/icons8-docker-100.png' },
        { name: 'Google Cloud Platform', logo: 'assets/logo/icons8-google-cloud-platform-100.png' },
        { name: 'Prometheus', logo: 'assets/logo/icons8-prometheus-100.png' }
      ]
    },
    {
      verb: 'Construire',
      scope: 'applications',
      tools: [
        { name: 'Java', logo: 'assets/logo/icons8-logo-java-coffee-cup-100.png' },
        { name: 'C#', logo: 'assets/logo/icons8-c-sharp-logo-100.png' },
        { name: 'React', logo: 'assets/logo/icons8-react-native-100.png' },
        { name: 'Angular', logo: 'assets/logo/icons8-angularjs-100.png' }
      ]
    }
  ];
}
