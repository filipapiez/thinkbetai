import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Loader2, LogIn, Sparkles } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';

interface AIGenerateButtonProps {
  label: string;
  loadingLabel: string;
  isLoading: boolean;
  onGenerate: () => void;
  size?: ButtonProps['size'];
}

/**
 * AI generation needs an account. Signed-out visitors get a sign-in button that
 * brings them back to this page. Works on routes without the auth provider.
 */
export const AIGenerateButton = ({ label, loadingLabel, isLoading, onGenerate, size }: AIGenerateButtonProps) => {
  const location = useLocation();
  const [isSignedIn, setIsSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setIsSignedIn(!!data.session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsSignedIn(!!session);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (isSignedIn === false) {
    return (
      <Button asChild size={size} className="gap-2">
        <Link to="/login" state={{ from: location }}>
          <LogIn className="h-4 w-4" />
          Sign in to {label.charAt(0).toLowerCase() + label.slice(1)}
        </Link>
      </Button>
    );
  }

  return (
    <Button size={size} onClick={onGenerate} disabled={isLoading || isSignedIn === null} className="gap-2">
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
      {isLoading ? loadingLabel : label}
    </Button>
  );
};
