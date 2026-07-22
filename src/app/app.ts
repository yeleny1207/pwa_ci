import { Component, HostListener, OnInit, signal } from '@angular/core';
import {FormsModule} from '@angular/forms'

// Modelo para representar una tarea
interface Tarea{
  texto: string,
  completada: boolean
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  titulo = 'GESTOR DE TAREAS BASICAS'

  nuevaTarea = '';

  estaOnline = navigator.onLine;

  tareas : Tarea[] = [
    {
      texto: 'Revisar manifest del PWA',
      completada: false
    },
    {
      texto: 'Verificar service worker',
      completada: false
    },
    {
      texto: 'Probar la aplicacion sin conexion',
      completada: false
    }
  ]

  guardarTareas(): void{
    localStorage.setItem('tareas', JSON.stringify(this.tareas));
  }

  ngOnInit(): void {
    //Recupera tareas almacenadas en LocalStorage al iniciar la aplicación
    const tareasGuardadas = localStorage.getItem('tareas');

    if(tareasGuardadas){
      this.tareas = JSON.parse(tareasGuardadas);
    }

    console.log('[APP] Aplicacion iniciada');
    console.log('[APP] Estado inicial: ', this.estaOnline ? 'Online': 'Offline');
  
    //Verificamos si el navegador soporta serviceWorker
    if('serviceWorker' in navigator){
      console.log('[APP] El navegador soporta Service Worker');

      navigator.serviceWorker.ready.then((registro) =>{
        console.log('[APP] Service Worker listo: ', registro);
      });
    } else {
      console.warn('[APP] El navegador no soporta Service Worker');
    }
  }

  //Se ejecuta cuando el navegador vuelve a tener conexion
  @HostListener('window:online')
  cuandoVuelveInternet(){
    this.estaOnline = true;
    console.log('[APP] La aplicacion volvio a estar en linea');
  }


  //Se ejecuta cuando el navegador pierde la conexion
  @HostListener('window:offline')
  cuandoPierdaInternet(){
    this.estaOnline = false;
    console.log('[APP] La aplicacion quedo sin conexion');
  
  }

  agregarTarea(){
    const textoLimpio = this.nuevaTarea.trim();

    if(textoLimpio.length === 0){
      console.warn('[APP] No se puede agregar una tarea vacia');
      return;
    }

    this.tareas.push({
      texto: textoLimpio,
      completada: false
    });
    //Guarda la informacion de la tarea 
    this.guardarTareas();

    console.log('[APP] Tarea agregada: ', textoLimpio);

    this.nuevaTarea = '';
  }

  cambiarEstado(tarea: Tarea){
    tarea.completada = !tarea.completada;

    this.guardarTareas();

     console.log('[APP] Estado de tarea cambiado: ', tarea);
  }

  eliminarTarea(indice:number){
    const tareaEliminada = this.tareas[indice];
    this.tareas.splice(indice, 1);

    this.guardarTareas();
    
    console.log('[APP] Tarea eliminada: ', tareaEliminada);
  }


}
