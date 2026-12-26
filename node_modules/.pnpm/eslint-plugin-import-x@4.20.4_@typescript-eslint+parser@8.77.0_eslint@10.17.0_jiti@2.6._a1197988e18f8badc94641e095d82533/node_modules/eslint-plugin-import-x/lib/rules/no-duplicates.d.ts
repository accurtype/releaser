import type { TSESLint, TSESTree } from '@typescript-eslint/utils';
export interface Options {
    considerQueryString?: boolean;
    considerReexports?: boolean;
    'prefer-inline'?: boolean;
    whitelist?: string[][];
}
export type MessageId = 'duplicate';
type Reexport = TSESTree.ExportNamedDeclaration & {
    source: TSESTree.StringLiteral;
};
export interface ModuleMap {
    imported: Map<string, TSESTree.ImportDeclaration[]>;
    nsImported: Map<string, TSESTree.ImportDeclaration[]>;
    defaultTypesImported: Map<string, TSESTree.ImportDeclaration[]>;
    namespaceTypesImported: Map<string, TSESTree.ImportDeclaration[]>;
    namedTypesImported: Map<string, TSESTree.ImportDeclaration[]>;
    reexported: Map<string, Reexport[]>;
    typeReexported: Map<string, Reexport[]>;
}
declare const _default: TSESLint.RuleModule<"duplicate", [(Options | undefined)?], import("../utils/create-rule.ts").ImportXPluginDocs, TSESLint.RuleListener>;
export default _default;
