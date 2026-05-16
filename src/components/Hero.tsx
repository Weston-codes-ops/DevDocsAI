import { useState } from 'react';
import { Zap, Shield, Brain, Upload, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { Themetoggle } from './Themetoggle';
import { Logo }  from './Logo';

export function Hero() {
  const [activeTab, setActiveTab] = useState<'github' | 'zip'>('github');
  const [githubUrl, setGithubUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <section className="relative container mx-auto px-6 pt-6 pb-12 overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Content */}
      <div className="relative z-10 flex items-center justify-between mb-12">
        <Logo />

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent-color)]" />
            <span className="text-muted-foreground">Powered by <span className="text-foreground font-medium">IBM watsonx</span></span>
          </div>
          <Themetoggle />
        </div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">Intelligent AI-Powered Documentation</span>
          </div>

          <h2 className="text-4xl md:text-5xl tracking-tight max-w-2xl mx-auto font-bold">
            Turn Your Codebase into{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Living Documentation
              </span>
            </span>
          </h2>

          <p className="text-base text-foreground/80 max-w-xl mx-auto">
            Upload your repository and let AI analyze, document, and answer questions about your code instantly.
          </p>
        </div>

        {/* Upload Section */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-card border border-border/40 rounded-2xl overflow-hidden shadow-lg shadow-primary/5">
            <div className="flex border-b border-border/40">
              <button
                onClick={() => setActiveTab('github')}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 transition-all ${
                  activeTab === 'github'
                    ? 'bg-accent text-foreground border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                }`}
              >
                {/*<Github className="w-4 h-4" /> */}
                <span className="text-sm">GitHub Repository</span>
              </button>
              <button
                onClick={() => setActiveTab('zip')}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 transition-all ${
                  activeTab === 'zip'
                    ? 'bg-accent text-foreground border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                }`}
              >
                <Upload className="w-4 h-4" />
                <span className="text-sm">Upload ZIP</span>
              </button>
            </div>

            <div className="p-8">
              {activeTab === 'github' ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="github-url" className="text-sm font-medium text-foreground/90">
                      Repository URL
                    </label>
                    <input
                      id="github-url"
                      type="text"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/username/repository"
                      className="w-full px-4 py-3 rounded-xl bg-input-background border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/10 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!githubUrl || isProcessing}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-b from-primary to-primary/90 text-primary-foreground rounded-xl hover:from-primary/95 hover:to-primary/85 hover:shadow-xl hover:shadow-primary/25 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-lg shadow-primary/20"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span>Generate Documentation</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary hover:bg-accent transition-all cursor-pointer group">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    <p className="text-sm mb-1">Drop your ZIP file here</p>
                    <p className="text-xs text-muted-foreground">or click to browse</p>
                  </div>
                  <button
                    type="button"
                    disabled={isProcessing}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-b from-primary to-primary/90 text-primary-foreground rounded-xl hover:from-primary/95 hover:to-primary/85 hover:shadow-xl hover:shadow-primary/25 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-lg shadow-primary/20"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span>Generate Documentation</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            Your code is processed securely and never stored permanently
          </p>
        </div>

        {/* Features - moved down */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          <Feature
            icon={<Zap className="w-5 h-5" />}
            title="Lightning Fast"
            description="Generate comprehensive docs in seconds"
          />
          <Feature
            icon={<Brain className="w-5 h-5" />}
            title="AI-Powered"
            description="Intelligent analysis with Granite LLM"
          />
          <Feature
            icon={<Shield className="w-5 h-5" />}
            title="Secure"
            description="Your code stays private and protected"
          />
        </div>
      </div>
    </section>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  const colorMap = {
    'Lightning Fast': 'var(--primary)',
    'AI-Powered': 'var(--secondary)',
    'Secure': 'var(--accent-color)'
  };
  const color = colorMap[title as keyof typeof colorMap] || 'var(--primary)';

  return (
    <div className="flex flex-col items-center gap-3 p-6">
      <div className="p-3 rounded-xl" style={{ backgroundColor: `${color}15`, color }}>
        {icon}
      </div>
      <div className="space-y-1 text-center">
        <h3 className="text-sm font-medium">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
