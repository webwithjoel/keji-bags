import { pageCopy } from '../../data/content.js'

export default function AnnouncementBar() {
  return (
    <div className="h-9 bg-teal-deep px-4 flex items-center justify-center text-center text-xs sm:text-sm font-medium text-white">
      {pageCopy.announcement}
    </div>
  )
}
