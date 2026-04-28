export type UserRole = 'user' | 'beta_tester' | 'retailer' | 'admin'

export interface BodyMeasurements {
  height: number
  chest: number
  waist: number
  hips: number
  confidenceScore: number
}

export type ClothingCategory = 'top' | 'bottom' | 'shoes' | 'accessory' | 'outerwear'

export interface WardrobeItemDTO {
  id: string
  name: string | null
  category: ClothingCategory
  color: string | null
  photoUrl: string
  clothingMeshUrl: string | null
}

export interface OutfitDTO {
  id: string
  name: string | null
  topItemId: string | null
  bottomItemId: string | null
  shoesItemId: string | null
  occasion: string | null
  aiSuggested: boolean
}
