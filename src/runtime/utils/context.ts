import type { InjectionKey } from 'vue'
import { inject, provide } from 'vue'

/**
 * A typed `provide` / `inject` pair. Injecting outside the provider returns the
 * fallback, or throws when none is given.
 */
export function createContext<T>(providerName: string, contextName?: string) {
  const key: InjectionKey<T | null> = Symbol(contextName ?? `${providerName}Context`)

  function injectContext<F extends T | null | undefined = T>(fallback?: F): F extends null ? T | null : T {
    const context = inject(key, fallback as T | null | undefined)
    if (context || context === null) {
      return context as any
    }
    throw new Error(`Injection \`${key.toString()}\` not found. Component must be used within \`${providerName}\``)
  }

  function provideContext(value: T) {
    provide(key, value)
    return value
  }

  return [injectContext, provideContext] as const
}
