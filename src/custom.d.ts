declare module '*.svg' {
  const content: any;
  export default content;
}

declare module 'react-children-by-type' {
  export function oneByType(item: unknown, otherItem: unknown): any;
  export function allByType(item: unknown, otherItem: unknown): any[];
}
