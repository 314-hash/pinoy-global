export interface RawIncomingJob {
  externalId?: string;
  source: string;
  companyName: string;
  jobTitle: string;
  location: string;
  applicationUrl: string;
  descriptionSnippet: string;
}

export interface CanonicalJobMatch {
  isDuplicate: boolean;
  canonicalKey: string;
  confidence: number;
}

/**
 * Normalizes title string for duplicate fingerprinting
 */
function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .trim();
}

/**
 * Generates deterministic canonical key for job deduplication
 */
export function generateJobFingerprint(companyName: string, jobTitle: string, location: string): string {
  const normCompany = normalizeString(companyName);
  // Remove common prefix/suffix like (Remote), [USA], Senior, etc. for core matching
  const normTitle = normalizeString(
    jobTitle
      .replace(/\(remote\)/gi, "")
      .replace(/\[remote\]/gi, "")
      .replace(/ - remote/gi, "")
      .replace(/full-time/gi, "")
  );
  const normLoc = normalizeString(location.includes("remote") ? "remote" : location);

  return `${normCompany}_${normTitle}_${normLoc}`;
}

export function deduplicateJobs<T extends { companyName: string; title: string; location: string; sources?: string[] }>(
  existingJobs: T[],
  incomingJob: T
): { isDuplicate: boolean; matchedJobIndex: number; mergedSources: string[] } {
  const incomingKey = generateJobFingerprint(incomingJob.companyName, incomingJob.title, incomingJob.location);

  for (let i = 0; i < existingJobs.length; i++) {
    const existing = existingJobs[i];
    const existingKey = generateJobFingerprint(existing.companyName, existing.title, existing.location);

    if (incomingKey === existingKey) {
      const mergedSources = Array.from(
        new Set([...(existing.sources || ["Official Career Page"]), ...(incomingJob.sources || ["Direct Aggregator"])])
      );
      return {
        isDuplicate: true,
        matchedJobIndex: i,
        mergedSources,
      };
    }
  }

  return {
    isDuplicate: false,
    matchedJobIndex: -1,
    mergedSources: incomingJob.sources || ["Official Career Page"],
  };
}
