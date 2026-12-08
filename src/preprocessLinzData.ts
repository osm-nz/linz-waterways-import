import { createReadStream } from 'node:fs';
import csv from 'csv-parser';
import {
  getNameCode,
  mergeLineSegments,
  wktToGeoJson,
  writeJsonL,
} from '@osm-conflation-engine/cli';
import type { Feature, LineString, MultiLineString } from 'geojson';
import { linzCsvFile, linzFile } from './const.js';

export type LinzRiver = Feature<LineString | MultiLineString, RiverProperties>;

/** a row from the LINZ csv file */
export interface RawCsvRiver {
  WKT: string;
  id: string;
  river_section_id: string;
  feat_type: string;
  name_ascii: string;
  /** Y or N */
  macronated: string;
  name: string;
}

export interface RiverProperties {
  river_id: string;
  name: string;
}

/**
 * converts a row from the LINZ csv file into a geojson feature,
 * or returns undefined if the row should be skipped.
 */
export function csvRowToFeature(row: RawCsvRiver): LinzRiver | undefined {
  const { name } = row;
  if (!name) return undefined; // most river sections are unnamed

  // we have to do this because of a special character at position 0,0 in every linz CSV file
  const wktField = <'WKT'>Object.keys(row)[0];

  let geometry;
  try {
    geometry = wktToGeoJson(row[wktField], { shouldFixAntiMeridian: true });
  } catch (ex) {
    console.warn('Invalid geometry', name, ex);
    return undefined;
  }

  if (geometry.type !== 'LineString' && geometry.type !== 'MultiLineString') {
    console.warn('Unexpected geometry type', geometry.type);
    return undefined;
  }

  return {
    type: 'Feature',
    id: row.id,
    geometry,
    properties: { river_id: row.id, name },
  };
}

console.info('Reading LINZ csv...');

const features: LinzRiver[] = [];
for await (const row of createReadStream(linzCsvFile).pipe(csv())) {
  const feature = csvRowToFeature(<RawCsvRiver>row);
  if (feature) features.push(feature);
}

// each river is split into many sections
const merged = mergeLineSegments(features, (river) =>
  getNameCode(river.properties.name),
);

console.info(
  `Saving ${merged.length} rivers (from ${features.length} sections)...`,
);
await writeJsonL(linzFile, merged);
