import { DragEvent, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import type { User } from 'firebase/auth';
import { Upload, FileVideo, FileImage, AlertCircle, CheckCircle, Link, Video, Camera, HardDrive, File } from 'lucide-react';
import { db, storage } from '../firebase';
import { analyzeFile } from '../lib/mockDetection';
import { DEBUG, validateAnalysisResult } from '../lib/debug';
import DarkModeToggle from '../components/DarkModeToggle';

const acceptedTypes = ['image/jpeg', 'image/png', 'video/mp4'];

type UploadPageProps = {
  user: User | null;
};

type Mode = 'file' | 'link';

export default function UploadPage({ user }: UploadPageProps) {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('file');
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<'upload' | 'analyze' | 'save' | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [platform, setPlatform] = useState<string | null>(null);

  const fileInfo = useMemo(() => {
    if (!file) return null;
    return {
      name: file.name,
      type: file.type,
      size: `${Math.round(file.size / 1024)} KB`,
    };
  }, [file]);

  const detectPlatform = (inputUrl: string): string | null => {
    if (inputUrl.includes('youtube.com') || inputUrl.includes('youtu.be')) return 'youtube';
    if (inputUrl.includes('drive.google.com')) return 'drive';
    if (inputUrl.includes('instagram.com')) return 'instagram';
    return null;
  };

  const handleUrlChange = (inputUrl: string) => {
    setUrl(inputUrl);
    setError('');
    setSuccess(false);
    setPlatform(detectPlatform(inputUrl));
    setPreview(null);
  };

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setFile(null);
    setUrl('');
    setPreview(null);
    setError('');
    setSuccess(false);
    setPlatform(null);
  };

  const handleFile = (incoming: File) => {
    console.log('File selected:', {
      name: incoming.name,
      type: incoming.type,
      size: incoming.size,
      sizeKB: Math.round(incoming.size / 1024),
    });

    if (!acceptedTypes.includes(incoming.type)) {
      setError('Only JPG, PNG, and MP4 files are supported.');
      console.warn('File type not accepted:', incoming.type);
      return;
    }
    setError('');
    setSuccess(false);
    setFile(incoming);
    setPreview(URL.createObjectURL(incoming));
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) {
      handleFile(dropped);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const analyze = async () => {
    if ((mode === 'file' && !file) || (mode === 'link' && !url) || !user) {
      console.warn('Form validation failed:', { mode, file, url, user });
      return;
    }

    console.log('Starting analysis...', { mode, userId: user.uid });
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      if (mode === 'file') {
        // Step 1: Upload file to Firebase Storage
        setLoadingStep('upload');
        console.log('Uploading file...', {
          path: `analyses/${user.uid}/${Date.now()}-${file!.name}`,
          fileName: file!.name,
          fileSize: file!.size,
        });

        const fileRef = ref(storage, `analyses/${user.uid}/${Date.now()}-${file!.name}`);
        const snapshot = await uploadBytes(fileRef, file!);
        const downloadUrl = await getDownloadURL(snapshot.ref);

        console.log('Upload successful!', { downloadUrl });

        // Step 2: Run AI analysis (deterministic, no delay needed for demo)
        setLoadingStep('analyze');
        console.log('Running AI analysis...');
        const result = analyzeFile(file!);

        // Debug and validate output
        DEBUG.analyzeFile(file!, result);
        const validation = validateAnalysisResult(result);
        if (!validation.valid) {
          throw new Error(`Analysis validation failed: ${validation.errors.join(', ')}`);
        }

        console.log('Analysis complete!', result);

        // Step 3: Save analysis to Firestore
        setLoadingStep('save');
        console.log('Saving to Firestore...');

        const doc = await addDoc(collection(db, 'analyses'), {
          userId: user.uid,
          sourceType: 'upload',
          fileUrl: downloadUrl,
          fileName: file!.name,
          result: result.result, // 'real' or 'fake'
          confidence: result.confidence, // 0-100
          risk: result.risk, // 'Low', 'Medium', 'High'
          insight: result.insight,
          label: result.label, // 'Authentic' or 'AI Generated'
          score: result.confidence, // For backwards compatibility
          createdAt: serverTimestamp(),
          mediaType: file!.type.startsWith('video') ? 'video' : 'image',
        });

        console.log('Firestore save successful!', { docId: doc.id });

        setSuccess(true);
        // Navigate to results page after a brief success animation
        setTimeout(() => navigate(`/results/${doc.id}`), 1500);
      } else {
        // Link mode
        setLoadingStep('analyze');
        console.log('Analyzing link...', { url, userId: user.uid });

        // Use the correct Firebase Cloud Function URL (v2 functions runtime)
        const functionUrl = 'https://analyze-link-m7qeyzfugq-uc.a.run.app';
        
        const response = await fetch(functionUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            url: url,
            userId: user.uid,
          }),
        });

        if (!response.ok) {
          let errorMsg = 'Failed to analyze link';
          try {
            const errorData = await response.json();
            errorMsg = errorData.error || errorMsg;
          } catch (e) {
            errorMsg = `Server error (${response.status}): ${response.statusText}`;
          }
          throw new Error(errorMsg);
        }

        const data = await response.json();
        const analysis = data.analysis;
        const metadata = data.metadata;
        const platform = data.platform;

        console.log('Link analysis complete!', { analysis, metadata, platform });

        // Check if Instagram (platform not supported)
        if (platform === 'instagram') {
          setError('Instagram links are not supported due to platform restrictions. Please use file upload instead.');
          setLoading(false);
          setLoadingStep(null);
          return;
        }

        // Save analysis to Firestore with proper structure
        setLoadingStep('save');
        const doc = await addDoc(collection(db, 'analyses'), {
          userId: user.uid,
          sourceType: 'link',
          fileUrl: url,
          fileName: metadata?.title || `${platform} link`,
          result: analysis.result,
          confidence: analysis.confidence,
          risk: analysis.risk,
          label: analysis.label,
          insight: analysis.insight,
          platform: platform,
          mediaType: platform === 'youtube' ? 'video' : 'image',
          createdAt: serverTimestamp(),
        });

        console.log('Firestore save successful!', { docId: doc.id, platform, url });

        setSuccess(true);
        setTimeout(() => navigate(`/results/${doc.id}`), 1500);
      }
    } catch (err) {
      const errorMsg = (err as Error).message;
      console.error('Analysis error:', err);

      // Specific error handling based on error message
      if (errorMsg.includes('Instagram')) {
        setError('Instagram links are not supported due to platform restrictions. Please use file upload instead.');
      } else if (errorMsg.includes('Unsupported platform')) {
        setError('This link format is not supported. Try Google Drive, YouTube, or upload a file.');
      } else if (errorMsg.includes('Invalid link')) {
        setError('The link appears to be invalid. Please check the URL and try again.');
      } else if (errorMsg.includes('fetch metadata')) {
        setError('Failed to load media from this link. Please check that the link is valid and accessible.');
      } else if (errorMsg.includes('storage/unauthorized')) {
        setError('Permission denied. Please check Firebase Storage rules.');
      } else if (errorMsg.includes('storage/object-not-found')) {
        setError('File upload failed. Please try again.');
      } else if (errorMsg.includes('permission-denied')) {
        setError('Permission denied. Please check Firestore rules.');
      } else if (errorMsg.includes('Failed to fetch') || errorMsg.includes('NetworkError')) {
        setError('Network error. Please check your connection and try again.');
      } else if (errorMsg.includes('Server error')) {
        setError('Server error. Please try again in a moment.');
      } else {
        setError(errorMsg || 'An error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
      setLoadingStep(null);
    }
  };

  const isFormValid = ((mode === 'file' && file) || (mode === 'link' && url)) && !loading;

  const getLoadingMessage = () => {
    switch (loadingStep) {
      case 'upload':
        return 'Uploading media to secure storage…';
      case 'analyze':
        return 'Analyzing media with AI…';
      case 'save':
        return 'Saving analysis results…';
      default:
        return 'Processing…';
    }
  };

  const getProgressWidth = () => {
    switch (loadingStep) {
      case 'upload':
        return '33%';
      case 'analyze':
        return '66%';
      case 'save':
        return '100%';
      default:
        return '0%';
    }
  };

  return (
    <>
      <DarkModeToggle />
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="card rounded-[28px] p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
              Upload Sports Media
            </h1>
            <p className="mt-3 text-gray-600 dark:text-slate-300">
              Drag and drop your image or video to analyze it for deepfake signals using advanced AI.
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="mb-6 flex items-center justify-center gap-4">
            <button
              onClick={() => handleModeChange('file')}
              className={`flex items-center gap-2 rounded-full px-6 py-3 font-medium transition-all duration-300 ${
                mode === 'file'
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-white/10 text-gray-600 hover:bg-white/20 dark:bg-black/10 dark:text-slate-300 dark:hover:bg-black/20'
              }`}
            >
              <File className="h-5 w-5" />
              Upload File
            </button>
            <button
              onClick={() => handleModeChange('link')}
              className={`flex items-center gap-2 rounded-full px-6 py-3 font-medium transition-all duration-300 ${
                mode === 'link'
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-white/10 text-gray-600 hover:bg-white/20 dark:bg-black/10 dark:text-slate-300 dark:hover:bg-black/20'
              }`}
            >
              <Link className="h-5 w-5" />
              Paste Link
            </button>
          </div>

          {/* Content Area */}
          {mode === 'link' ? (
            // Link Mode UI
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">
                Paste YouTube / Drive / Instagram link
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-white/30 bg-white/5 px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-white/20 dark:bg-black/5 dark:text-white dark:placeholder-slate-400 dark:focus:border-primary dark:focus:ring-primary/20"
              />
              {platform && (
                <div className="mt-2 flex items-center gap-2 text-sm text-gray-600 dark:text-slate-300">
                  {platform === 'youtube' && <Video className="h-4 w-4 text-red-500" />}
                  {platform === 'drive' && <HardDrive className="h-4 w-4 text-blue-500" />}
                  {platform === 'instagram' && <Camera className="h-4 w-4 text-pink-500" />}
                  Detected: {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </div>
              )}
            </div>
          ) : (
            // File Upload Mode UI
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative mt-8 flex min-h-[320px] flex-col items-center justify-center rounded-3xl border-2 border-dashed transition-all duration-300 ${
                isDragOver
                  ? 'scale-105 border-primary bg-primary/10 shadow-glow'
                  : 'border-white/30 bg-white/5 hover:border-primary/50 hover:bg-white/10 dark:border-white/20 dark:bg-black/5 dark:hover:border-primary/50 dark:hover:bg-black/10'
              }`}
            >
              {preview ? (
                <div className="flex w-full flex-col items-center gap-6 animate-scale-in">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                    {file?.type.startsWith('video') ? (
                      <video src={preview} controls className="max-h-80 w-full rounded-2xl object-cover" />
                    ) : (
                      <img src={preview} alt="preview" className="max-h-80 w-full rounded-2xl object-cover" />
                    )}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-slate-900 dark:text-white">{fileInfo?.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{fileInfo?.size}</p>
                    <div className="mt-2 flex items-center justify-center gap-2">
                      {file?.type.startsWith('video') ? (
                        <FileVideo className="h-4 w-4 text-blue-500" />
                      ) : (
                        <FileImage className="h-4 w-4 text-green-500" />
                      )}
                      <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                        {file?.type.split('/')[1]}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-primary/20 to-secondary/20">
                    <Upload className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900 dark:text-white">Drop files here</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Supported: JPG, PNG, MP4 up to 50MB</p>
                  </div>
                  <label className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-glow cursor-pointer">
                    <Upload className="mr-2 h-4 w-4" />
                    <span>Select file</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,video/mp4"
                      className="hidden"
                      onChange={(event) => {
                        if (event.target.files?.[0]) handleFile(event.target.files[0]);
                      }}
                    />
                  </label>
                </div>
              )}
            </div>
          )}

          {/* Action Section - Only show when file/url selected */}
          {((mode === 'file' && file) || (mode === 'link' && url)) && (
            <div className="mt-8 space-y-4">
              {error && (
                <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-700 dark:bg-red-900/20 dark:text-red-400">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 rounded-xl bg-green-50 p-4 text-green-700 dark:bg-green-900/20 dark:text-green-400 animate-fade-in">
                  <CheckCircle className="h-5 w-5 flex-shrink-0" />
                  <p className="text-sm">Analysis complete! Redirecting to results...</p>
                </div>
              )}

              {loading && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-slate-300">{getLoadingMessage()}</span>
                    <span className="text-gray-500 dark:text-slate-400">
                      {loadingStep === 'upload' ? '1/3' : loadingStep === 'analyze' ? '2/3' : '3/3'}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-black/20">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                      style={{ width: getProgressWidth() }}
                    />
                  </div>
                </div>
              )}

              <button
                onClick={analyze}
                disabled={!isFormValid}
                className="w-full rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-4 text-lg font-semibold text-white transition-all hover:scale-[1.02] hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                    <span>Analyzing...</span>
                  </div>
                ) : (
                  <span>Analyze Media</span>
                )}
              </button>
            </div>
          )}
        </section>

        {/* Right Sidebar */}
        <aside className="card rounded-[28px] p-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">How it works</h2>
          <div className="mt-6 space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm">
                1
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Secure Upload</h3>
                <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">
                  Your sports media is encrypted and uploaded to Firebase Storage with enterprise-grade security.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-secondary to-accent text-white font-bold text-sm">
                2
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">AI Analysis</h3>
                <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">
                  Advanced AI analyzes visual consistency, frame artifacts, temporal patterns, and authenticity markers.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-accent to-primary text-white font-bold text-sm">
                3
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Detailed Results</h3>
                <p className="text-sm text-gray-600 dark:text-slate-300 mt-1">
                  Get a comprehensive risk assessment with confidence score and actionable insights.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 p-6 dark:from-blue-900/20 dark:to-purple-900/20">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">⚡ Processing Steps</h3>
            <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>Secure file transfer</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-secondary" />
                <span>Deep analysis (2-3 sec)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <span>Risk classification</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span>Result storage</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
