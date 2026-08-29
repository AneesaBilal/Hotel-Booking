import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="text-7xl font-display font-bold text-slate-300">404</div>
      <h1 className="font-display text-2xl font-bold mt-3">Page not found</h1>
      <p className="text-slate-600 mt-2">The page you're looking for doesn't exist.</p>
      <Link to="/"><Button className="mt-5">Go home</Button></Link>
    </div>
  );
}
