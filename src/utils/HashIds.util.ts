// Esta clase proporciona métodos para codificar y decodificar números en un formato de ID único utilizando la librería Sqids.
// - El método `encode` toma un número y lo convierte en un ID alfanumérico codificado de longitud mínima 7.
// - El método `decode` toma el ID alfanumérico codificado y lo decodifica de vuelta al número original.
// Se usa para transformar y recuperar valores de IDs de manera segura y única.

import Sqids from 'sqids';

export class HashIdsUtils {
  private static sqids = new Sqids({
    minLength: 7,
  });
  // 18 -> Sg55fadq -> 18
  static encode(id: number) {
    return this.sqids.encode([id]);
  }

  static decode(value: string) {
    return this.sqids.decode(value)[0];
  }
}
