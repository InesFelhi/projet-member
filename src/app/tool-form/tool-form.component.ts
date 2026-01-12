import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToolService} from 'src/services/tool.service';
import { Outil } from 'src/Models/Outil';
@Component({
  selector: 'app-tool-form',
  templateUrl: './tool-form.component.html',
  styleUrls: ['./tool-form.component.css']
})
export class ToolFormComponent implements OnInit {

  form!: FormGroup;

  constructor(
    private toolService: ToolService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idCourant = this.activatedRoute.snapshot.params['id'];

    if (idCourant) {
      // Edit mode
      this.toolService.getToolById(idCourant).subscribe((res: Outil) => {
        this.form = new FormGroup({
          date: new FormControl(res.date, Validators.required),
          source: new FormControl(res.source, Validators.required)
        });
      });
    } else {
      // Create mode
      this.form = new FormGroup({
        date: new FormControl(null, Validators.required),
        source: new FormControl(null, Validators.required)
      });
    }
  }

  sub(): void {
    const idCourant = this.activatedRoute.snapshot.params['id'];

    if (idCourant) {
      // Edit
      this.toolService.updateTool(idCourant, this.form.value).subscribe(() => {
        this.router.navigate(['/tools']);
      });
    } else {
      // Create
      this.toolService.addTool(this.form.value).subscribe(() => {
        this.router.navigate(['/tools']);
      });
    }
  }
}
