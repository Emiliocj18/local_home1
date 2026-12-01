import { resolveModuleIcon } from './module-icons';

describe('resolveModuleIcon', () => {
  it('resuelve el arte por codsis', () => {
    expect(resolveModuleIcon('CFG')).toBe('assets/icons/configuracion.svg');
  });

  it('normaliza espacios y minúsculas', () => {
    expect(resolveModuleIcon(' sss ')).toBe('assets/icons/seguridad.svg');
  });

  it('devuelve null para códigos sin arte propio', () => {
    expect(resolveModuleIcon('ZZZ')).toBeNull();
    expect(resolveModuleIcon('')).toBeNull();
  });
});
