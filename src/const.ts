import { join } from 'node:path';

export const LINZ_LAYER_ID = 103_632;
export const LINZ_EXPORT_NAME = 'river-name-lines';

const dataFolder = join(import.meta.dirname, '../data');
export const linzCsvFile = join(dataFolder, 'linz-rivers.csv');
export const linzFile = join(dataFolder, 'linz-rivers.geo.jsonl');
export const outFolder = join(import.meta.dirname, '../out');
