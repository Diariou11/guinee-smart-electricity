import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Share2, MessageCircle, MessageSquare, Copy } from 'lucide-react';
import { usePWA } from '@/hooks/usePWA';

interface ShareButtonProps {
  title: string;
  text: string;
  url?: string;
}

export const ShareButton = ({ title, text, url }: ShareButtonProps) => {
  const { shareViaWhatsApp, shareViaSMS, shareNative } = usePWA();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Share2 className="w-4 h-4 mr-2" />
          Partager
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onClick={() => shareNative({ title, text, url })}>
          <Share2 className="w-4 h-4 mr-2" />
          Partager...
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => shareViaWhatsApp(text, url)}>
          <MessageCircle className="w-4 h-4 mr-2" />
          Via WhatsApp
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => shareViaSMS(text)}>
          <MessageSquare className="w-4 h-4 mr-2" />
          Via SMS
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            const fullText = `${title}\n${text}${url ? `\n${url}` : ''}`;
            navigator.clipboard.writeText(fullText);
          }}
        >
          <Copy className="w-4 h-4 mr-2" />
          Copier le lien
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
