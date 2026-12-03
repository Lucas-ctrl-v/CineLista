import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TituloCadastroComponente } from './titulo-cadastro-componente';

describe('TituloCadastroComponente', () => {
  let component: TituloCadastroComponente;
  let fixture: ComponentFixture<TituloCadastroComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TituloCadastroComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(TituloCadastroComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
