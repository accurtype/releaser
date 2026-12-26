import type { TSESLint } from '@typescript-eslint/utils';
export type Options = 'inline' | 'prefer-inline' | 'prefer-top-level' | 'prefer-top-level-if-only-type-imports' | 'top-level';
type MessageId = 'inline' | 'topLevel' | 'topLevelIfOnlyType';
declare const _default: TSESLint.RuleModule<MessageId, [(Options | undefined)?], import("../utils/create-rule.ts").ImportXPluginDocs, TSESLint.RuleListener>;
export default _default;
