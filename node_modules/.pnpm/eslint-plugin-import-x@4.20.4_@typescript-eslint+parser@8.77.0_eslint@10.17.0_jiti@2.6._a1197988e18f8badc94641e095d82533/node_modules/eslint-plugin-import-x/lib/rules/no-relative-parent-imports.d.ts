import type { ModuleOptions } from '../utils/index.js';
export interface Options extends ModuleOptions {
    maxLevels?: number;
    ignorePrivateImports?: boolean;
}
declare const _default: import("@typescript-eslint/utils/ts-eslint").RuleModule<"noAllowed", [(Options | undefined)?], import("../utils/create-rule.ts").ImportXPluginDocs, import("@typescript-eslint/utils/ts-eslint").RuleListener>;
export default _default;
