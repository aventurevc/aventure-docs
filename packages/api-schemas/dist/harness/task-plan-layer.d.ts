import { z } from "zod/v4";
declare const HarnessTaskPlanLayerSchemaDefinition: z.ZodObject<{
    action: z.ZodArray<z.ZodType<{
        cliCommand: string;
        cliInvocation?: {
            alternative?: {
                bodyPath?: string[] | undefined;
                command: string;
                contentType: string;
                note?: string | null | undefined;
                requiredBodyPath?: string[] | undefined;
            }[] | undefined;
            bodyPath?: string[] | undefined;
            command: string;
            contentType?: string | null | undefined;
            fixedBodyField?: {
                path: string;
                value: string;
            }[] | undefined;
            jsonTemplate?: string | null | undefined;
            note?: string | null | undefined;
            requiredBodyPath?: string[] | undefined;
            requiredRowPath?: string[] | undefined;
        } | null | undefined;
        condition?: string | null | undefined;
        intent: string;
        label: string;
        mcpTool?: string | null | undefined;
        required?: boolean | undefined;
        stepKey: string;
    }, import("./task-plan-action.ts").HarnessTaskPlanActionSchemaInput, z.core.$ZodTypeInternals<{
        cliCommand: string;
        cliInvocation?: {
            alternative?: {
                bodyPath?: string[] | undefined;
                command: string;
                contentType: string;
                note?: string | null | undefined;
                requiredBodyPath?: string[] | undefined;
            }[] | undefined;
            bodyPath?: string[] | undefined;
            command: string;
            contentType?: string | null | undefined;
            fixedBodyField?: {
                path: string;
                value: string;
            }[] | undefined;
            jsonTemplate?: string | null | undefined;
            note?: string | null | undefined;
            requiredBodyPath?: string[] | undefined;
            requiredRowPath?: string[] | undefined;
        } | null | undefined;
        condition?: string | null | undefined;
        intent: string;
        label: string;
        mcpTool?: string | null | undefined;
        required?: boolean | undefined;
        stepKey: string;
    }, import("./task-plan-action.ts").HarnessTaskPlanActionSchemaInput>>>;
    alternateOutcome: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        ALREADY_PRESENT: "ALREADY_PRESENT";
        DISTINCT_PERSON_PAIR: "DISTINCT_PERSON_PAIR";
        NO_LEADS: "NO_LEADS";
        STILL_OPERATING: "STILL_OPERATING";
        UNRESOLVED: "UNRESOLVED";
    }>, z.ZodString]> & {
        enum: {
            ALREADY_PRESENT: "ALREADY_PRESENT";
            DISTINCT_PERSON_PAIR: "DISTINCT_PERSON_PAIR";
            NO_LEADS: "NO_LEADS";
            STILL_OPERATING: "STILL_OPERATING";
            UNRESOLVED: "UNRESOLVED";
        };
    }>>;
    depth: z.ZodInt;
    gateId: z.ZodOptional<z.ZodArray<z.ZodString>>;
    layerKey: z.ZodString;
    mode: z.ZodEnum<{
        CHOOSE_ONE: "CHOOSE_ONE";
        IN_ORDER: "IN_ORDER";
        SIDE_BY_SIDE: "SIDE_BY_SIDE";
    }>;
    requiresLayerKey: z.ZodOptional<z.ZodArray<z.ZodString>>;
    title: z.ZodString;
}, z.core.$strip>;
type HarnessTaskPlanLayerDefinition = z.infer<typeof HarnessTaskPlanLayerSchemaDefinition>;
export interface HarnessTaskPlanLayerSchemaInput extends z.input<typeof HarnessTaskPlanLayerSchemaDefinition> {
}
/**
 * One event layer (execution wave or branch group) of a task plan and every action option available at that layer.
 *
 * @openapiSchema HarnessTaskPlanLayer
 * @contractShape harness.task-plan-layer
 * @contractRole canonical
 */
export declare const HarnessTaskPlanLayerSchema: z.ZodType<HarnessTaskPlanLayerDefinition, HarnessTaskPlanLayerSchemaInput>;
export type HarnessTaskPlanLayer = z.infer<typeof HarnessTaskPlanLayerSchema>;
export {};
