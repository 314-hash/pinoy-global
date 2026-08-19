export interface RawAtsJob {
  id: string;
  title: string;
  company: string;
  location: string;
  url: string;
  content: string;
  updated_at: string;
  departments?: string[];
  salary_raw?: string;
  salary_min?: number;
  salary_max?: number;
  salary_currency?: string;
}

export interface AtsAdapterResult {
  sourceName: string;
  success: boolean;
  jobsCount: number;
  jobs: RawAtsJob[];
  error?: string;
  crawledAt: string;
}

export interface AtsAdapter {
  name: string;
  fetchJobs(companySlug: string): Promise<AtsAdapterResult>;
}
