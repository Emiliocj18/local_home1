// Arte de los módulos por código de sistema (sss_sistema.codsis).
// Si un código no está aquí, la tarjeta cae al ícono Material de `imgsis`.
const ICON_BY_CODE: Record<string, string> = {
  SCG: 'assets/icons/contabilidad.svg',
  SPG: 'assets/icons/presupuesto-ingresos.svg',
  SPI: 'assets/icons/presupuesto-ingresos.svg',
  SEP: 'assets/icons/solicitudes.svg',
  SOC: 'assets/icons/compras.svg',
  CXP: 'assets/icons/cuentas-por-pagar.svg',
  SCB: 'assets/icons/banco.svg',
  STB: 'assets/icons/tributos.svg',
  SRH: 'assets/icons/rrhh.svg',
  SNO: 'assets/icons/nomina.svg',
  SIV: 'assets/icons/inventario.svg',
  SPR: 'assets/icons/control-produccion.png',
  SBN: 'assets/icons/bienes.svg',
  RPC: 'assets/icons/proveedores.svg',
  CFG: 'assets/icons/configuracion.svg',
  SSS: 'assets/icons/seguridad.svg',
  INS: 'assets/icons/actualizaciones.svg',
  SVT: 'assets/icons/viaticos.svg',
  SMT: 'assets/icons/mantenimiento.svg',
};

export function resolveModuleIcon(codigo: string): string | null {
  const code = codigo?.trim().toUpperCase();
  return ICON_BY_CODE[code] ?? null;
}
