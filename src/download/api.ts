import { Koordinates } from 'koordinates-api';

const KEY = 'LINZ_API_KEY';

if (!process.env[KEY]) throw new Error(`No ${KEY} configured, see the README`);

export const api = new Koordinates({
  host: 'https://data.linz.govt.nz',
  apiKey: process.env[KEY],
});
