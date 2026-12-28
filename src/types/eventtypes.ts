export type EventListType = {
  [K in keyof HTMLElementEventMap]?: (event: HTMLElementEventMap[K]) => void;
};
export type EventStringName = keyof HTMLElementEventMap;
