import { z } from "zod/v4";
/**
 * How the requested bounds match the selected current workforce observation.
 *
 * @openapiSchema EmployeeCountMatchMode
 * @contractShape employee.count-match-mode
 * @contractRole canonical
 */
export declare const EmployeeCountMatchModeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    containment: "containment";
    numeric: "numeric";
    overlap: "overlap";
}>, z.ZodString]> & {
    enum: {
        containment: "containment";
        numeric: "numeric";
        overlap: "overlap";
    };
};
export type EmployeeCountMatchMode = z.infer<typeof EmployeeCountMatchModeSchema>;
