import { Hero } from './components/Hero';
import { OutputPreview } from './components/Outputpreview';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <Hero />
        <OutputPreview />
      </main>
      <Footer />
    </div>
  );
}