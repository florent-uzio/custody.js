import { URLs } from "../constants/urls.js"
import type { Transport } from "../transport/index.js"
import type {
  Core_ApiVault,
  Core_ExportPreparedOperationsResponse,
  Core_VaultsCollection,
  CoreExtensions_ImportStatus,
  ExportPreparedOperationsPathParams,
  GetImportStatusPathParams,
  GetVaultPathParams,
  GetVaultsQueryParams,
  ImportPreparedOperationsRequestBody,
} from "./vaults.types.js"

export function createVaults(t: Transport) {
  return {
    list: (queryParams?: GetVaultsQueryParams): Promise<Core_VaultsCollection> =>
      t.get(URLs.vaults, undefined, queryParams ?? {}),

    get: (params: GetVaultPathParams): Promise<Core_ApiVault> => t.get(URLs.vault, params),

    /** Resolves to the content of the export file, sealed or plaintext JSON. */
    exportPreparedOperations: (
      params: ExportPreparedOperationsPathParams,
    ): Promise<Core_ExportPreparedOperationsResponse> =>
      t.get(URLs.vaultOperationsPrepared, params, undefined, { rawResponse: true }),

    /**
     * Resolves to the import status when the server answers `202` and submits the entries in the
     * background: follow it with `getImportStatus`. Otherwise every entry was already accepted.
     */
    importPreparedOperations: (
      body: ImportPreparedOperationsRequestBody,
    ): Promise<CoreExtensions_ImportStatus | void> => {
      // The server only reads `files` parts that carry a filename
      const form = new FormData()
      body.files.forEach((file, index) => {
        form.append("files", new Blob([file]), `import-${index}.dat`)
      })

      return t.post(URLs.vaultOperationsSigned, form, undefined, {
        headers: { "Content-Type": "multipart/form-data" },
        sign: false,
      })
    },

    getImportStatus: (params: GetImportStatusPathParams): Promise<CoreExtensions_ImportStatus> =>
      t.get(URLs.vaultOperationsSignedImport, params),
  } as const
}
