import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TituloDetalheComponente } from './titulo-detalhe-componente';

describe('TituloDetalheComponente', () => {
  let component: TituloDetalheComponente;
  let fixture: ComponentFixture<TituloDetalheComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TituloDetalheComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(TituloDetalheComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
