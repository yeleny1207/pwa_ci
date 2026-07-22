import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('Debe tener el titulo correcto', () =>{
    const app = new App();

    expect(app.titulo).toBe('Laboratorio de PWA');
  } );
  
  //verificar el estado de conexion inicial
  it('Debe inicializar el estado de conexión de red', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Comprobamos que la aplicación sepa si hay internet o no al arrancar
    expect(app.estaOnline).toBeDefined();
  });
});
