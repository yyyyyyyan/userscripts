import conventional from '@commitlint/config-conventional';

const [level, applicable, types] = conventional.rules['type-enum'];

/** Dependabot capitalizes "Bump" in its pull request titles, whatever the repository's style. */
const DEPENDABOT_BUMP = /^build\(deps(-dev)?\): Bump /;

export default {
  extends: ['@commitlint/config-conventional'],
  ignores: [(message) => DEPENDABOT_BUMP.test(message)],
  rules: {
    'type-enum': [level, applicable, [...types, 'release']],
  },
};
