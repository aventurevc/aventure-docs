import { z } from "zod/v4";
declare const AddressAssociationSchemaDefinition: z.ZodObject<{
    endDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    id: z.ZodInt;
    isCurrent: z.ZodBoolean;
    role: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        domicile: "domicile";
        dominant: "dominant";
        franchiseLocation: "franchiseLocation";
        operatingLocation: "operatingLocation";
        origin: "origin";
    }>, z.ZodString]> & {
        enum: {
            domicile: "domicile";
            dominant: "dominant";
            franchiseLocation: "franchiseLocation";
            operatingLocation: "operatingLocation";
            origin: "origin";
        };
    }>>;
    startDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
}, z.core.$strip>;
type AddressAssociationDefinition = z.infer<typeof AddressAssociationSchemaDefinition>;
export interface AddressAssociationSchemaInput extends z.input<typeof AddressAssociationSchemaDefinition> {
}
/**
 * One role and effective period for a physical address association
 *
 * @openapiSchema AddressAssociation
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/people/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/acquisitions
 * @endpoint GET /v1/entities/{entityId}/acquisitions/{relationshipId}
 * @endpoint GET /v1/entities/{entityId}/addresses
 * @endpoint GET /v1/entities/{entityId}/addresses/{addressJoinId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/investors/people
 * @endpoint GET /v1/entities/{entityId}/people
 * @endpoint GET /v1/entities/{entityId}/people/{associationId}
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @endpoint GET /v1/entities/{entityId}/relationships
 * @endpoint GET /v1/entities/{entityId}/similar
 * @endpoint GET /v1/entities/relationships/{relationshipId}
 * @endpoint GET /v1/entities/search/jobs/{jobId}
 * @endpoint GET /v1/lookup/jobs/{jobId}
 * @endpoint GET /v1/people/{personId}
 * @endpoint GET /v1/people/{personId}/addresses
 * @endpoint GET /v1/people/{personId}/addresses/{addressJoinId}
 * @endpoint GET /v1/people/{personId}/entities
 * @endpoint GET /v1/people/{personId}/entities/{associationId}
 * @endpoint GET /v1/people/{personId}/graph
 * @endpoint GET /v1/people/{personId}/similar
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/lookup/mentions
 * @endpoint POST /v1/people/lookup-batch
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/natural/entities
 * @endpoint POST /v1/search/shared
 * @usedBySchema AddressSchema
 * @contractShape address.association
 * @contractRole canonical
 */
export declare const AddressAssociationSchema: z.ZodType<AddressAssociationDefinition, AddressAssociationSchemaInput>;
export type AddressAssociation = z.infer<typeof AddressAssociationSchema>;
export {};
//# sourceMappingURL=association.d.ts.map