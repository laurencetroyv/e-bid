export interface IAuctionItem {
  id: number
  title: string
  description: string
  attachments: string[]
  currentBid: number
  bidCount: number
  seller: string
  endTime: Date
  isHot: boolean
  isNew: boolean
}
