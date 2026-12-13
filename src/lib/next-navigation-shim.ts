export function usePathname(): string {
  return typeof window !== 'undefined' ? window.location.pathname : '/'
}

export function useRouter() {
  return {
    push: (_url: string) => {},
    replace: (_url: string) => {},
    back: () => {},
  }
}
