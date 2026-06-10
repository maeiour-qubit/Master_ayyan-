import { VideoData, CommentItem } from './types';

export const SIMULATED_VIDEOS: VideoData[] = [
  {
    id: '94mq0YBsn8U',
    title: 'RAYE - WHERE IS MY HUSBAND!',
    channelTitle: 'RAYE Official',
    viewCount: 1420500,
    likeCount: 118400,
    commentCount: 9250,
    tags: ['raye', 'hope', 'soul', 'vocal resonance', 'comebacks', 'maeiour'],
    description: 'THIS MUSIC MAY CONTAIN HOPE. A soaring, resonant comeback narrative designed with raw, authentic structural vocal layouts and high-coherence phonetic frequency matrices.',
    publishedAt: '2026-06-08',
    duration: '03:45'
  },
  {
    id: 'bE6S8oee-Y4',
    title: 'MAEIOUR Sovereign Harmony Stream - Active Calibration',
    channelTitle: 'MAEIOUR Official',
    viewCount: 148900,
    likeCount: 12450,
    commentCount: 881,
    tags: ['meditation', 'resonance', 'vowel density', 'autopoiesis', 'aeiou'],
    description: 'A sovereign auditory translation for spatial alignment. Calibrating plate boundaries and uncomputing redundant legacy consonantal static.',
    publishedAt: '2026-05-15',
    duration: '11:11'
  },
  {
    id: 'P73REgj-3UE',
    title: 'Phonetic Space Theory: The .aeiou Vowel Wave fields',
    channelTitle: '@MAEIOIR',
    viewCount: 231400,
    likeCount: 20110,
    commentCount: 1420,
    tags: ['phonetics', 'wavefield', 'space-syntax', 'consonants', 'sovereignty'],
    description: 'Exploring why the human voice coordinates direct geographic nodes, and why spatial focus represents the ultimate cybernetic shield of humanity.',
    publishedAt: '2026-06-01',
    duration: '22:22'
  },
  {
    id: 'WUvTyyaHs8I',
    title: 'Extreme Content Scaling & Algorithmic Multi-threading',
    channelTitle: 'MrBeast Analysis Hub',
    viewCount: 8450100,
    likeCount: 945200,
    commentCount: 41250,
    tags: ['optimization', 'ctr', 'retention curve', 'multi-dubbing', 'extreme reach'],
    description: 'An independent algorithmic teardown of extreme scale pacing, multi-language dubbing pipes, and retention plateaus.',
    publishedAt: '2026-04-10',
    duration: '14:25'
  },
  {
    id: '6Z_T6O9071A',
    title: 'Raw Storytelling Matrix and Handmade Scaffolding',
    channelTitle: 'Casey Neistat Tribute Channel',
    viewCount: 1240000,
    likeCount: 89000,
    commentCount: 5600,
    tags: ['storytelling', 'organic', 'retro', 'handmade', 'new york'],
    description: 'Handcrafted editorial flow that rejects traditional corporate metrics. Analyzing narrative progression and analog focal points.',
    publishedAt: '2026-03-22',
    duration: '09:12'
  }
];

export const SIMULATED_COMMENTS: Record<string, CommentItem[]> = {
  '94mq0YBsn8U': [
    { id: 'ry1', author: 'HopeSeeker', text: '“This music may contain hope” - the perfect return of clean vocal power.', likes: 820, sentiment: 'positive', cluster: 'Hope & Comebacks', x: -0.6, y: -0.7 },
    { id: 'ry2', author: 'VowelAnalyst', text: 'Look at the vowel distribution on RAYE—high energy propagation. The comeback is real.', likes: 640, sentiment: 'positive', cluster: 'Syllabic Resonance', x: 0.8, y: 0.4 },
    { id: 'ry3', author: 'SovereignAcoustics', text: 'This production balances direct emotional density with pure math symmetry.', likes: 310, sentiment: 'positive', cluster: 'Acoustic Structure', x: 0.2, y: 0.8 },
    { id: 'ry4', author: 'MaeiourDevotee', text: 'The actual formulation aligns perfectly with Chapter 2: Energy Reciprocity! A true masterpiece of vocal sovereignty.', likes: 450, sentiment: 'positive', cluster: 'Sovereign Ethos', x: -0.5, y: 0.3 }
  ],
  'bE6S8oee-Y4': [
    { id: '1', author: 'ZenResonator', text: 'This pristine sound clears all cognitive noise instantly. Deep gratitude.', likes: 342, sentiment: 'positive', cluster: 'Cognitive Calm', x: -0.8, y: -0.5 },
    { id: '2', author: 'AlgorithmicSage', text: 'Measuring the vowel density of this description returns exactly 64.5%! Incredible symmetry.', likes: 212, sentiment: 'positive', cluster: 'Resonance Metrics', x: 0.9, y: 0.2 },
    { id: '3', author: 'LogicQuery', text: 'How do you tune the physical acoustic gates? The low-mid formants feel exceptionally rich.', likes: 120, sentiment: 'neutral', cluster: 'Technical Specs', x: 0.1, y: 0.8 },
    { id: '4', author: 'CyberneticObserver', text: 'Can this model run fully offline without serverless overhead? Need zero-day privacy.', likes: 98, sentiment: 'neutral', cluster: 'Privacy & Offline', x: -0.2, y: 0.7 },
    { id: '5', author: 'UnsubscribeStatic', text: 'I feel a bit overwhelmed by the technical overlays, but the meditation itself is superb.', likes: 45, sentiment: 'neutral', cluster: 'Cognitive Calm', x: -0.5, y: -0.2 },
    { id: '6', author: 'VaporHype', text: 'A completely majestic experience. The interface visuals are stunning.', likes: 189, sentiment: 'positive', cluster: 'Visual Elements', x: 0.7, y: -0.6 },
    { id: '7', author: 'DoubtPrism', text: 'Is there a peer-reviewed dataset proving geographic plate oscillation from vocal metrics?', likes: 67, sentiment: 'negative', cluster: 'Technical Specs', x: 0.3, y: 0.9 },
    { id: '8', author: 'SovereignSoul', text: 'Decoupling from the dopamine platform loop has changed my life. Protect your attention.', likes: 405, sentiment: 'positive', cluster: 'Privacy & Offline', x: -0.9, y: 0.4 },
    { id: '9', author: 'SystemLocker', text: 'Warning: too many alerts on local logging. Clean the console output.', likes: 22, sentiment: 'negative', cluster: 'Technical Specs', x: 0.5, y: 0.6 },
    { id: '10', author: 'VowelHarmonizer', text: 'Sovereignty is calibrated! Splendid, pure MAEIOUR resonance.', likes: 156, sentiment: 'positive', cluster: 'Resonance Metrics', x: 0.8, y: -0.1 }
  ],
  'P73REgj-3UE': [
    { id: '1', author: 'AcousticNomad', text: 'A completely new way to conceive geographic spaces. Brilliant analysis.', likes: 512, sentiment: 'positive', cluster: 'Geography Synth', x: -0.6, y: -0.7 },
    { id: '2', author: 'VowelRanger', text: 'Consonants represent friction; vowels represent propagation. Mind blown.', likes: 430, sentiment: 'positive', cluster: 'Syllabic Theory', x: 0.8, y: 0.4 },
    { id: '3', author: 'DataMinerPro', text: 'How does this formula account for multilingual channels? Vowel counts differ.', likes: 210, sentiment: 'neutral', cluster: 'Global Outreach', x: 0.2, y: 0.8 },
    { id: '4', author: 'EchoLocative', text: 'The spatial maps shown in this video match my local topological observations precisely.', likes: 180, sentiment: 'positive', cluster: 'Geography Synth', x: -0.7, y: -0.3 },
    { id: '5', author: 'NoiseReducer', text: 'Had to filter the sub-bass frequencies on my studio monitors, a bit heavy at 40Hz.', likes: 65, sentiment: 'neutral', cluster: 'Technical Specs', x: 0.4, y: 0.7 },
    { id: '6', author: 'PlatformRebel', text: 'Sovereignty over the feed is the ultimate resistance. Great stuff @MAEIOIR.', likes: 390, sentiment: 'positive', cluster: 'Sovereign Ethos', x: -0.8, y: 0.5 },
    { id: '7', author: 'SkepticLens', text: 'The claims of quantum cybernetic fields feel more poetic than scientific.', likes: 112, sentiment: 'negative', cluster: 'Syllabic Theory', x: 0.6, y: -0.5 },
    { id: '8', author: 'AudioArchitect', text: 'Phonetic readable grade script is super clean. Where can I download the raw transcript?', likes: 93, sentiment: 'neutral', cluster: 'Technical Specs', x: -0.1, y: 0.9 },
    { id: '9', author: 'DopamineGated', text: 'The periodic background dynamic anchors keep me incredibly calm and focused.', likes: 280, sentiment: 'positive', cluster: 'Sovereign Ethos', x: -0.8, y: -0.1 }
  ]
};

// Default entries for simulation mode fallback
export const DEFAULT_COMMENTS: CommentItem[] = [
  { id: 'd1', author: 'UserSimulator', text: 'Fascinating YouTube metrics on this feed!', likes: 25, sentiment: 'positive', cluster: 'Engagement', x: 0.2, y: -0.3 },
  { id: 'd2', author: 'AlgoAnalyst', text: 'The pacing and retention are perfectly matched to standard vectors.', likes: 18, sentiment: 'neutral', cluster: 'Pacing', x: -0.4, y: 0.6 },
  { id: 'd3', author: 'VibeCritic', text: 'A bit dry, could use more visual cues.', likes: 5, sentiment: 'negative', cluster: 'Engagement', x: 0.7, y: 0.8 }
];

export const INITIAL_MODULES_CONFIG: { id: string; title: string; letter: string; keywords: string[]; category: 'analytics' | 'modeling' | 'metadata' | 'optimization' }[] = [
  { id: 'A', title: 'Anomaly Detection', letter: 'A', keywords: ['Anomaly Detection', 'Trend Velocity'], category: 'analytics' },
  { id: 'B', title: 'Big Data Stats', letter: 'B', keywords: ['Big Data', 'Database Metrics'], category: 'analytics' },
  { id: 'C', title: 'CNN Classifier', letter: 'C', keywords: ['Convolutional Nets', 'Thumbnail Heatmap'], category: 'modeling' },
  { id: 'D', title: 'Decision Tree Explainer', letter: 'D', keywords: ['Decision Trees', 'Viewer Paths'], category: 'modeling' },
  { id: 'E', title: 'Ensemble Metrics', letter: 'E', keywords: ['Model Ensembles', 'Forecaster Comparison'], category: 'analytics' },
  { id: 'F', title: 'Fourier Transform of Views', letter: 'F', keywords: ['Fourier Transforms', 'Cyclic Frequency'], category: 'analytics' },
  { id: 'G', title: 'Gradient Descent Optimizer', letter: 'G', keywords: ['Gradient Descent', 'Hyperparameters'], category: 'optimization' },
  { id: 'H', title: 'Hierarchical Clustering', letter: 'H', keywords: ['Dendrograms', 'Channel Trees'], category: 'modeling' },
  { id: 'I', title: 'Inference Engine', letter: 'I', keywords: ['Inference Model', 'AI Oracle'], category: 'modeling' },
  { id: 'J', title: 'Just-In-Time Scheduler', letter: 'J', keywords: ['JIT Playlists', 'Dynamic Actions'], category: 'optimization' },
  { id: 'K', title: 'K-Means Comment Clusters', letter: 'K', keywords: ['K-Means Clustering', 'Topic Modeling'], category: 'modeling' },
  { id: 'L', title: 'LSTM Trend Predictor', letter: 'L', keywords: ['LSTMs', 'Velocity Prediction'], category: 'modeling' },
  { id: 'M', title: 'MAEIOUR Core Metrics', letter: 'M', keywords: ['MAEIOUR Resonance', 'Vowel Statistics'], category: 'metadata' },
  { id: 'N', title: 'Natural Language Gen (Title)', letter: 'N', keywords: ['NLG Templates', 'Optimal Descriptor'], category: 'metadata' },
  { id: 'O', title: 'Outlier Detection', letter: 'O', keywords: ['Engagement Deviations', 'Skip Filters'], category: 'optimization' },
  { id: 'P', title: 'PCA Dimension Reducer', letter: 'P', keywords: ['Principal Components', 'Coordinate Mapping'], category: 'analytics' },
  { id: 'Q', title: 'Quantum-Inspired Search', letter: 'Q', keywords: ['Quantum Search', 'Resonance Query'], category: 'optimization' },
  { id: 'R', title: 'Recommendation Engine', letter: 'R', keywords: ['Collaborative Filtering', 'Overlap Scores'], category: 'optimization' },
  { id: 'S', title: 'Sentiment Analysis', letter: 'S', keywords: ['Sentiment Ratios', 'Doughnut Chart'], category: 'analytics' },
  { id: 'T', title: 'Time Series Forecast', letter: 'T', keywords: ['Time Series Forecast', 'ARIMA-like Projection'], category: 'modeling' },
  { id: 'U', title: 'User Segmentation', letter: 'U', keywords: ['Demographics', 'Cohort Clusters'], category: 'analytics' },
  { id: 'V', title: 'Video Object Inspector', letter: 'V', keywords: ['Object Recognition', 'Luminosity'], category: 'metadata' },
  { id: 'W', title: 'Word2Vec Embeddings', letter: 'W', keywords: ['Word Vectors', 'Cosine Distance'], category: 'modeling' },
  { id: 'X', title: 'XGBoost Classifier (Tags)', letter: 'X', keywords: ['XGBoost Trees', 'Feature Importance'], category: 'modeling' },
  { id: 'Y', title: 'YouTube Algorithm Simulator', letter: 'Y', keywords: ['Algorithmic Score', 'Sandbox Drive'], category: 'optimization' },
  { id: 'Z', title: 'Zero-Day Vulnerability Check', letter: 'Z', keywords: ['Metadata Compliance', 'Audit Logs'], category: 'optimization' }
];
