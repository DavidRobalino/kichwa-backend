// Este código define un decorador personalizado llamado 'Roles' que se utiliza para asignar roles específicos a una ruta o controlador en NestJS. Utiliza el decorador 'SetMetadata' para agregar los roles proporcionados como metadatos a la ruta o controlador. Los roles se pasan como un arreglo de 'RoleEnum' y se asocian con la clave 'roles'. Este decorador se puede usar posteriormente para controlar el acceso a rutas basadas en los roles del usuario.
import { SetMetadata } from '@nestjs/common';

import { RoleEnum } from '../models/roles.model';

export const ROLES_KEY = 'roles';

export const Roles = (...roles: RoleEnum[]) => SetMetadata(ROLES_KEY, roles);
