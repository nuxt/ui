/** The height a virtualized row is estimated at, by the `size` of its list and whether it has a description. */
export function getEstimateSize(size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | (string & {}), hasDescription = false): number {
  const sizes = hasDescription
    ? {
        xs: 44,
        sm: 48,
        md: 52,
        lg: 56,
        xl: 60
      }
    : {
        xs: 24,
        sm: 28,
        md: 32,
        lg: 36,
        xl: 40
      }

  return sizes[size as keyof typeof sizes] ?? sizes.md
}
