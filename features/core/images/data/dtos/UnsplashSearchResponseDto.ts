import { Schema } from 'effect';

export const UnsplashPhotoDto = Schema.Struct({
  urls: Schema.Struct({ full: Schema.String, regular: Schema.String, small: Schema.String, thumb: Schema.String }),
  blur_hash: Schema.NullOr(Schema.String),
});
export type UnsplashPhotoDto = typeof UnsplashPhotoDto.Type;

export const UnsplashSearchResponseDto = Schema.Struct({
  results: Schema.Array(UnsplashPhotoDto),
});
export type UnsplashSearchResponseDto = typeof UnsplashSearchResponseDto.Type;
