import { FileText, MessageSquare, BookOpen } from 'lucide-react';

export function OutputPreview() {
  return (
    <section className="container mx-auto px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl mb-2">What You'll Get</h2>
          <p className="text-muted-foreground text-sm">
            Comprehensive documentation generated automatically from your codebase
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <OutputCard
            icon={<FileText className="w-6 h-6" />}
            title="README.md"
            description="Auto-generated project readme with setup instructions and overview"
            preview="# Project Name\n\nA comprehensive guide to your codebase...\n\n## Installation\n```bash\nnpm install\n```"
          />
          <OutputCard
            icon={<BookOpen className="w-6 h-6" />}
            title="Documentation Summary"
            description="High-level codebase overview with architecture insights"
            preview="## Architecture\n\nThis project follows a modular architecture...\n\n### Key Components\n- API Layer\n- Data Processing\n- AI Integration"
          />
          <OutputCard
            icon={<MessageSquare className="w-6 h-6" />}
            title="AI Chat Interface"
            description="Ask questions and get contextual answers about your code"
            preview='"How does authentication work?"\n\nThe authentication system uses...\n\n"Where are the API routes defined?"\n\nAPI routes are located in...'
          />
        </div>
      </div>
    </section>
  );
}

function OutputCard({
  icon,
  title,
  description,
  preview
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  preview: string;
}) {
  const colorMap = {
    'README.md': 'var(--primary)',
    'Documentation Summary': 'var(--secondary)',
    'AI Chat Interface': 'var(--accent-color)'
  };
  const color = colorMap[title as keyof typeof colorMap] || 'var(--primary)';

  return (
    <div className="relative bg-card border border-border rounded-2xl overflow-hidden hover:border-border/60 transition-all">
      <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: color }} />
      <div className="p-6 border-b border-border">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl text-white" style={{ backgroundColor: color }}>
            {icon}
          </div>
          <div className="flex-1">
            <h3 className="mb-1 font-medium">{title}</h3>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
      </div>
      <div className="p-6 bg-muted/30">
        <pre className="text-xs text-muted-foreground overflow-hidden">
          <code className="line-clamp-6">{preview}</code>
        </pre>
      </div>
    </div>
  );
}
