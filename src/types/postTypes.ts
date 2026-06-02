type Brand<K, T> = K & { __brand: T }

type PostId = Brand<string, 'PostId'>
type ISODateString = Brand<string, 'ISODateString'>
type Slug = Brand<string, 'Slug'>
type ImageUrl = Brand<string, 'ImageUrl'>

export type { ImageUrl, ISODateString, PostId, Slug }
