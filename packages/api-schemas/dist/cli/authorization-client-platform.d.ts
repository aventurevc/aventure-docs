import { z } from "zod/v4";
/**
 * Coarse operating-system family reported by the CLI
 *
 * @openapiSchema CliAuthorizationClientPlatform
 * @contractShape cli.authorization-client-platform
 * @contractRole canonical
 */
export declare const CliAuthorizationClientPlatformSchema: z.ZodEnum<{
    LINUX: "LINUX";
    MACOS: "MACOS";
    OTHER: "OTHER";
    WINDOWS: "WINDOWS";
}>;
export type CliAuthorizationClientPlatform = z.infer<typeof CliAuthorizationClientPlatformSchema>;
