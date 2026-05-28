interface ToastAction {
  title: string;
  detail?: string;
}

export function announceMockAction({ title, detail = 'This UI-first MVP records the interaction locally in the interface layer.' }: ToastAction) {
  window.dispatchEvent(new CustomEvent<ToastAction>('personal-os:toast', { detail: { title, detail } }));
}
