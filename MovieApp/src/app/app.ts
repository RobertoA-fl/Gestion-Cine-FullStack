import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DirectorService, Director } from './services/director';
import { MovieService, Movie } from './services/movie';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  listaDirectores: Director[] = [];
  listaMovies: Movie[] = [];

  datosDirector: Director = { id: 0, name: '', nationality: '', age: 0, active: true };
  datosMovie: Movie = { id: 0, name: '', releaseYear: '', gender: '', duration: '00:00:00', fkDirector: '' };

  constructor(
    private srvDirector: DirectorService,
    private srvMovie: MovieService,
    private cd: ChangeDetectorRef 
  ) {}

  ngOnInit() {
    this.obtenerTodo();
  }

  obtenerTodo() {
    this.srvDirector.get().subscribe({
      next: (res) => {
        this.listaDirectores = [...res];
        this.cd.detectChanges();
      },
      error: (err) => this.mostrarErrorControlado(err)
    });

    this.srvMovie.get().subscribe({
      next: (res) => {
        this.listaMovies = [...res];
        this.cd.detectChanges();
      },
      error: (err) => this.mostrarErrorControlado(err)
    });
  }

  guardarDirector() {
    if (!this.datosDirector.name?.trim()) return alert("Nombre requerido");
    if (!this.datosDirector.nationality?.trim()) return alert("Nacionalidad requerida");
    if (this.datosDirector.age <= 0) return alert("Edad requerida");

    if (this.datosDirector.id === 0) {
      this.srvDirector.post(this.datosDirector).subscribe({
        next: () => { 
          alert("Director registrado correctamente"); 
          this.finalizarDirector(); 
        },
        error: (err) => this.mostrarErrorControlado(err)
      });
    } else {
      this.srvDirector.put(this.datosDirector.id, this.datosDirector).subscribe({
        next: () => { 
          alert("Director actualizado correctamente"); 
          this.finalizarDirector(); 
        },
        error: (err) => this.mostrarErrorControlado(err)
      });
    }
  }

  guardarMovie() {
    if (!this.datosMovie.name?.trim()) return alert("Nombre requerido");
    if (!this.datosMovie.releaseYear) return alert("Año de estreno requerido");
    if (!this.datosMovie.gender?.trim()) return alert("Género requerido");
    if (!this.datosMovie.duration) return alert("Duración requerida");
    if (!this.datosMovie.fkDirector) return alert("Director requerido");

    const movieParaEnviar = { ...this.datosMovie };
    
    if (movieParaEnviar.releaseYear.toString().length === 4) {
      movieParaEnviar.releaseYear = `${movieParaEnviar.releaseYear}-01-01`;
    }
    if (this.datosMovie.id === 0) {
      this.srvMovie.post(movieParaEnviar).subscribe({
        next: () => {
          alert("Pelicula registrada correctamente");
          this.obtenerTodo();
          this.limpiarMovie();
        },
        error: (err) => this.mostrarErrorControlado(err)
      });
    } else {
      this.srvMovie.put(this.datosMovie.id, movieParaEnviar).subscribe({
        next: () => {
          alert("Pelicula actualizada correctamente");
          this.obtenerTodo();
          this.limpiarMovie();
        },
        error: (err) => this.mostrarErrorControlado(err)
      });
    }
  }

  borrarDirector(id: number) {
    const directorABorrar = this.listaDirectores.find(d => d.id === id);
    
    const tienePeliculas = this.listaMovies.some(m => m.fkDirector === directorABorrar?.name);

    if (tienePeliculas) {
      return alert("Este director no se puede eliminar porque tiene películas a su nombre, elimine algún director que no tenga películas ligadas a su nombre.");
    }

    if (confirm('¿Confirmar eliminacion de director?')) {
      this.srvDirector.delete(id).subscribe({
        next: () => {
          alert("Director eliminado correctamente");
          this.obtenerTodo();
        },
        error: (err) => this.mostrarErrorControlado(err)
      });
    }
  }

  private mostrarErrorControlado(err: any) {
    const mensaje = err.error?.message || err.message || "Error en la comunicacion con el servidor";
    alert("EXCEPCION CONTROLADA: " + mensaje);
  }

  seleccionarDirector(d: Director) { this.datosDirector = { ...d }; }
  
  seleccionarMovie(m: Movie) { this.datosMovie = { ...m }; }

  borrarMovie(id: number) {
    if (confirm('¿Confirmar eliminacion de pelicula?')) {
      this.srvMovie.delete(id).subscribe({
        next: () => this.obtenerTodo(),
        error: (err) => this.mostrarErrorControlado(err)
      });
    }
  }

  private finalizarDirector() {
    this.obtenerTodo();
    this.limpiarDirector();
  }

  limpiarDirector() {
    this.datosDirector = { id: 0, name: '', nationality: '', age: 0, active: true };
  }

  limpiarMovie() {
    this.datosMovie = { id: 0, name: '', releaseYear: '', gender: '', duration: '00:00:00', fkDirector: '' };
  }
}