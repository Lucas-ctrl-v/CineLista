import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsuarioCadastroComponente } from './usuario-cadastro-componente';

describe('UsuarioCadastroComponente', () => {
  let component: UsuarioCadastroComponente;
  let fixture: ComponentFixture<UsuarioCadastroComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsuarioCadastroComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(UsuarioCadastroComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
