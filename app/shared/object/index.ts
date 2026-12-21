export function objectToSortedString(obj: unknown): string {
  let result = "";

  if (Array.isArray(obj)) {
    let tmpString = "";
    for (const item of obj) {
      tmpString = `${tmpString}${objectToSortedString(item)},`;
    }
    result = `${result}[${tmpString}]`;
  } else if (typeof obj === "object" && obj !== null) {
    const keys = Object.keys(obj).sort();
    let tmpString = "";

    for (const key of keys) {
      tmpString = `${tmpString}${key}=${objectToSortedString((obj as any)[key])}&`;
    }
    result = `${result}{${tmpString}}`;
  } else {
    result = String(obj);
  }

  return result;
}
