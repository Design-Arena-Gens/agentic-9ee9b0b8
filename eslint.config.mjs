import nextConfig from 'eslint-config-next';

export default [
  {
    ignores: ['node_modules/', '.next/', 'dist/', 'out/', 'build/'],
  },
  ...nextConfig,
  {
    rules: {
      'import/order': [
        'warn',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],
          ],
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          'newlines-between': 'always',
        },
      ],
    },
  },
];
