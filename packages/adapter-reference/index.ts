import { saveDesignReference } from '../import-core/index.ts'
import type { DesignReferenceRecord } from '../catalog-schema/index.ts'

export async function recordDesignReference(input: Omit<DesignReferenceRecord, 'recordKind' | 'verificationStatus' | 'recordedAt'>): Promise<DesignReferenceRecord> {
  const record: DesignReferenceRecord = {
    ...input,
    recordKind: 'design-reference',
    verificationStatus: 'Reference Only',
    recordedAt: new Date().toISOString(),
  }
  await saveDesignReference(record)
  return record
}
