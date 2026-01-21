import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AgentService } from './Services/agent.service';
import { Item } from './Interfaces/item';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title = 'shoppingAgentFE';
  private _agentService = inject(AgentService);
  recommendedProducts !: Item[];
  justification !: string;
  category !: string;
  success: boolean = false;
  ngOnInit(): void {
      this.getShoppingRecommendation();
  }
  
  getShoppingRecommendation(){
    this._agentService.getModelRecommendation().subscribe({
      next: (response)=>{
        console.log(response); 
        this.recommendedProducts = response.recommendedProducts;
        this.justification = response.justification;
        this.category = response.category;
      },
      error: (error)=>{
        console.log(error);
      }
    });
  }

  purchaseItem(itemid: number)
  {
     this._agentService.addPurchase(this.recommendedProducts[itemid]).subscribe({
      next: (response)=>{ 
        console.log(response);
        this.success = true;
      },
      error: (error)=>{
        console.log(error);
      }

     });
  
  }

}
