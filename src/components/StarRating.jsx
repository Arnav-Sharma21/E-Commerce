import { HiStar, HiOutlineStar } from 'react-icons/hi'

export default function StarRating({ rate, count, showCount = false }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>
            {i < Math.round(rate) ? (
              <HiStar size={11} className="text-amber" />
            ) : (
              <HiOutlineStar size={11} className="text-ink-300" />
            )}
          </span>
        ))}
      </div>
      {showCount && (
        <span className="text-[10px] text-ink-400 font-sans">({count})</span>
      )}
    </div>
  )
}