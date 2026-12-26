import type { ChildContext, RuleContext } from './types.js';
export declare const pluginName = "import-x";
export type PluginName = typeof pluginName;
export declare function getTsconfigWithContext(context: ChildContext | RuleContext): {
    compilerOptions?: import("get-tsconfig").TsConfigJson.CompilerOptions;
    watchOptions?: import("get-tsconfig").TsConfigJson.WatchOptions;
    typeAcquisition?: import("get-tsconfig").TsConfigJson.TypeAcquisition;
    compileOnSave?: boolean;
    files?: string[];
    exclude?: string[];
    include?: string[];
    references?: import("get-tsconfig").TsConfigJson.References[];
} | null | undefined;
