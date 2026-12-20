import * as migration_20261220_193003_initial from './20261220_193003_initial';

export const migrations = [
  {
    up: migration_20261220_193003_initial.up,
    down: migration_20261220_193003_initial.down,
    name: '20261220_193003_initial',
  },
];
