import { CardArtwork } from './CardArtwork'
import { CARD_WIDTH } from './cardSize'
import type { HomeRowItem } from './useHomeRows'

export function ContentCard({ item, index }: { item: HomeRowItem; index: number }) {
  return (
    <li className={`relative aspect-video overflow-hidden rounded-lg ${CARD_WIDTH}`}>
      <CardArtwork item={item} index={index} />
    </li>
  )
}
