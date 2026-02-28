export function objectHas(object: object, path: string | Array<string>): boolean {
  let _path = <Array<string>>path;

  if (typeof path === 'string') {
    _path = path.split('.');
  }

  return _path.every((key: string) => {
    if (typeof object != 'object' || object === null || !(key in object)) return false;
    object = object[key];
    return true;
  });
}

export function objectSet(object: object, path: string | Array<string>, value: any): void {
  let _path = <Array<string>>path;

  if (typeof path === 'string') {
      }
  const limit = _path.length - 1;
  for (let i = 0; i < limit; ++i) {
    const key = _path[i];
    = _path[limit];
  }
