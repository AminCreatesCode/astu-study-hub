/**
 * Central site constants and Google Drive URL helpers.
 */

export const CONTRIBUTE_FORM_URL = "https://forms.gle/fECLw1frSrzqASmy8";

export const CONTACT_EMAIL = "amin.mca-26-02@aec.ac.in";

export const DEVELOPER_LINKEDIN_URL =
  "https://www.linkedin.com/in/amin-barbhuiya/";

/** Embeddable Google Drive preview URL for the in-app modal. */
export function getDrivePreviewUrl(driveFileId: string): string {
  return `https://drive.google.com/file/d/${driveFileId}/preview`;
}

/** Standard Google Drive view URL for opening a file in a new tab. */
export function getDriveViewUrl(driveFileId: string): string {
  return `https://drive.google.com/file/d/${driveFileId}/view`;
}

/** Direct Google Drive download URL (used for bulk .zip archives). */
export function getDriveDownloadUrl(driveFileId: string): string {
  return `https://drive.google.com/uc?export=download&id=${driveFileId}`;
}
