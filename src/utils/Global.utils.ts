// Esta clase contiene un método `diffFromFirstArray` que devuelve los elementos del primer arreglo `arr1` que no se encuentran en el segundo arreglo `arr2`.
// Utiliza un Set para mejorar la eficiencia en la búsqueda de elementos, ya que las búsquedas en un Set son más rápidas que en un arreglo.
// Devuelve un nuevo arreglo con los elementos únicos de `arr1` que no están presentes en `arr2`.

export class GlobalUtils {
  static diffFromFirstArray(arr1: any[], arr2: any[]) {
    // use Set for faster lookups
    const set2 = new Set(arr2);
    // filter items in arr1 that are not in arr2
    return arr1.filter((item) => !set2.has(item));
  }
}
