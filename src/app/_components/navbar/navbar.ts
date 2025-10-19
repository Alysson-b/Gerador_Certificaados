import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterModule } from "@angular/router";
import { CommonModule, NgClass } from "@angular/common"

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterModule, NgClass, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  ngOnInit(): void {
    
  }
}
