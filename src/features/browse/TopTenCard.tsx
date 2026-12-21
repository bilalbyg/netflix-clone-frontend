import { CardArtwork } from './CardArtwork'
import { CARD_WIDTH } from './cardSize'
import type { HomeRowItem } from './useHomeRows'

// TODO mobile: the poster is very narrow on small screens, so its title and badges are clipped.
/** A poster with its large outlined rank next to it. */
export function TopTenCard({ item, index }: { item: HomeRowItem; index: number }) {
  return (
    <li className={`flex items-end ${CARD_WIDTH}`}>
      {/* Same 5:7 box as the poster, so the digit is as tall as the picture and slides a little under it. */}
      <svg viewBox="0 0 100 140" className="w-1/2 overflow-visible">
        <text
          x="112"
          y="137"
          textAnchor="end"
          // Two digits are squeezed so that "10" stays inside its own card.
          textLength={index >= 9 ? 118 : undefined}
          lengthAdjust="spacingAndGlyphs"
          className="fill-neutral-950 stroke-neutral-500 text-[180px] font-black"
          strokeWidth="3"
        >
          {index + 1}
        </text>
      </svg>
      <div className="relative aspect-[5/7] w-1/2 overflow-hidden rounded-lg">
        <CardArtwork item={item} index={index} showTop10={false} />
      </div>
    </li>
  )
}
