export const encodeText = (text:string) =>
  btoa(text);

export const decodeText = (text:string) =>
  atob(text);