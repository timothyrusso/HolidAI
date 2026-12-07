import { Schema } from 'effect';

export const GooglePlacePhotoDto = Schema.Struct({ name: Schema.String });
export type GooglePlacePhotoDto = typeof GooglePlacePhotoDto.Type;

export const GooglePlaceDto = Schema.Struct({
  id: Schema.String,
  photos: Schema.optional(Schema.Array(GooglePlacePhotoDto)),
});
export type GooglePlaceDto = typeof GooglePlaceDto.Type;

export const GooglePlacesSearchResponseDto = Schema.Struct({
  places: Schema.optional(Schema.Array(GooglePlaceDto)),
});
export type GooglePlacesSearchResponseDto = typeof GooglePlacesSearchResponseDto.Type;
