import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-list.component.html'
})
export class PokemonListComponent implements OnInit {

  pokemonList: any[] = [];

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {

    // 👉 traer varios pokemon (ej: 20)
    this.pokemonService.getPokemons().subscribe((data: any) => {

      data.results.forEach((pokemon: any) => {

        // 👉 traer detalles de cada uno
        this.pokemonService.getPokemonByName(pokemon.name)
          .subscribe((detalle: any) => {
            this.pokemonList.push(detalle);
          });

      });

    });
  }

  // ✅ ESTA FUNCIÓN VA DENTRO DE LA CLASE
  getColor(tipo: string): string {
    switch(tipo) {
      case 'fire': return '#f08030';
      case 'water': return '#6890f0';
      case 'grass': return '#78c850';
      case 'electric': return '#f8d030';
      case 'psychic': return '#f85888';
      case 'ice': return '#98d8d8';
      case 'dragon': return '#7038f8';
      case 'dark': return '#705848';
      case 'fairy': return '#ee99ac';
      case 'normal': return '#a8a878';
      case 'fighting': return '#c03028';
      case 'flying': return '#a890f0';
      case 'poison': return '#a040a0';
      case 'ground': return '#e0c068';
      case 'rock': return '#b8a038';
      case 'bug': return '#a8b820';
      case 'ghost': return '#705898';
      case 'steel': return '#b8b8d0';
      default: return '#777';
    }
  }
}