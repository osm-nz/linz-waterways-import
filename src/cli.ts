import { type Config, getNameCode, run } from '@osm-conflation-engine/cli';
import type { LineString, MultiLineString } from 'geojson';
import { linzFile, outFolder } from './const.js';
import type { RiverProperties } from './preprocessLinzData.js';

export const NAME_KEYS = [
  'name',
  'alt_name',
  'old_name',
  'official_name',
  'not:name',
];

const config: Config = {
  $schema:
    'https://unpkg.com/@osm-conflation-engine/cli/dist/config.schema.json',
  metadata: {
    project_id: 'NZ-waterways',
    name: 'NZ Missing Waterways',
    description:
      'Finds rivers and streams which are named in the LINZ dataset, but missing or unnamed in OpenStreetMap',
    region: 'NZ',
    wiki_page:
      'https://data.linz.govt.nz/layer/103632-nz-river-name-lines-pilot/',
    license_waiver_url: 'https://osm.wiki/File:LINZ_OSM-CC-4.0_waiver.pdf',
    default_imagery: 'LINZ_NZ_Aerial_Imagery',
    image_url:
      'https://upload.wikimedia.org/wikipedia/commons/0/06/Clarence_River_New_Zealand_1.jpg',
  },
  source_data: {
    type: 'file',
    file: linzFile,
  },
  osm_data: {
    source: {
      type: 'pbf',
      pbf_url:
        'https://osm-internal.download.geofabrik.de/australia-oceania/new-zealand-latest-internal.osm.pbf',
      pbf_filter: [
        'waterway+name',
        'waterway+alt_name',
        'waterway+old_name',
        'waterway+not:name',
      ],
    },
    tags_to_keep: ['check_date', ...NAME_KEYS],
  },
  merge: {
    osm_key: null, // because we're not matching based on a ref:* tag
    dataset_column: 'river_id',
  },
  output: {
    folder: outFolder,
  },
};

await run<LineString | MultiLineString, RiverProperties>(
  config,
  {
    getLocalKeyForOsm(osmFeature) {
      if (osmFeature.id.startsWith('n')) return []; // skip nodes

      return NAME_KEYS.flatMap(
        (key) => osmFeature.tags[key]?.split(';') || [],
      ).map(getNameCode);
    },
    getLocalKeyForSource(river) {
      return getNameCode(river.properties.name);
    },
    mergeOneToOne: () => undefined,
    create({ source, osmCandidates }) {
      return {
        selection: osmCandidates[0]?.id,
        diff: {
          tags: { name: source.properties.name },
          geometry: source.geometry,
        },
      };
    },
  },
  {
    use_cache: true,
  },
);
