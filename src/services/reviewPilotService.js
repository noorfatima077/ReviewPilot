import {
  ACTIVE_PR_REVIEWS,
  ARCHIVED_REVIEW_HISTORY,
  CODE_QUALITY_TREND,
  DASHBOARD_METRICS,
  EVALUATION_DATA_BY_RANGE,
  EVALUATION_TEST_SAMPLES,
  INITIAL_REPOSITORIES,
  REVIEW_STATUS_DISTRIBUTION,
  WEEKLY_ACTIVITY,
  WORKSPACE_INFO,
} from '../data/mockData';

const REPOS_STORAGE_KEY = 'rp-demo-repos';
const SETTINGS_STORAGE_KEY = 'rp-demo-settings';

const DEFAULT_SETTINGS = {
  reviewCompletedAlerts: true,
  criticalAlerts: true,
  weeklyEmailDigest: true,
};

/**
 * Service boundary for ReviewPilot data.
 * Currently backed by local mock data and browser storage; swap each method
 * with apiRequest('/api/...') calls once the ASP.NET Core backend is wired.
 */
export const reviewPilotService = {
  isBackendConnected: false,

  getWorkspaceSummary() {
    const repos = this.getRepositories();
    const connectedCount = repos.filter((r) => r.status === 'Connected').length;
    return {
      ...WORKSPACE_INFO,
      reposConnectedCount: connectedCount,
    };
  },

  getDashboardSnapshot() {
    const repos = this.getRepositories();
    return {
      metrics: DASHBOARD_METRICS,
      weeklyActivity: WEEKLY_ACTIVITY,
      qualityTrend: CODE_QUALITY_TREND,
      statusDistribution: REVIEW_STATUS_DISTRIBUTION,
      repositories: repos.filter((repo) => repo.status === 'Connected').slice(0, 4),
      recentPullRequests: ACTIVE_PR_REVIEWS.slice(0, 4),
    };
  },

  getRepositories() {
    try {
      const raw = localStorage.getItem(REPOS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_REPOSITORIES;
  },

  saveRepositories(repos) {
    try {
      localStorage.setItem(REPOS_STORAGE_KEY, JSON.stringify(repos));
    } catch {
      // Ignore storage errors
    }
    return repos;
  },

  getPullRequestReviews() {
    return ACTIVE_PR_REVIEWS;
  },

  getReviewById(id) {
    const cleanId = String(id || '').replace(/^#/, '');
    const activeMatch = ACTIVE_PR_REVIEWS.find((pr) => pr.id === cleanId);
    if (activeMatch) return activeMatch;

    const archivedMatch = ARCHIVED_REVIEW_HISTORY.find((item) => item.id === cleanId);
    if (archivedMatch) {
      return {
        ...archivedMatch,
        author: '@acme-dev',
        reviewDate: archivedMatch.date,
        sourceBranch: `pr/${archivedMatch.id}-archived`,
        targetBranch: 'main',
        commitHash: 'a1b2c3d',
        summary:
          archivedMatch.summary ||
          'Archived demo review record loaded from local storage. Persisted diff annotations will load from the ASP.NET Core API once connected.',
        aiSummary: {
          findingsLabel: archivedMatch.issuesLabel,
          cards: [
            { label: 'Archived Issues', value: archivedMatch.issuesLabel, accent: false },
            { label: 'Source', value: 'History Demo', accent: false },
            { label: 'Confidence (Demo)', value: '95.0%', accent: true },
          ],
        },
        sonarSummary: {
          qualityGate:
            archivedMatch.status === 'Failed'
              ? 'Fail'
              : archivedMatch.status === 'Issues Found'
              ? 'Warn'
              : 'Pass',
          qualityGateTone:
            archivedMatch.status === 'Failed'
              ? 'error'
              : archivedMatch.status === 'Issues Found'
              ? 'warning'
              : 'success',
          cards: [
            { label: 'Security Hotspots', value: '0 found', accent: true },
            { label: 'Code Smells', value: archivedMatch.issuesLabel, accent: false },
            { label: 'Duplication', value: '0.0%', accent: true },
          ],
        },
        severityCounts: {
          critical: archivedMatch.status === 'Failed' ? 1 : 0,
          high: archivedMatch.status === 'Issues Found' ? 1 : 0,
          medium: archivedMatch.issuesCount > 1 ? archivedMatch.issuesCount - 1 : 0,
          low: 0,
        },
        issues:
          archivedMatch.issuesCount > 0
            ? [
                {
                  id: `iss-${archivedMatch.id}-1`,
                  severity: archivedMatch.status === 'Failed' ? 'Critical' : 'High',
                  engine: 'ai',
                  source: 'Archived Demo Audit',
                  title: `Review finding summary for ${archivedMatch.number}`,
                  location: `${archivedMatch.repository}:archived`,
                  descriptionParts: [
                    'Demo finding preview for archived PR ',
                    { code: archivedMatch.number },
                    '. Connect the ASP.NET Core backend API to inspect persisted diff annotations.',
                  ],
                  suggestedFixNote: 'Inspect full commit history once backend storage is connected.',
                },
              ]
            : [],
      };
    }

    return ACTIVE_PR_REVIEWS[0];
  },

  getReviewHistory() {
    return ARCHIVED_REVIEW_HISTORY;
  },

  getEvaluation(rangeKey = '30d') {
    const base = EVALUATION_DATA_BY_RANGE[rangeKey] || EVALUATION_DATA_BY_RANGE['30d'];
    return {
      ...base,
      testSamples: EVALUATION_TEST_SAMPLES,
    };
  },

  getNotificationSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SETTINGS;
  },

  saveNotificationSettings(settings) {
    const merged = { ...DEFAULT_SETTINGS, ...settings };
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage errors
    }
    return merged;
  },
};
