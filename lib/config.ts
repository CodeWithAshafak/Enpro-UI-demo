/**
 * Frontend Configuration
 * Centralized configuration for the application
 * Uses environment variables with fallbacks
 */

// ============================================
// Environment Detection
// ============================================
export const isDevelopment = process.env.NODE_ENV === 'development';
export const isProduction = process.env.NODE_ENV === 'production';
export const isTest = process.env.NODE_ENV === 'test';

// ============================================
// API Configuration
// ============================================
export const config = {
  // API Base URL
  apiUrl: process.env.NEXT_PUBLIC_API_URL || (isDevelopment ? 'http://localhost:3000/api' : '/api'),
  
  // Application URL
  appUrl: process.env.NEXT_PUBLIC_APP_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'),
  
  // Environment
  environment: process.env.NEXT_PUBLIC_ENVIRONMENT || (isDevelopment ? 'development' : 'production'),
  
  // API Timeout (in milliseconds)
  apiTimeout: 30000, // 30 seconds
  
  // Retry Configuration
  apiRetries: 3,
  apiRetryDelay: 1000, // 1 second
  
  // Feature Flags
  features: {
    enableAnalytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true',
    enableNotifications: process.env.NEXT_PUBLIC_ENABLE_NOTIFICATIONS !== 'false',
    enableFileUpload: process.env.NEXT_PUBLIC_ENABLE_FILE_UPLOAD !== 'false',
    enableRealTime: process.env.NEXT_PUBLIC_ENABLE_REAL_TIME === 'true',
  },
  
  // Pagination
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 100,
  },
  
  // Cache Configuration
  cache: {
    defaultTTL: 5 * 60 * 1000, // 5 minutes
    staleTime: 2 * 60 * 1000, // 2 minutes
  },
  
  // Authentication
  auth: {
    tokenKey: 'auth-token',
    refreshTokenKey: 'refresh-token',
    userKey: 'user-data',
    // Token refresh threshold (refresh when token expires in X minutes)
    refreshThreshold: 5, // minutes
  },
  
  // File Upload
  upload: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'],
  },
  
  // WebSocket (for real-time updates)
  websocket: {
    url: process.env.NEXT_PUBLIC_WS_URL || (isDevelopment ? 'ws://localhost:3000' : 'wss://your-domain.com'),
    reconnectInterval: 3000, // 3 seconds
    maxReconnectAttempts: 5,
  },
} as const;

// ============================================
// API Endpoints
// ============================================
export const apiEndpoints = {
  // Authentication
  auth: {
    login: '/api/auth/login',
    register: '/api/auth/register',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
    forgotPassword: '/api/auth/forgot-password',
    resetPassword: '/api/auth/reset-password',
    me: '/api/auth/me',
  },
  
  // Organizations
  organizations: {
    list: '/api/organizations',
    get: (id: string) => `/api/organizations/${id}`,
    create: '/api/organizations',
    update: (id: string) => `/api/organizations/${id}`,
    delete: (id: string) => `/api/organizations/${id}`,
    stats: (id: string) => `/api/organizations/${id}/stats`,
  },
  
  // Projects
  projects: {
    list: '/api/projects',
    get: (id: string) => `/api/projects/${id}`,
    create: '/api/projects',
    update: (id: string) => `/api/projects/${id}`,
    delete: (id: string) => `/api/projects/${id}`,
    issues: (id: string) => `/api/projects/${id}/issues`,
    stats: (id: string) => `/api/projects/${id}/stats`,
  },
  
  // Issues
  issues: {
    list: '/api/issues',
    get: (id: string) => `/api/issues/${id}`,
    create: '/api/issues',
    update: (id: string) => `/api/issues/${id}`,
    delete: (id: string) => `/api/issues/${id}`,
    updateStatus: (id: string) => `/api/issues/${id}/status`,
    assign: (id: string) => `/api/issues/${id}/assign`,
    comments: (id: string) => `/api/issues/${id}/comments`,
    addComment: (id: string) => `/api/issues/${id}/comments`,
  },
  
  // Users
  users: {
    list: '/api/users',
    get: (id: string) => `/api/users/${id}`,
    create: '/api/users',
    update: (id: string) => `/api/users/${id}`,
    delete: (id: string) => `/api/users/${id}`,
    updateStatus: (id: string) => `/api/users/${id}/status`,
  },
  
  // Dashboard
  dashboard: {
    stats: '/api/dashboard/stats',
    metrics: '/api/dashboard/metrics',
  },
  
  // Analytics
  analytics: {
    mttr: '/api/analytics/mttr',
    slaCompliance: '/api/analytics/sla-compliance',
    trends: '/api/analytics/trends',
  },
  
  // Reports
  reports: {
    list: '/api/reports',
    generate: '/api/reports/generate',
    download: (id: string) => `/api/reports/${id}/download`,
  },
} as const;

// ============================================
// Helper Functions
// ============================================

/**
 * Get full API URL
 */
export function getApiUrl(endpoint: string): string {
  // Remove leading slash if present
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
  
  // If endpoint already includes /api, use as is
  if (cleanEndpoint.startsWith('api/')) {
    return `${config.apiUrl.replace('/api', '')}/${cleanEndpoint}`;
  }
  
  return `${config.apiUrl}/${cleanEndpoint}`;
}

/**
 * Check if feature is enabled
 */
export function isFeatureEnabled(feature: keyof typeof config.features): boolean {
  return config.features[feature];
}

/**
 * Validate configuration
 */
export function validateConfig(): void {
  const errors: string[] = [];
  
  if (!config.apiUrl) {
    errors.push('NEXT_PUBLIC_API_URL is not set');
  }
  
  if (isProduction && config.apiUrl.includes('localhost')) {
    errors.push('API URL should not point to localhost in production');
  }
  
  if (errors.length > 0) {
    console.error('Configuration errors:', errors);
    if (isProduction) {
      throw new Error(`Configuration errors: ${errors.join(', ')}`);
    }
  }
}

// Validate on import (only in production)
if (isProduction && typeof window !== 'undefined') {
  validateConfig();
}

// Export default config
export default config;




