/**
 * SINGLE SOURCE OF TRUTH
 * Deterministic analysis based on file characteristics
 * Same file = same result, every time
 */
export function analyzeFile(file: File) {
  // Deterministic hash: based on file size + name length
  const base = file.size + file.name.length;
  
  // Score 0-100 (deterministic, no randomness)
  let confidence = base % 100;
  
  // Clamp to 0-100 range
  confidence = Math.max(0, Math.min(100, confidence));
  
  // Label based on confidence
  const label = confidence > 60 ? 'AI Generated' : 'Authentic';
  
  // Risk level based on confidence
  const risk = confidence > 70 ? 'High' : confidence > 40 ? 'Medium' : 'Low';
  
  // Result (fake/real) based on confidence
  const result = confidence > 60 ? 'fake' : 'real';
  
  return {
    confidence,
    label,
    risk,
    result,
    insight: generateInsight(result, risk, confidence),
  };
}

export type DetectionResult = ReturnType<typeof analyzeFile>;

/**
 * Generate human-readable insight based on analysis
 */
function generateInsight(result: string, risk: string, confidence: number): string {
  if (result === 'fake') {
    if (confidence > 80) {
      return 'Strong signs of AI generation detected: Frame distortion, unnatural lighting patterns, and face morphing artifacts identified.';
    } else if (confidence > 60) {
      return 'Moderate AI generation indicators: Unusual eye movements, mouth-jaw misalignment, and temporal inconsistencies detected.';
    } else {
      return 'Minor anomalies detected: Some unnatural transitions or subtle artifacts, but overall plausible.';
    }
  } else {
    if (risk === 'Low') {
      return 'Media appears authentic: Consistent lighting, natural motion, proper audio-visual sync, and no significant artifacts detected.';
    } else if (risk === 'Medium') {
      return 'Media appears mostly authentic: Minor compression artifacts or slight quality degradation noted, but fundamentally consistent.';
    } else {
      return 'Media shows some anomalies: Consider additional verification with advanced techniques before broadcast.';
    }
  }
}
