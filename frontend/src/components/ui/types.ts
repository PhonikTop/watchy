export type IconName = 'eye' | 'cards' | 'hourglass' | 'gear' | 'rune' | 'star' | 'arrow-left' | 'users'

export interface PlayingCardOption<T extends string = string> {
  value: T
  glow?: string
  label?: string
}
