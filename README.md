# Missing Waterways (New Zealand)

[![Test](https://github.com/osm-nz/linz-waterways-import/actions/workflows/ci.yml/badge.svg)](https://github.com/osm-nz/linz-waterways-import/actions/workflows/ci.yml)
[![Sync](https://github.com/osm-nz/linz-waterways-import/actions/workflows/sync.yml/badge.svg)](https://github.com/osm-nz/linz-waterways-import/actions/workflows/sync.yml)
[![Request Export](https://github.com/osm-nz/linz-waterways-import/actions/workflows/request-export.yml/badge.svg)](https://github.com/osm-nz/linz-waterways-import/actions/workflows/request-export.yml)
[![keepalive](https://github.com/osm-nz/linz-waterways-import/actions/workflows/keepalive.yml/badge.svg)](https://github.com/osm-nz/linz-waterways-import/actions/workflows/keepalive.yml)

Finds rivers and streams which are in the [LINZ river dataset](https://data.linz.govt.nz/layer/103632-nz-river-name-lines-pilot/), but are missing or unnamed in OpenStreetMap.

[**Click here**](https://osm-nz.github.io/osm-conflation-engine/#/project/::noref::NZ-waterways) to open the tool.

This repository only contains the configuration for this project.
All the complex logic is handled by [osm-conflation-engine](https://github.com/osm-nz/osm-conflation-engine).

The script runs automatically once a week using GitHub Actions.
