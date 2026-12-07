import { Schema } from 'effect';

const MetadataValue = Schema.Struct({ value: Schema.String });

export const WikimediaExtMetadataDto = Schema.Struct({
  Restrictions: Schema.optional(MetadataValue),
  DeletionReason: Schema.optional(MetadataValue),
});
export type WikimediaExtMetadataDto = typeof WikimediaExtMetadataDto.Type;

export const WikimediaImageInfoDto = Schema.Struct({
  thumburl: Schema.optional(Schema.String),
  width: Schema.optional(Schema.Number),
  height: Schema.optional(Schema.Number),
  extmetadata: Schema.optional(WikimediaExtMetadataDto),
});
export type WikimediaImageInfoDto = typeof WikimediaImageInfoDto.Type;

export const WikimediaCategoryDto = Schema.Struct({ title: Schema.String });
export type WikimediaCategoryDto = typeof WikimediaCategoryDto.Type;

export const WikimediaPageDto = Schema.Struct({
  pageid: Schema.Number,
  title: Schema.String,
  categories: Schema.optional(Schema.Array(WikimediaCategoryDto)),
  imageinfo: Schema.optional(Schema.Array(WikimediaImageInfoDto)),
});
export type WikimediaPageDto = typeof WikimediaPageDto.Type;

export const WikimediaSearchResponseDto = Schema.Struct({
  query: Schema.optional(
    Schema.Struct({ pages: Schema.optional(Schema.Record({ key: Schema.String, value: WikimediaPageDto })) }),
  ),
});
export type WikimediaSearchResponseDto = typeof WikimediaSearchResponseDto.Type;
