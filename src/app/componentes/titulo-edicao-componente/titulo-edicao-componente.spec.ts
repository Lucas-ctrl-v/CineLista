import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TituloEdicaoComponente } from './titulo-edicao-componente';

describe('TituloEdicaoComponente', () => {
  let component: TituloEdicaoComponente;
  let fixture: ComponentFixture<TituloEdicaoComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TituloEdicaoComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(TituloEdicaoComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
