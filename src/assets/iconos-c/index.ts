/**
 * Iconos del cartel: se cargan dinámicamente para el placeholder cuando no hay foto.
 */
const iconModules = import.meta.glob<string>("./*.ico", { as: "url", eager: true });
export const posterIcons = Object.values(iconModules);
