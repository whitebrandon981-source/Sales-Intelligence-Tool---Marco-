// API Client for Sales Intelligence Briefing
import * as React from "react";

let baseUrl = "http://localhost:3000";

export function setBaseUrl(url: string) {
  baseUrl = url;
}

export function getBaseUrl() {
  return baseUrl;
}

// Hook for fetching briefing news
export function useGetBriefingNews(
  params: { company: string },
  options?: { query?: { enabled?: boolean } }
) {
  const [data, setData] = React.useState<any[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const enabled = options?.query?.enabled !== false;

  React.useEffect(() => {
    if (!params.company || !enabled) return;
    
    setIsLoading(true);
    fetch(`${baseUrl}/api/briefing/news?company=${encodeURIComponent(params.company)}`)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err);
        setIsLoading(false);
      });
  }, [params.company, enabled]);

  return { data, isLoading, error };
}

// Hook for fetching company logo
export function useGetBriefingLogo(
  params: { company: string },
  options?: { query?: { enabled?: boolean } }
) {
  const [data, setData] = React.useState<{ url: string } | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const enabled = options?.query?.enabled !== false;

  React.useEffect(() => {
    if (!params.company || !enabled) return;
    
    setIsLoading(true);
    fetch(`${baseUrl}/api/briefing/logo?company=${encodeURIComponent(params.company)}`)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err);
        setIsLoading(false);
      });
  }, [params.company, enabled]);

  return { data, isLoading, error };
}

// Hook for fetching company industry
export function useGetBriefingIndustry(
  params: { company: string },
  options?: { query?: { enabled?: boolean } }
) {
  const [data, setData] = React.useState<{ industry: string } | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const enabled = options?.query?.enabled !== false;

  React.useEffect(() => {
    if (!params.company || !enabled) return;
    
    setIsLoading(true);
    fetch(`${baseUrl}/api/briefing/industry?company=${encodeURIComponent(params.company)}`)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err);
        setIsLoading(false);
      });
  }, [params.company, enabled]);

  return { data, isLoading, error };
}


// Made with Bob
