/**
 * Debug utility for development
 * Logs important information to help troubleshoot issues
 */

export const DEBUG = {
  analyzeFile: (file: File, result: any) => {
    console.group('🔍 analyzeFile Debug');
    console.log('Input File:', {
      name: file.name,
      size: file.size,
      type: file.type,
    });
    console.log('Hash Base:', file.size + file.name.length);
    console.log('Result:', result);
    console.groupEnd();
  },

  firebaseUpload: (path: string, success: boolean, error?: any) => {
    if (success) {
      console.log('✅ Firebase Upload Success:', path);
    } else {
      console.error('❌ Firebase Upload Error:', { path, error });
    }
  },

  firestoreWrite: (collection: string, docId: string, data: any) => {
    console.group('📝 Firestore Write');
    console.log('Collection:', collection);
    console.log('Doc ID:', docId);
    console.log('Data:', data);
    console.groupEnd();
  },

  firestoreRead: (collection: string, docId: string, data: any) => {
    console.group('📖 Firestore Read');
    console.log('Collection:', collection);
    console.log('Doc ID:', docId);
    console.log('Data:', data);
    console.groupEnd();
  },

  darkMode: (isDark: boolean) => {
    console.log(isDark ? '🌙 Dark Mode ON' : '☀️ Light Mode ON');
  },

  error: (context: string, error: any) => {
    console.error(`❌ Error in ${context}:`, error);
  },

  performance: (label: string, duration: number) => {
    console.log(`⏱️ ${label}: ${duration.toFixed(2)}ms`);
  },
};

/**
 * Validate analysis result before saving
 */
export function validateAnalysisResult(result: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (typeof result.confidence !== 'number') {
    errors.push('confidence must be a number');
  } else if (result.confidence < 0 || result.confidence > 100) {
    errors.push(`confidence must be 0-100, got ${result.confidence}`);
  }

  if (!['Low', 'Medium', 'High'].includes(result.risk)) {
    errors.push(`risk must be Low/Medium/High, got ${result.risk}`);
  }

  if (!['real', 'fake'].includes(result.result)) {
    errors.push(`result must be real/fake, got ${result.result}`);
  }

  if (!['Authentic', 'AI Generated'].includes(result.label)) {
    errors.push(`label must be Authentic/AI Generated, got ${result.label}`);
  }

  if (typeof result.insight !== 'string') {
    errors.push('insight must be a string');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Validate Firebase data before display
 */
export function validateFirestoreData(data: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.userId) errors.push('Missing userId');
  if (!data.fileName) errors.push('Missing fileName');
  if (data.confidence === undefined) errors.push('Missing confidence');
  if (!data.risk) errors.push('Missing risk');
  if (!data.result) errors.push('Missing result');
  if (!data.createdAt) errors.push('Missing createdAt');

  return {
    valid: errors.length === 0,
    errors,
  };
}
